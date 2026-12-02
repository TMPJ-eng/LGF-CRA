import GithubSlugger from 'github-slugger';
import matter from 'gray-matter';
import rehypeKatex from 'rehype-katex';
import rehypeSlug from 'rehype-slug';
import rehypeStringify from 'rehype-stringify';
import remarkDirective from 'remark-directive';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';
import { visit } from 'unist-util-visit';

import type {
  CalloutType,
  CompiledCourse,
  CourseCalloutEntry,
  CourseFrontmatter,
  SearchIndexItem,
  SourceScope,
  SubjectId,
  TocHeading,
} from '../types/content';

export const ALLOWED_CALLOUT_TYPES: readonly CalloutType[] = [
  'definition',
  'theoreme',
  'methode',
  'attention',
  'formule',
  'prerequis',
] as const;

export const CALLOUT_LABELS: Record<CalloutType, string> = {
  definition: 'Définition',
  theoreme: 'Théorème',
  methode: 'Méthode',
  attention: 'Attention',
  formule: 'Formule clé',
  prerequis: 'Vu en Première',
};

const VALID_SUBJECTS: readonly SubjectId[] = [
  'mathematiques',
  'physique-chimie',
  'philosophie',
  'histoire',
  'geographie',
];

interface GenericAstNode {
  type: string;
  value?: string;
  name?: string;
  tagName?: string;
  depth?: number;
  attributes?: Record<string, string | null | undefined>;
  properties?: Record<string, unknown>;
  children?: GenericAstNode[];
  data?: Record<string, unknown>;
}

function isCalloutType(name: string | undefined): name is CalloutType {
  return typeof name === 'string' && (ALLOWED_CALLOUT_TYPES as readonly string[]).includes(name);
}

function mdastToPlainText(node: GenericAstNode | undefined): string {
  if (!node) return '';
  if ((node.type === 'inlineMath' || node.type === 'math') && typeof node.value === 'string') {
    const expr = node.value.replace(/\s+/g, ' ').trim();
    return expr ? `$${expr}$` : '';
  }
  if (typeof node.value === 'string') return node.value;
  if (Array.isArray(node.children)) {
    return node.children.map((child) => mdastToPlainText(child)).join(' ').replace(/\s+/g, ' ').trim();
  }
  return '';
}

function truncateSafeMath(input: string, maxLen: number): string {
  if (input.length <= maxLen) return input;
  const sliced = input.slice(0, maxLen).trimEnd();
  const dollarCount = (sliced.match(/\$/g) ?? []).length;
  if (dollarCount % 2 === 1) {
    const lastDollar = sliced.lastIndexOf('$');
    return lastDollar > 0 ? sliced.slice(0, lastDollar).trimEnd() : sliced;
  }
  return sliced;
}

function hastToPlainText(node: GenericAstNode | undefined): string {
  if (!node) return '';
  if (node.type === 'text' && typeof node.value === 'string') {
    return node.value;
  }
  if (node.tagName === 'code' && Array.isArray(node.properties?.className)) {
    const classes = node.properties.className as string[];
    if (classes.includes('language-math') || classes.includes('math-inline')) {
      const inner = Array.isArray(node.children)
        ? node.children.map((child) => hastToPlainText(child)).join('').trim()
        : '';
      return inner ? `$${inner}$` : '';
    }
  }
  if (Array.isArray(node.children)) {
    return node.children.map((child) => hastToPlainText(child)).join('').replace(/\s+/g, ' ').trim();
  }
  return '';
}

function splitInlineMathToMdast(input: string): GenericAstNode[] {
  const nodes: GenericAstNode[] = [];
  const regex = /\$([^$\n]+?)\$/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      nodes.push({ type: 'text', value: input.slice(lastIndex, match.index) });
    }
    nodes.push({
      type: 'inlineMath',
      value: match[1],
      data: {
        hName: 'code',
        hProperties: { className: ['language-math', 'math-inline'] },
        hChildren: [{ type: 'text', value: match[1] }],
      },
    });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    nodes.push({ type: 'text', value: input.slice(lastIndex) });
  }

  if (nodes.length === 0) {
    nodes.push({ type: 'text', value: input });
  }

  return nodes;
}

function reconstructDirectiveText(prefix: ':' | '::', node: GenericAstNode): string {
  const name = node.name ?? '';
  let text = `${prefix}${name}`;
  const labelText = mdastToPlainText(node);
  if (labelText) {
    text += `[${labelText}]`;
  }
  if (node.attributes && Object.keys(node.attributes).length > 0) {
    const attrs = Object.entries(node.attributes)
      .filter(([, v]) => v !== undefined && v !== null)
      .map(([k, v]) => `${k}="${v}"`)
      .join(' ');
    if (attrs) {
      text += `{${attrs}}`;
    }
  }
  return text;
}

