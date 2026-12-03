'use client';

import katex from 'katex';
import React, { useMemo } from 'react';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderInlineFormatting(text: string): string {
  let out = escapeHtml(text);
  out = out.replace(
    /`([^`]+)`/g,
    '<code class="rounded bg-subtle px-1 py-0.5 font-mono text-[0.875em]">$1</code>'
  );
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-ink">$1</strong>');
  out = out.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
  return out;
}

export function renderMathMarkdownToHtml(input: string): string {
  if (!input) return '';

  // Remplace d'abord $$...$$ et $...$ par des marqueurs neutres afin que **...** / *...*
  // englobant des formules KaTeX (ex. **$E(X)$**) soient bien formatés en gras/italique.
  const mathHtmlList: string[] = [];
  let i = 0;
  let placeholderText = '';

  const pushMath = (expr: string, displayMode: boolean) => {
    const idx = mathHtmlList.length;
    try {
      mathHtmlList.push(
        katex.renderToString(expr, {
          displayMode,
          throwOnError: false,
          strict: false,
        })
      );
    } catch {
      mathHtmlList.push(`<code>${escapeHtml(expr)}</code>`);
    }
    placeholderText += `\uE000MATH${idx}\uE001`;
  };

  while (i < input.length) {
    if (input[i] === '\\' && input[i + 1] === '$') {
      placeholderText += '$';
      i += 2;
      continue;
    }

    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        pushMath(input.slice(i + 2, end).trim(), true);
        i = end + 2;
        continue;
      }
    }

    if (input[i] === '$') {
      let end = i + 1;
      while (end < input.length) {
        if (input[end] === '\\') {
          end += 2;
          continue;
        }
        if (input[end] === '$') break;
        end += 1;
      }
      if (end < input.length && input[end] === '$' && end > i + 1) {
        pushMath(input.slice(i + 1, end).trim(), false);
        i = end + 1;
        continue;
      }
    }

    placeholderText += input[i];
    i += 1;
  }

  const lines = placeholderText.split('\n');
  const formatted = lines
    .map((line, idx) => {
      const htmlLine = renderInlineFormatting(line);
      return idx === 0 ? htmlLine : `<br />${htmlLine}`;
    })
    .join('');

  return formatted.replace(/\uE000MATH(\d+)\uE001/g, (_, idxStr: string) => {
    return mathHtmlList[Number(idxStr)] ?? '';
  });
}

interface MathTextProps {
  text: string;
  className?: string;
  as?: 'div' | 'span' | 'p';
}

export function MathText({ text, className = '', as = 'span' }: MathTextProps) {
  const html = useMemo(() => renderMathMarkdownToHtml(text), [text]);
  const Tag = as;
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
