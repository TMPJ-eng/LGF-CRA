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
  out = out.replace(/`([^`]+)`/g, '<code class="rounded bg-subtle px-1 py-0.5 font-mono text-[0.875em]">$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-ink">$1</strong>');
  out = out.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
  return out;
}

export function renderMathMarkdownToHtml(input: string): string {
  if (!input) return '';

  // Tokenize $$...$$ and $...$ math segments first so markdown formatting doesn't touch LaTeX
  const tokens: Array<{ type: 'text' | 'display' | 'inline'; value: string }> = [];
  let i = 0;
  let buf = '';

  const flushBuf = () => {
    if (buf) {
      tokens.push({ type: 'text', value: buf });
      buf = '';
    }
  };

  while (i < input.length) {
    if (input[i] === '\\' && input[i + 1] === '$') {
      buf += '$';
      i += 2;
      continue;
    }

    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        flushBuf();
        tokens.push({ type: 'display', value: input.slice(i + 2, end).trim() });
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
        flushBuf();
        tokens.push({ type: 'inline', value: input.slice(i + 1, end).trim() });
        i = end + 1;
        continue;
      }
    }

    buf += input[i];
    i += 1;
  }
  flushBuf();

  const htmlParts = tokens.map((tok) => {
    if (tok.type === 'display' || tok.type === 'inline') {
      try {
        return katex.renderToString(tok.value, {
          displayMode: tok.type === 'display',
          throwOnError: false,
          strict: false,
        });
      } catch {
        return `<code>${escapeHtml(tok.value)}</code>`;
      }
    }

    // Handle line breaks & simple bullet lists
    const lines = tok.value.split('\n');
    return lines
      .map((line, idx) => {
        const formatted = renderInlineFormatting(line);
        if (idx === 0) return formatted;
        return `<br />${formatted}`;
      })
      .join('');
  });

  return htmlParts.join('');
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