interface CalloutPluginOptions {
  subject?: SubjectId;
  onCallout?: (entry: CourseCalloutEntry) => void;
}

function getCalloutLabelForSubject(type: CalloutType, subject?: SubjectId): string {
  if (subject === 'philosophie') {
    if (type === 'formule') return 'Repère clé';
    if (type === 'theoreme') return 'À retenir';
    if (type === 'prerequis') return 'Point de départ';
  } else if (subject === 'histoire') {
    if (type === 'formule') return 'Repères & Dates';
    if (type === 'theoreme') return 'À retenir';
    if (type === 'prerequis') return 'Contexte';
  } else if (subject === 'geographie') {
    if (type === 'formule') return 'Repères & Chiffres';
    if (type === 'theoreme') return 'À retenir';
    if (type === 'prerequis') return 'Rappel';
  }
  return CALLOUT_LABELS[type];
}

function remarkBacCallouts(options: CalloutPluginOptions = {}) {
  return (tree: GenericAstNode) => {
    const slugger = new GithubSlugger();

    // Neutralize inline textDirectives (e.g. f:x, Remarque:suite) and leafDirectives (::foo)
    visit(tree as never, (node: GenericAstNode) => {
      if (node.type === 'textDirective') {
        const reconstructed = reconstructDirectiveText(':', node);
        node.type = 'text';
        node.value = reconstructed;
        delete node.name;
        delete node.children;
        delete node.attributes;
        delete node.data;
        return;
      }

      if (node.type === 'leafDirective') {
        const reconstructed = reconstructDirectiveText('::', node);
        node.type = 'paragraph';
        node.children = [{ type: 'text', value: reconstructed }];
        delete node.name;
        delete node.attributes;
        delete node.data;
      }
    });

    // Transform containerDirectives
    visit(
      tree as never,
      'containerDirective',
      (node: GenericAstNode, index: number | undefined, parent: GenericAstNode | undefined) => {
        if (!isCalloutType(node.name)) {
          // Unwrap unknown containerDirective so prose isn't lost
          if (parent && Array.isArray(parent.children) && typeof index === 'number') {
            parent.children.splice(index, 1, ...(node.children ?? []));
            return index;
          }
          return;
        }

        const type: CalloutType = node.name;
        const defaultLabel = getCalloutLabelForSubject(type, options.subject);
        const rawChildren = Array.isArray(node.children) ? [...node.children] : [];

        let titleNodes: GenericAstNode[] = [{ type: 'text', value: defaultLabel }];
        let plainTitle = defaultLabel;

        const firstChild = rawChildren[0];
        if (
          firstChild &&
          firstChild.type === 'paragraph' &&
          firstChild.data &&
          firstChild.data.directiveLabel === true
        ) {
          rawChildren.shift();
          const extracted = mdastToPlainText(firstChild);
          if (extracted) {
            plainTitle = extracted;
            titleNodes = firstChild.children && firstChild.children.length > 0
              ? firstChild.children
              : [{ type: 'text', value: extracted }];
          }
        }

        const calloutId = `callout-${slugger.slug(plainTitle || type)}`;
        const attrs = node.attributes ?? {};
        const usage = typeof attrs.usage === 'string' ? attrs.usage.trim() : '';
        const units = typeof attrs.units === 'string' ? attrs.units.trim() : '';
        const trap = typeof attrs.trap === 'string' ? attrs.trap.trim() : '';

        const bodyPlainText = rawChildren
          .map((child) => mdastToPlainText(child))
          .filter(Boolean)
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim();

        options.onCallout?.({
          id: calloutId,
          type,
          title: plainTitle,
          bodyText: bodyPlainText,
          ...(usage ? { usage } : {}),
          ...(units ? { units } : {}),
          ...(trap ? { trap } : {}),
        });

        const hProperties: Record<string, unknown> = {
          id: calloutId,
          className: ['callout', `callout-${type}`],
          'data-callout-type': type,
          'data-callout-title': plainTitle,
        };

        if (type === 'formule') {
          if (usage) hProperties['data-formula-usage'] = usage;
          if (units) hProperties['data-formula-units'] = units;
          if (trap) hProperties['data-formula-trap'] = trap;
        }

        const titleBarNode: GenericAstNode = {
          type: 'bacCalloutTitle',
          data: {
            hName: 'div',
            hProperties: { className: ['callout-title'] },
          },
          children: [
            {
              type: 'bacCalloutBadge',
              data: {
                hName: 'span',
                hProperties: { className: ['callout-badge'] },
              },
              children: [{ type: 'text', value: defaultLabel }],
            },
            {
              type: 'bacCalloutTitleText',
              data: { hName: 'span' },
              children: titleNodes,
            },
          ],
        };

        const bodyWrapperNode: GenericAstNode = {
          type: 'bacCalloutBody',
          data: {
            hName: 'div',
            hProperties: { className: ['callout-body'] },
          },
          children: rawChildren,
        };

        const nextChildren: GenericAstNode[] = [titleBarNode, bodyWrapperNode];

        if (type === 'formule' && (usage || units || trap)) {
          const isHumanities =
            options.subject === 'philosophie' ||
            options.subject === 'histoire' ||
            options.subject === 'geographie';
          const metaItems: GenericAstNode[] = [];
          const metaEntries: Array<{ key: 'usage' | 'units' | 'trap'; label: string; value: string }> = [
            { key: 'usage', label: isHumanities ? 'Enjeu au Bac' : 'À quoi elle sert', value: usage },
            { key: 'units', label: isHumanities ? 'Repère / Contexte' : 'Unités SI', value: units },
            { key: 'trap', label: 'Piège classique', value: trap },
          ];

          for (const item of metaEntries) {
            if (!item.value) continue;
            metaItems.push({
              type: 'bacFormulaMetaItem',
              data: {
                hName: 'div',
                hProperties: {
                  className: ['formula-meta-item'],
                  'data-formula-meta': item.key,
                },
              },
              children: [
                {
                  type: 'bacFormulaMetaLabel',
                  data: {
                    hName: 'span',
                    hProperties: { className: ['formula-meta-label'] },
                  },
                  children: [{ type: 'text', value: item.label }],
                },
                {
                  type: 'bacFormulaMetaValue',
                  data: { hName: 'span' },
                  children: splitInlineMathToMdast(item.value),
                },
              ],
            });
          }

          if (metaItems.length > 0) {
            nextChildren.push({
              type: 'bacFormulaMetaGrid',
              data: {
                hName: 'div',
                hProperties: { className: ['formula-meta-grid'] },
              },
              children: metaItems,
            });
          }
        }

        node.data = {
          ...(node.data ?? {}),
          hName: 'div',
          hProperties,
        };
        node.children = nextChildren;
      }
    );
  };
}

