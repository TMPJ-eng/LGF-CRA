'use client';

import { BookOpenCheck, CheckCircle2, FileText, HelpCircle, List, Sparkles } from 'lucide-react';
import React, { useState } from 'react';

import { CourseQuickDrills } from '@/components/chapter/CourseQuickDrills';
import { CourseSimpleExplainer } from '@/components/chapter/CourseSimpleExplainer';
import { CourseVisualExample } from '@/components/chapter/CourseVisualExample';
import { useStorage } from '@/components/providers/StorageProvider';
import { MathText } from '@/components/ui/MathText';
import { chapterKey } from '@/lib/storage';
import type { CompiledCourse, SubjectId } from '@/types/content';

interface CourseTabProps {
  subject: SubjectId;
  chapterSlug: string;
  course: CompiledCourse;
}

export function CourseTab({ subject, chapterSlug, course }: CourseTabProps) {
  const { state, markCourseRead } = useStorage();
  const [expressMode, setExpressMode] = useState(false);
  const [tocOpenMobile, setTocOpenMobile] = useState(false);

  const key = chapterKey(subject, chapterSlug);
  const isRead = Boolean(state.chapters[key]?.courseRead);
  const isHumanities =
    subject === 'philosophie' || subject === 'histoire' || subject === 'geographie';
  const expressLabel = isHumanities ? 'Mode Fiche Express' : 'Mode Formulaire Express';

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_240px]">
      <div className="min-w-0">
        {/* Toolbar */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-subtle/60 px-4 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="express-mode-toggle"
              aria-pressed={expressMode}
              onClick={() => setExpressMode((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                expressMode
                  ? 'border-accent-math bg-accent-math/10 text-ink'
                  : 'border-border bg-surface text-ink-secondary hover:bg-subtle hover:text-ink'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{expressLabel}</span>
            </button>

            <a
              href="#comprendre-simplement"
              onClick={() => setExpressMode(false)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-700 transition-colors hover:bg-indigo-500/20 dark:text-indigo-300"
            >
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Pas compris ?</span>
            </a>

            {course.toc.length > 0 && (
              <button
                type="button"
                onClick={() => setTocOpenMobile((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink lg:hidden"
              >
                <List className="h-3.5 w-3.5" />
                <span>Sommaire</span>
              </button>
            )}
          </div>

          <button
            type="button"
            data-testid="mark-course-read"
            onClick={() => markCourseRead(subject, chapterSlug, !isRead)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              isRead
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                : 'border-border bg-surface text-ink-secondary hover:bg-subtle hover:text-ink'
            }`}
          >
            {isRead ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Cours lu</span>
              </>
            ) : (
              <>
                <BookOpenCheck className="h-3.5 w-3.5" />
                <span>Marquer comme lu</span>
              </>
            )}
          </button>
        </div>

        {expressMode && (
          <div className="mb-5 rounded-xl border border-accent-math/30 bg-accent-math/5 px-4 py-2.5 text-xs text-ink-secondary">
            <strong className="font-semibold text-ink">{expressLabel} actif :</strong>{' '}
            {isHumanities
              ? 'seuls les titres, définitions et repères essentiels sont affichés.'
              : 'seuls les titres, définitions et formules essentielles sont affichés.'}
          </div>
        )}

        {/* Mobile TOC */}
        {tocOpenMobile && course.toc.length > 0 && (
          <nav
            aria-label="Sommaire du cours"
            className="mb-5 rounded-xl border border-border bg-surface p-4 lg:hidden"
          >
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Table des matières
            </p>
            <ul className="space-y-1.5 text-sm">
              {course.toc.map((item) => (
                <li key={item.id} className={item.level === 3 ? 'pl-3' : ''}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setTocOpenMobile(false)}
                    className="text-ink-secondary transition-colors hover:text-ink"
                  >
                    <MathText text={item.text} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Main course prose */}
        <article className="rounded-2xl border border-border bg-surface p-5 shadow-xs sm:p-8">
          <div
            className="course-prose"
            data-express-mode={expressMode ? 'true' : 'false'}
            dangerouslySetInnerHTML={{ __html: course.html }}
          />

          {!expressMode && <CourseSimpleExplainer subject={subject} chapterSlug={chapterSlug} />}
          {!expressMode && <CourseVisualExample chapterSlug={chapterSlug} />}
          {!expressMode && <CourseQuickDrills subject={subject} chapterSlug={chapterSlug} />}

          {/* Footer metadata */}
          {course.frontmatter.sourceDocs.length > 0 && (
            <div className="mt-10 border-t border-border-subtle pt-5">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                <FileText className="h-3.5 w-3.5" />
                <span>Sources de cours</span>
              </p>
              <ul className="space-y-1 text-xs text-ink-secondary">
                {course.frontmatter.sourceDocs.map((doc) => (
                  <li key={doc} className="truncate font-mono text-[11px]">
                    {doc}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>
      </div>

      {/* Desktop Sticky TOC */}
      {course.toc.length > 0 && (
        <aside className="hidden lg:block">
          <div className="sticky top-20 rounded-2xl border border-border bg-surface p-4 shadow-xs">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Table des matières
            </p>
            <nav aria-label="Table des matières">
              <ul className="space-y-2 text-xs leading-snug">
                {course.toc.map((item) => (
                  <li key={item.id} className={item.level === 3 ? 'pl-3' : ''}>
                    <a
                      href={`#${item.id}`}
                      className="block text-ink-secondary transition-colors hover:text-ink"
                    >
                      <MathText text={item.text} />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {course.frontmatter.keyNotions.length > 0 && (
              <div className="mt-5 border-t border-border-subtle pt-4">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  Notions clés
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {course.frontmatter.keyNotions.map((notion) => (
                    <span
                      key={notion}
                      className="rounded-md border border-border-subtle bg-subtle px-2 py-0.5 text-[11px] text-ink-secondary"
                    >
                      {notion}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      )}
    </div>
  );
}