function rehypeExtractToc(onHeading: (heading: TocHeading) => void) {
  return (tree: GenericAstNode) => {
    visit(tree as never, 'element', (node: GenericAstNode) => {
      if (node.tagName !== 'h2' && node.tagName !== 'h3') return;
      const id = node.properties?.id;
      if (typeof id !== 'string' || !id) return;
      const text = hastToPlainText(node);
      if (!text) return;
      onHeading({
        id,
        text,
        level: node.tagName === 'h2' ? 2 : 3,
      });
    });
  };
}

function rehypeCollectKatexErrors(onError: (err: string) => void) {
  return (tree: GenericAstNode) => {
    visit(tree as never, 'element', (node: GenericAstNode) => {
      const classes = node.properties?.className;
      const hasErrorClass =
        Array.isArray(classes) && classes.some((c) => c === 'katex-error');
      if (!hasErrorClass) return;
      const title =
        typeof node.properties?.title === 'string'
          ? node.properties.title
          : 'Erreur KaTeX';
      const raw = hastToPlainText(node);
      onError(raw ? `${title}: ${raw}` : title);
    });
  };
}

export function normalizeCourseFrontmatter(
  rawData: Record<string, unknown>
): CourseFrontmatter {
  const subjectRaw = typeof rawData.subject === 'string' ? rawData.subject : 'mathematiques';
  const subject: SubjectId = (VALID_SUBJECTS as readonly string[]).includes(subjectRaw)
    ? (subjectRaw as SubjectId)
    : 'mathematiques';

  const sourceScope: SourceScope =
    rawData.sourceScope === 'programme-officiel' ? 'programme-officiel' : 'lgf';

  const toStringArray = (val: unknown): string[] =>
    Array.isArray(val) ? val.filter((v): v is string => typeof v === 'string') : [];

  return {
    title: typeof rawData.title === 'string' ? rawData.title : 'Chapitre sans titre',
    subject,
    chapterSlug: typeof rawData.chapterSlug === 'string' ? rawData.chapterSlug : '',
    chapterNumber:
      typeof rawData.chapterNumber === 'number' && Number.isFinite(rawData.chapterNumber)
        ? rawData.chapterNumber
        : 0,
    subtitle: typeof rawData.subtitle === 'string' ? rawData.subtitle : '',
    estimatedMinutes:
      typeof rawData.estimatedMinutes === 'number' &&
      Number.isFinite(rawData.estimatedMinutes)
        ? rawData.estimatedMinutes
        : 30,
    sourceScope,
    prerequisites: toStringArray(rawData.prerequisites),
    keyNotions: toStringArray(rawData.keyNotions),
    sourceDocs: toStringArray(rawData.sourceDocs),
  };
}

export function parseCourseFrontmatter(rawMd: string): {
  frontmatter: CourseFrontmatter;
  content: string;
} {
  const parsed = matter(rawMd);
  return {
    frontmatter: normalizeCourseFrontmatter(parsed.data as Record<string, unknown>),
    content: parsed.content,
  };
}

export async function compileCourseMarkdown(rawMd: string): Promise<CompiledCourse> {
  const { frontmatter, content } = parseCourseFrontmatter(rawMd);
  const toc: TocHeading[] = [];
  const katexErrors: string[] = [];
  const calloutCounts: Record<CalloutType, number> = {
    definition: 0,
    theoreme: 0,
    methode: 0,
    attention: 0,
    formule: 0,
    prerequis: 0,
  };

  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkDirective)
    .use(remarkMath)
    .use(remarkBacCallouts, {
      subject: frontmatter.subject,
      onCallout: (entry) => {
        calloutCounts[entry.type] += 1;
      },
    })
    .use(remarkRehype, { allowDangerousHtml: false })
    .use(rehypeSlug)
    .use(rehypeExtractToc, (heading: TocHeading) => {
      toc.push(heading);
    })
    .use(rehypeKatex, { strict: false, throwOnError: false, errorColor: '#E11D48' })
    .use(rehypeCollectKatexErrors, (err: string) => {
      katexErrors.push(err);
    })
    .use(rehypeStringify)
    .process(content);

  return {
    frontmatter,
    html: String(file),
    toc,
    katexErrors,
    calloutCounts,
  };
}

export async function extractCourseSearchEntries(
  rawMd: string,
  subject: SubjectId,
  chapterSlug: string
): Promise<SearchIndexItem[]> {
  const { frontmatter, content } = parseCourseFrontmatter(rawMd);
  const headings: TocHeading[] = [];
  const callouts: CourseCalloutEntry[] = [];

  await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkDirective)
    .use(remarkMath)
    .use(remarkBacCallouts, {
      onCallout: (entry) => {
        callouts.push(entry);
      },
    })
    .use(remarkRehype, { allowDangerousHtml: false })
    .use(rehypeSlug)
    .use(rehypeExtractToc, (heading: TocHeading) => {
      headings.push(heading);
    })
    .use(rehypeStringify)
    .process(content);

  const items: SearchIndexItem[] = [];
  const baseHref = `/matiere/${subject}/${chapterSlug}/`;

  items.push({
    id: `chapter:${subject}:${chapterSlug}`,
    kind: 'chapter',
    subject,
    title: frontmatter.title,
    subtitle: frontmatter.subtitle,
    snippet: frontmatter.keyNotions.join(' · ').trim(),
    keywords: [...frontmatter.keyNotions, ...frontmatter.prerequisites],
    href: baseHref,
    badge: `Ch. ${frontmatter.chapterNumber}`,
  });

  for (const h of headings) {
    items.push({
      id: `heading:${subject}:${chapterSlug}:${h.id}`,
      kind: 'heading',
      subject,
      title: h.text,
      subtitle: frontmatter.title,
      snippet: `${frontmatter.title} — ${h.text}`,
      keywords: [frontmatter.title, ...frontmatter.keyNotions],
      href: `${baseHref}#${h.id}`,
      badge: h.level === 2 ? 'Section' : 'Sous-section',
    });
  }

  for (const c of callouts) {
    if (c.type !== 'formule' && c.type !== 'definition') continue;
    const extra = [c.usage, c.units, c.trap].filter(Boolean).join(' · ');
    items.push({
      id: `${c.type}:${subject}:${chapterSlug}:${c.id}`,
      kind: c.type,
      subject,
      title: c.title,
      subtitle: frontmatter.title,
      snippet: truncateSafeMath([c.bodyText, extra].filter(Boolean).join(' — '), 220),
      keywords: [frontmatter.title, c.usage ?? '', c.units ?? ''].filter(Boolean),
      href: `${baseHref}#${c.id}`,
      badge: c.type === 'formule' ? 'Formule' : 'Définition',
    });
  }

  return items;
}
