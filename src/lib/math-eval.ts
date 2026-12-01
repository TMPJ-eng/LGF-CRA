export interface MathEvalOptions {
  mode: 'numeric' | 'exact-fraction' | 'symbolic' | 'scientific';
  expectedLatex?: string;
  expectedNumeric?: number;
  acceptedVariants?: string[];
  tolerance?: number;
  strictExact?: boolean;
  symbolicVariables?: string[];
  requireSigFigs?: number;
}

export interface MathEvalResult {
  isCorrect: boolean;
  status: 'exact' | 'approx' | 'correct_sigfig_warning' | 'wrong' | 'invalid_syntax';
  feedback: string;
  userValue?: number;
  expectedValue?: number;
  userSigFigs?: number | null;
}

export interface SigFigAnalysis {
  sigFigs: number | null;
  decimals: number | null;
  isAmbiguousIntegerTrailingZero: boolean;
  normalizedNumber: number | null;
}

export interface RoundedSigFigResult {
  rounded: number;
  decimalStr: string;
  scientificStr: string;
  scientificLatex: string;
}

const MAX_INPUT_LENGTH = 500;
const MAX_AST_DEPTH = 40;
const MAX_REWRITE_ITERS = 64;

const MULTI_CHAR_FUNCS = [
  'nthRoot',
  'log10',
  'sqrt',
  'binom',
  'exp',
  'sin',
  'cos',
  'tan',
  'abs',
  'ln',
] as const;

type FuncName = (typeof MULTI_CHAR_FUNCS)[number];

type Token =
  | { type: 'NUMBER'; value: number }
  | { type: 'CONST'; value: 'e' | 'pi' }
  | { type: 'VAR'; value: string }
  | { type: 'FUNC'; value: FuncName }
  | { type: 'OP'; value: '+' | '-' | '*' | '/' | '^'; implicit?: boolean }
  | { type: 'BANG' }
  | { type: 'LPAREN' }
  | { type: 'RPAREN' }
  | { type: 'COMMA' };

type AstNode =
  | { kind: 'number'; value: number }
  | { kind: 'const'; name: 'e' | 'pi' }
  | { kind: 'var'; name: string }
  | { kind: 'unary'; op: '+' | '-'; arg: AstNode }
  | { kind: 'binary'; op: '+' | '-' | '*' | '/' | '^'; left: AstNode; right: AstNode }
  | { kind: 'factorial'; arg: AstNode }
  | { kind: 'call'; name: FuncName; args: AstNode[] };

function skipWhitespace(str: string, idx: number): number {
  let i = idx;
  while (i < str.length && /\s/.test(str[i])) i += 1;
  return i;
}

function readBalancedBraces(
  str: string,
  openIndex: number
): { content: string; endIndex: number } | null {
  if (str[openIndex] !== '{') return null;
  let depth = 0;
  let i = openIndex;
  while (i < str.length) {
    const ch = str[i];
    if (ch === '\\' && i + 1 < str.length) {
      i += 2;
      continue;
    }
    if (ch === '{') {
      depth += 1;
    } else if (ch === '}') {
      depth -= 1;
      if (depth === 0) {
        return { content: str.slice(openIndex + 1, i), endIndex: i + 1 };
      }
    }
    i += 1;
  }
  return null;
}

function readBalancedBrackets(
  str: string,
  openIndex: number
): { content: string; endIndex: number } | null {
  if (str[openIndex] !== '[') return null;
  let depth = 0;
  let i = openIndex;
  while (i < str.length) {
    const ch = str[i];
    if (ch === '\\' && i + 1 < str.length) {
      i += 2;
      continue;
    }
    if (ch === '[') {
      depth += 1;
    } else if (ch === ']') {
      depth -= 1;
      if (depth === 0) {
        return { content: str.slice(openIndex + 1, i), endIndex: i + 1 };
      }
    }
    i += 1;
  }
  return null;
}

function readBraceOrSingleArg(
  str: string,
  startIndex: number
): { content: string; endIndex: number } | null {
  const i = skipWhitespace(str, startIndex);
  if (i >= str.length) return null;
  if (str[i] === '{') {
    return readBalancedBraces(str, i);
  }
  if (str[i] === '\\') {
    const m = /^\\[a-zA-Z]+/.exec(str.slice(i));
    if (m) {
      return { content: m[0], endIndex: i + m[0].length };
    }
  }
  return { content: str[i], endIndex: i + 1 };
}

function rewriteCommandWithTwoArgs(
  input: string,
  commands: string[],
  emit: (a: string, b: string) => string
): string {
  let out = input;
  for (let iter = 0; iter < MAX_REWRITE_ITERS; iter += 1) {
    let foundIdx = -1;
    let foundCmd = '';
    for (const cmd of commands) {
      const idx = out.indexOf(cmd);
      if (idx !== -1 && (foundIdx === -1 || idx < foundIdx)) {
        // Ensure command isn't prefix of a longer command (e.g. \frac vs \fracx)
        const after = out[idx + cmd.length];
        if (!after || !/[a-zA-Z]/.test(after)) {
          foundIdx = idx;
          foundCmd = cmd;
        }
      }
    }
    if (foundIdx === -1) break;

    const arg1 = readBraceOrSingleArg(out, foundIdx + foundCmd.length);
    if (!arg1) throw new Error('Malformed command arg1');
    const arg2 = readBraceOrSingleArg(out, arg1.endIndex);
    if (!arg2) throw new Error('Malformed command arg2');

    const replacement = emit(arg1.content, arg2.content);
    out = out.slice(0, foundIdx) + replacement + out.slice(arg2.endIndex);
  }
  return out;
}

function rewriteSqrt(input: string): string {
  let out = input;
  for (let iter = 0; iter < MAX_REWRITE_ITERS; iter += 1) {
    const idx = out.indexOf('\\sqrt');
    if (idx === -1) break;
    const after = out[idx + 5];
    if (after && /[a-zA-Z]/.test(after)) break;

    let pos = skipWhitespace(out, idx + 5);
    let degree: string | null = null;
    if (out[pos] === '[') {
      const bracket = readBalancedBrackets(out, pos);
      if (!bracket) throw new Error('Malformed sqrt degree');
      degree = bracket.content;
      pos = bracket.endIndex;
    }

    const radicand = readBraceOrSingleArg(out, pos);
    if (!radicand) throw new Error('Malformed sqrt radicand');

    const replacement = degree
      ? `nthRoot((${radicand.content}),(${degree}))`
      : `sqrt((${radicand.content}))`;
    out = out.slice(0, idx) + replacement + out.slice(radicand.endIndex);
  }
  return out;
}

function rewriteAbsoluteValue(input: string): string {
  let out = input
    .replace(/\\lvert/g, '|')
    .replace(/\\rvert/g, '|')
    .replace(/\\left\|/g, '|')
    .replace(/\\right\|/g, '|');

  // Rewrite \abs{...}
  for (let iter = 0; iter < MAX_REWRITE_ITERS; iter += 1) {
    const idx = out.indexOf('\\abs');
    if (idx === -1) break;
    const arg = readBraceOrSingleArg(out, idx + 4);
    if (!arg) throw new Error('Malformed abs argument');
    out = out.slice(0, idx) + `abs((${arg.content}))` + out.slice(arg.endIndex);
  }

  // Pair remaining |...|
  while (out.includes('|')) {
    const first = out.indexOf('|');
    const second = out.indexOf('|', first + 1);
    if (second === -1) {
      throw new Error('Unmatched |');
    }
    const inner = out.slice(first + 1, second);
    out = out.slice(0, first) + `abs((${inner}))` + out.slice(second + 1);
  }

  return out;
}

const MULTI_ARG_SEP = '\u0000';

function protectMultiArgCommas(input: string): string {
  let out = '';
  let i = 0;
  while (i < input.length) {
    let matchedFn: string | null = null;
    for (const fn of ['binom(', 'nthRoot(']) {
      if (input.startsWith(fn, i) && (i === 0 || !/[a-zA-Z]/.test(input[i - 1]))) {
        matchedFn = fn;
        break;
      }
    }
    if (!matchedFn) {
      out += input[i];
      i += 1;
      continue;
    }

    out += matchedFn;
    i += matchedFn.length;
    let depth = 1;
    const argStart = i;
    const topCommas: number[] = [];
    while (i < input.length && depth > 0) {
      const ch = input[i];
      if (ch === '(') depth += 1;
      else if (ch === ')') depth -= 1;
      else if (ch === ',' && depth === 1) topCommas.push(i);
      if (depth > 0) i += 1;
    }

    const inner = input.slice(argStart, i);
    if (depth === 0 && topCommas.length > 0) {
      let sepIdx = topCommas[0];
      if (topCommas.length > 1) {
        const spaced = topCommas.find(
          (idx) => /\s/.test(input[idx - 1] ?? '') || /\s/.test(input[idx + 1] ?? '')
        );
        sepIdx = spaced ?? topCommas[topCommas.length - 1];
      }
      const relIdx = sepIdx - argStart;
      const innerWithSep =
        inner.slice(0, relIdx) + MULTI_ARG_SEP + inner.slice(relIdx + 1);
      out += protectMultiArgCommas(innerWithSep);
    } else {
      out += inner;
    }

    if (i < input.length && input[i] === ')') {
      out += ')';
      i += 1;
    }
  }
  return out;
}

function rewriteExponentBraces(input: string): string {
  let out = input;
  for (let iter = 0; iter < MAX_REWRITE_ITERS; iter += 1) {
    const match = /\^\s*\{/.exec(out);
    if (!match) break;
    const braceStart = match.index + match[0].length - 1;
    const arg = readBalancedBraces(out, braceStart);
    if (!arg) throw new Error('Unclosed exponent braces');
    out = out.slice(0, match.index) + `^(${arg.content})` + out.slice(arg.endIndex);
  }
  return out;
}

export function normalizeLatexToExpr(raw: string, allowDecimalComma = true): string {
  if (typeof raw !== 'string') throw new Error('Input must be string');
  if (raw.length > MAX_INPUT_LENGTH) throw new Error('Input too long');

  let s = raw.trim();
  if (!s) throw new Error('Empty expression');

  // Strip surrounding $ if passed accidentally
  if (s.startsWith('$$') && s.endsWith('$$') && s.length > 4) {
    s = s.slice(2, -2).trim();
  } else if (s.startsWith('$') && s.endsWith('$') && s.length > 2) {
    s = s.slice(1, -1).trim();
  }

  // Strip MathLive placeholder tokens if any
  s = s.replace(/\\placeholder\{\}/g, '');

  // Formatting commands
  s = s
    .replace(/\\left(?![a-zA-Z])/g, '')
    .replace(/\\right(?![a-zA-Z])/g, '')
    .replace(/\\displaystyle/g, '')
    .replace(/\\textstyle/g, '')
    .replace(/\\scriptstyle/g, '')
    .replace(/\\qquad/g, ' ')
    .replace(/\\quad/g, ' ')
    .replace(/\\[,;:! ]/g, ' ')
    .replace(/~/g, ' ');

  // Constants and operator names (preserve \exponentialE / \mathrm{e} / \pi until after \frac & \sqrt arg extraction)
  s = s
    .replace(/\\text\{,\}/g, '.')
    .replace(/\\operatorname\{ln\}/g, '\\ln')
    .replace(/\\operatorname\{exp\}/g, '\\exp')
    .replace(/\\operatorname\{sin\}/g, '\\sin')
    .replace(/\\operatorname\{cos\}/g, '\\cos')
    .replace(/\\operatorname\{tan\}/g, '\\tan')
    .replace(/\\operatorname\{log\}/g, '\\log');

  // Protect multi-arg commas inside binom(...) and nthRoot(...) from French decimal-comma normalization
  s = protectMultiArgCommas(s);

  // French decimal comma inside braces: 0{,}5 -> 0.5
  s = s.replace(/\{,\}/g, '.');
  if (allowDecimalComma) {
    s = s.replace(/(?<=\d),(?=\d)/g, '.');
    s = s.replace(/(^|[^\w.])\s*,(?=\d)/g, '$1.');
  }
  s = s.replaceAll(MULTI_ARG_SEP, ',');

  // Normalize dashes and operator symbols (keep \pi intact for brace-less \frac\pi2 / \sqrt\pi)
  s = s
    .replace(/[−–]/g, '-')
    .replace(/\\cdot(?![a-zA-Z])/g, '*')
    .replace(/\\times(?![a-zA-Z])/g, '*')
    .replace(/[×·]/g, '*')
    .replace(/\\div(?![a-zA-Z])/g, '/')
    .replace(/÷/g, '/');

  // Absolute values
  s = rewriteAbsoluteValue(s);

  // \frac, \dfrac, \tfrac, \cfrac
  s = rewriteCommandWithTwoArgs(
    s,
    ['\\dfrac', '\\tfrac', '\\cfrac', '\\frac'],
    (num, den) => `((${num})/(${den}))`
  );

  // \binom
  s = rewriteCommandWithTwoArgs(s, ['\\binom'], (n, k) => `binom((${n}),(${k}))`);

  // \sqrt and \sqrt[n]{a}
  s = rewriteSqrt(s);

  // ^{...} -> ^(...)
  s = rewriteExponentBraces(s);

  // Replace constants & remaining function commands after \frac/\sqrt/^{...} rewriting
  s = s
    .replace(/\\exponentialE(?![a-zA-Z])/g, '(e)')
    .replace(/\\mathrm\{e\}/g, '(e)')
    .replace(/\\pi(?![a-zA-Z])/g, 'pi')
    .replace(/π/g, 'pi')
    .replace(/\\ln(?![a-zA-Z])/g, 'ln')
    .replace(/\\log(?![a-zA-Z])/g, 'log10')
    .replace(/\\exp(?![a-zA-Z])/g, 'exp')
    .replace(/\\sin(?![a-zA-Z])/g, 'sin')
    .replace(/\\cos(?![a-zA-Z])/g, 'cos')
    .replace(/\\tan(?![a-zA-Z])/g, 'tan');

  // Convert remaining bare grouping braces { ... } -> ( ... )
  s = s.replace(/\{/g, '(').replace(/\}/g, ')');

  // Any remaining backslash commands are unsupported LaTeX
  if (/\\[a-zA-Z]+/.test(s)) {
    throw new Error('Unsupported LaTeX command');
  }

  // Disambiguate spaced Euler 'e' (e.g. "2e - 4", "2 e-4", "2e- 4") from tight scientific notation ("2e-4")
  s = s.replace(
    /(\d)(?:(\s+)([eE])|([eE])(?=\s+[+-]|\s*[+-]\s+\d))/g,
    (_m, d: string, _sp: string | undefined, e1: string | undefined, e2: string | undefined) =>
      `${d}*${e1 ?? e2}`
  );

  return s.replace(/\s+/g, '');
}

function needsImplicitMul(prev: Token, curr: Token): boolean {
  const prevCanMultiply =
    prev.type === 'NUMBER' ||
    prev.type === 'RPAREN' ||
    prev.type === 'BANG' ||
    prev.type === 'VAR' ||
    prev.type === 'CONST';

  if (!prevCanMultiply) return false;

  if (
    curr.type === 'LPAREN' ||
    curr.type === 'VAR' ||
    curr.type === 'CONST' ||
    curr.type === 'FUNC'
  ) {
    return true;
  }

  if (prev.type === 'RPAREN' && curr.type === 'NUMBER') {
    return true;
  }

  return false;
}

function tokenize(expr: string, variables: string[]): Token[] {
  const rawTokens: Token[] = [];
  const sortedVars = [...variables].sort((a, b) => b.length - a.length);
  let i = 0;

  while (i < expr.length) {
    const ch = expr[i];

    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }

    // Number (including scientific notation like 2e-3 or 1.5e+4, NOT 2e^{x} or 2ex)
    if (/[0-9.]/.test(ch)) {
      const rest = expr.slice(i);
      const sciMatch = /^\d+(?:\.\d+)?[eE][+-]?\d+(?![a-zA-Z_^(])/.exec(rest);
      if (sciMatch) {
        const val = Number(sciMatch[0]);
        if (!Number.isFinite(val)) throw new Error('Invalid number');
        rawTokens.push({ type: 'NUMBER', value: val });
        i += sciMatch[0].length;
        continue;
      }
      const numMatch = /^(?:\d+(?:\.\d+)?|\.\d+)/.exec(rest);
      if (!numMatch) throw new Error('Invalid decimal');
      const val = Number(numMatch[0]);
      if (!Number.isFinite(val)) throw new Error('Invalid number');
      rawTokens.push({ type: 'NUMBER', value: val });
      i += numMatch[0].length;
      continue;
    }

    if (ch === '(') {
      rawTokens.push({ type: 'LPAREN' });
      i += 1;
      continue;
    }
    if (ch === ')') {
      rawTokens.push({ type: 'RPAREN' });
      i += 1;
      continue;
    }
    if (ch === ',') {
      rawTokens.push({ type: 'COMMA' });
      i += 1;
      continue;
    }
    if (ch === '!') {
      rawTokens.push({ type: 'BANG' });
      i += 1;
      continue;
    }
    if (ch === '+' || ch === '-' || ch === '*' || ch === '/' || ch === '^') {
      rawTokens.push({ type: 'OP', value: ch });
      i += 1;
      continue;
    }

    if (/[a-zA-Z]/.test(ch)) {
      const rest = expr.slice(i);

      // 1. Multi-char known functions
      let matched = false;
      for (const fn of MULTI_CHAR_FUNCS) {
        if (rest.startsWith(fn)) {
          rawTokens.push({ type: 'FUNC', value: fn });
          i += fn.length;
          matched = true;
          break;
        }
      }
      if (matched) continue;

      // 2. 'pi' constant
      if (rest.startsWith('pi')) {
        rawTokens.push({ type: 'CONST', value: 'pi' });
        i += 2;
        continue;
      }

      // 3. Declared multi-char variable
      for (const v of sortedVars) {
        if (v.length > 1 && rest.startsWith(v)) {
          rawTokens.push({ type: 'VAR', value: v });
          i += v.length;
          matched = true;
          break;
        }
      }
      if (matched) continue;

      // 4. Single character: variable or constant 'e'
      if (variables.includes(ch)) {
        rawTokens.push({ type: 'VAR', value: ch });
        i += 1;
        continue;
      }
      if (ch === 'e') {
        rawTokens.push({ type: 'CONST', value: 'e' });
        i += 1;
        continue;
      }

      throw new Error(`Unknown identifier '${ch}'`);
    }

    throw new Error(`Unexpected character '${ch}'`);
  }

  // Insert implicit multiplication
  const tokens: Token[] = [];
  for (const tok of rawTokens) {
    if (tokens.length > 0 && needsImplicitMul(tokens[tokens.length - 1], tok)) {
      tokens.push({ type: 'OP', value: '*', implicit: true });
    }
    tokens.push(tok);
  }

  return tokens;
}

class AstParser {
  private pos = 0;

  constructor(private readonly tokens: Token[]) {}

  parse(): AstNode {
    const node = this.parseExpr(0);
    if (this.pos < this.tokens.length) {
      throw new Error('Unexpected trailing tokens');
    }
    return node;
  }

  private peek(): Token | undefined {
    return this.tokens[this.pos];
  }

  private consume(): Token {
    const tok = this.tokens[this.pos];
    this.pos += 1;
    return tok;
  }

  private checkDepth(depth: number): void {
    if (depth > MAX_AST_DEPTH) {
      throw new Error('AST depth exceeded');
    }
  }

  private parseExpr(depth: number): AstNode {
    this.checkDepth(depth);
    let left = this.parseTerm(depth);
    while (true) {
      const tok = this.peek();
      if (tok?.type === 'OP' && (tok.value === '+' || tok.value === '-')) {
        this.consume();
        const right = this.parseTerm(depth);
        left = { kind: 'binary', op: tok.value, left, right };
      } else {
        break;
      }
    }
    return left;
  }

  private parseTerm(depth: number): AstNode {
    let left = this.parseUnary(depth);
    while (true) {
      const tok = this.peek();
      if (tok?.type === 'OP' && (tok.value === '*' || tok.value === '/')) {
        this.consume();
        const right = this.parseUnary(depth);
        left = { kind: 'binary', op: tok.value, left, right };
      } else {
        break;
      }
    }
    return left;
  }

  private parseUnary(depth: number): AstNode {
    this.checkDepth(depth);
    const tok = this.peek();
    if (tok?.type === 'OP' && (tok.value === '+' || tok.value === '-')) {
      this.consume();
      const arg = this.parseUnary(depth + 1);
      return { kind: 'unary', op: tok.value, arg };
    }
    return this.parsePower(depth);
  }

  private parsePower(depth: number): AstNode {
    const base = this.parsePostfix(depth);
    const tok = this.peek();
    if (tok?.type === 'OP' && tok.value === '^') {
      this.consume();
      // Right-associative; allows unary exponent like 10^-4
      const exponent = this.parseUnary(depth + 1);
      return { kind: 'binary', op: '^', left: base, right: exponent };
    }
    return base;
  }

  private parsePostfix(depth: number): AstNode {
    let node = this.parsePrimary(depth);
    while (this.peek()?.type === 'BANG') {
      this.consume();
      node = { kind: 'factorial', arg: node };
    }
    return node;
  }

  private parsePrimary(depth: number): AstNode {
    this.checkDepth(depth);
    const tok = this.peek();
    if (!tok) throw new Error('Unexpected end of expression');

    if (tok.type === 'NUMBER') {
      this.consume();
      return { kind: 'number', value: tok.value };
    }

    if (tok.type === 'CONST') {
      this.consume();
      return { kind: 'const', name: tok.value };
    }

    if (tok.type === 'VAR') {
      this.consume();
      return { kind: 'var', name: tok.value };
    }

    if (tok.type === 'LPAREN') {
      this.consume();
      const inner = this.parseExpr(depth + 1);
      const close = this.peek();
      if (close?.type !== 'RPAREN') {
        throw new Error('Missing closing parenthesis');
      }
      this.consume();
      return inner;
    }

    if (tok.type === 'FUNC') {
      this.consume();
      let funcExp: AstNode | null = null;
      const expTok = this.peek();
      if (expTok?.type === 'OP' && expTok.value === '^') {
        this.consume();
        funcExp = this.parseUnary(depth + 1);
        const maybeMul = this.peek();
        if (maybeMul?.type === 'OP' && maybeMul.value === '*' && maybeMul.implicit) {
          this.consume();
        }
      }

      let callNode: AstNode;
      const next = this.peek();
      if (next?.type === 'LPAREN') {
        this.consume();
        const args: AstNode[] = [this.parseExpr(depth + 1)];
        while (this.peek()?.type === 'COMMA') {
          this.consume();
          args.push(this.parseExpr(depth + 1));
        }
        if (this.peek()?.type !== 'RPAREN') {
          throw new Error('Missing closing parenthesis after function args');
        }
        this.consume();
        callNode = { kind: 'call', name: tok.value, args };
      } else {
        // Paren-less single argument e.g. ln x, sqrt 2
        const singleArg = this.parseUnary(depth + 1);
        callNode = { kind: 'call', name: tok.value, args: [singleArg] };
      }

      if (funcExp) {
        return { kind: 'binary', op: '^', left: callNode, right: funcExp };
      }
      return callNode;
    }

    throw new Error('Unexpected token in primary');
  }
}

function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0 || n > 170) return NaN;
  let res = 1;
  for (let i = 2; i <= n; i += 1) res *= i;
  return res;
}

function combinations(n: number, k: number): number {
  if (!Number.isInteger(n) || !Number.isInteger(k) || k < 0 || n < 0 || k > n) {
    return NaN;
  }
  const kk = Math.min(k, n - k);
  let res = 1;
  for (let i = 1; i <= kk; i += 1) {
    res = (res * (n - kk + i)) / i;
  }
  return Math.round(res);
}

function evaluateAst(node: AstNode, env: Record<string, number>): number {
  switch (node.kind) {
    case 'number':
      return node.value;
    case 'const':
      return node.name === 'e' ? Math.E : Math.PI;
    case 'var':
      return Object.prototype.hasOwnProperty.call(env, node.name) ? env[node.name] : NaN;
    case 'unary': {
      const v = evaluateAst(node.arg, env);
      return node.op === '-' ? -v : v;
    }
    case 'factorial':
      return factorial(evaluateAst(node.arg, env));
    case 'binary': {
      const l = evaluateAst(node.left, env);
      const r = evaluateAst(node.right, env);
      if (!Number.isFinite(l) || !Number.isFinite(r)) return NaN;
      switch (node.op) {
        case '+':
          return l + r;
        case '-':
          return l - r;
        case '*':
          return l * r;
        case '/':
          if (Math.abs(r) < 1e-15) return NaN;
          return l / r;
        case '^': {
          if (l < 0 && !Number.isInteger(r)) return NaN;
          const p = Math.pow(l, r);
          return Number.isFinite(p) ? p : NaN;
        }
      }
    }
    case 'call': {
      const vals = node.args.map((a) => evaluateAst(a, env));
      if (vals.some((v) => !Number.isFinite(v))) return NaN;
      switch (node.name) {
        case 'ln':
          return vals[0] > 0 ? Math.log(vals[0]) : NaN;
        case 'log10':
          return vals[0] > 0 ? Math.log10(vals[0]) : NaN;
        case 'exp': {
          const v = Math.exp(vals[0]);
          return Number.isFinite(v) ? v : NaN;
        }
        case 'sqrt':
          return vals[0] >= 0 ? Math.sqrt(vals[0]) : NaN;
        case 'nthRoot': {
          if (vals.length !== 2) return NaN;
          const [x, n] = vals;
          if (n === 0) return NaN;
          if (x < 0) {
            if (Number.isInteger(n) && Math.abs(n % 2) === 1) {
              return -Math.pow(-x, 1 / n);
            }
            return NaN;
          }
          return Math.pow(x, 1 / n);
        }
        case 'sin':
          return Math.sin(vals[0]);
        case 'cos':
          return Math.cos(vals[0]);
        case 'tan': {
          const c = Math.cos(vals[0]);
          if (Math.abs(c) < 1e-12) return NaN;
          return Math.tan(vals[0]);
        }
        case 'abs':
          return Math.abs(vals[0]);
        case 'binom':
          if (vals.length !== 2) return NaN;
          return combinations(vals[0], vals[1]);
      }
    }
  }
}

export function parseLatexAst(raw: string, variables: string[] = []): AstNode {
  const expr = normalizeLatexToExpr(raw, true);
  const tokens = tokenize(expr, variables);
  return new AstParser(tokens).parse();
}

export function evaluateLatexNumber(raw: string): number | null {
  try {
    const ast = parseLatexAst(raw, []);
    const val = evaluateAst(ast, {});
    return Number.isFinite(val) ? val : null;
  } catch {
    return null;
  }
}

const SUPERSCRIPT_MAP: Record<string, string> = {
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
  '⁻': '-',
  '⁺': '+',
};

export function countSigFigs(raw: string): SigFigAnalysis {
  if (typeof raw !== 'string' || !raw.trim()) {
    return {
      sigFigs: null,
      decimals: null,
      isAmbiguousIntegerTrailingZero: false,
      normalizedNumber: null,
    };
  }

  let s = raw.trim();
  // Remove trailing \text{...} units or formatting, and normalize Unicode superscripts
  s = s
    .replace(/\\left|\\right|\\,|\\;|\\!|\\:|\\ |~/g, '')
    .replace(/\\text\{,\}/g, '.')
    .replace(/\\text\{[^}]*\}/g, '')
    .replace(/\\mathrm\{[^}]*\}/g, '')
    .replace(/\{,\}/g, '.')
    .replace(/[−–]/g, '-')
    .replace(/,/g, '.')
    .replace(/\^?([⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+)/g, (_m, sup: string) => {
      const ascii = sup
        .split('')
        .map((c) => SUPERSCRIPT_MAP[c] ?? '')
        .join('');
      return `^${ascii}`;
    })
    .replace(/\s+/g, '');

  // Handle scientific notation: mantissa * 10^{exp}, mantissa e exp, or pure 10^{exp}
  let mantissaStr = s;
  let exp = 0;
  const latexSciMatch =
    /^([+-]?(?:\d+(?:\.\d+)?|\.\d+))(?:\\times|\\cdot|\*|×|·)10\^\{?([+-]?\d+)\}?$/.exec(s);
  const eSciMatch = /^([+-]?(?:\d+(?:\.\d+)?|\.\d+))[eE]([+-]?\d+)$/.exec(s);
  const purePow10Match = /^([+-]?)10\^\{?([+-]?\d+)\}?$/.exec(s);

  let fullValue: number | null = null;
  if (latexSciMatch) {
    mantissaStr = latexSciMatch[1];
    exp = Number(latexSciMatch[2]);
    const m = Number(mantissaStr);
    if (Number.isFinite(m) && Number.isFinite(exp)) {
      fullValue = m * Math.pow(10, exp);
    }
  } else if (eSciMatch) {
    mantissaStr = eSciMatch[1];
    exp = Number(eSciMatch[2]);
    const val = Number(s);
    if (Number.isFinite(val)) fullValue = val;
  } else if (purePow10Match) {
    const signPrefix = purePow10Match[1];
    mantissaStr = `${signPrefix}1`;
    exp = Number(purePow10Match[2]);
    if (Number.isFinite(exp)) {
      const val = (signPrefix === '-' ? -1 : 1) * Math.pow(10, exp);
      if (Number.isFinite(val)) fullValue = val;
    }
  } else {
    const plainMatch = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.exec(s);
    if (!plainMatch) {
      return {
        sigFigs: null,
        decimals: null,
        isAmbiguousIntegerTrailingZero: false,
        normalizedNumber: null,
      };
    }
    const val = Number(s);
    if (Number.isFinite(val)) fullValue = val;
  }

  if (fullValue === null || !Number.isFinite(fullValue) || !Number.isFinite(exp)) {
    return {
      sigFigs: null,
      decimals: null,
      isAmbiguousIntegerTrailingZero: false,
      normalizedNumber: null,
    };
  }

  const unsigned = mantissaStr.replace(/^[+-]/, '');
  if (unsigned.includes('.')) {
    const [, fracPart = ''] = unsigned.split('.');
    const rawDecimals = fracPart.length - exp;
    const decimals = rawDecimals === 0 ? 0 : rawDecimals;
    const digitsOnly = unsigned.replace('.', '');
    const strippedLeading = digitsOnly.replace(/^0+/, '');
    const sigFigs = strippedLeading.length === 0 ? 1 : strippedLeading.length;
    return {
      sigFigs,
      decimals,
      isAmbiguousIntegerTrailingZero: false,
      normalizedNumber: fullValue,
    };
  }

  const strippedLeading = unsigned.replace(/^0+/, '');
  const rawIntDecimals = -exp;
  const intDecimals = rawIntDecimals === 0 ? 0 : rawIntDecimals;
  if (strippedLeading.length === 0) {
    return {
      sigFigs: 1,
      decimals: intDecimals,
      isAmbiguousIntegerTrailingZero: false,
      normalizedNumber: 0,
    };
  }

  return {
    sigFigs: strippedLeading.length,
    decimals: intDecimals,
    isAmbiguousIntegerTrailingZero: strippedLeading.endsWith('0'),
    normalizedNumber: fullValue,
  };
}

export function formatFrenchNumber(numStr: string): string {
  return numStr.replace('.', ',');
}

export function roundToSigFigs(value: number, sigFigs: number): RoundedSigFigResult {
  const safeCs = Math.max(1, Math.min(15, Math.floor(sigFigs)));
  if (!Number.isFinite(value) || value === 0) {
    const zeros = safeCs > 1 ? `0,${'0'.repeat(safeCs - 1)}` : '0';
    return {
      rounded: 0,
      decimalStr: zeros,
      scientificStr: `${zeros} × 10⁰`,
      scientificLatex: `${zeros.replace(',', '{,}')}`,
    };
  }

  const sign = value < 0 ? '-' : '';
  const absVal = Math.abs(value);
  const precStr = absVal.toPrecision(safeCs);
  const roundedAbs = Number(precStr);
  const rounded = value < 0 ? -roundedAbs : roundedAbs;

  // Build decimal string preserving trailing zeros from toPrecision when non-exponential
  let decimalEn: string;
  if (!precStr.includes('e') && !precStr.includes('E')) {
    decimalEn = precStr;
  } else {
    const exp = Math.floor(Math.log10(roundedAbs));
    if (exp >= -3 && exp <= 6) {
      const decimals = Math.max(0, safeCs - 1 - exp);
      decimalEn = roundedAbs.toFixed(decimals);
    } else {
      decimalEn = precStr;
    }
  }

  const exp = Math.floor(Math.log10(roundedAbs));
  const mantissaNum = roundedAbs / Math.pow(10, exp);
  const mantissaEn = mantissaNum.toFixed(Math.max(0, safeCs - 1));

  // Handle edge carry like 9.999 -> 10.00
  let finalExp = exp;
  let finalMantissaEn = mantissaEn;
  if (Number(finalMantissaEn) >= 10) {
    finalExp += 1;
    finalMantissaEn = (Number(finalMantissaEn) / 10).toFixed(Math.max(0, safeCs - 1));
  }

  const decimalStr = `${sign}${formatFrenchNumber(decimalEn)}`;
  const mantissaFr = `${sign}${formatFrenchNumber(finalMantissaEn)}`;
  const scientificStr =
    finalExp === 0 ? mantissaFr : `${mantissaFr} × 10^${finalExp}`;
  const scientificLatex =
    finalExp === 0
      ? mantissaFr.replace(',', '{,}')
      : `${mantissaFr.replace(',', '{,}')} \\times 10^{${finalExp}}`;

  return {
    rounded,
    decimalStr,
    scientificStr,
    scientificLatex,
  };
}

function normalizeSymbolicString(raw: string): string {
  return raw
    .trim()
    .replace(/\\left|\\right|\\displaystyle|\\,|\\;|\\!|\\:|\\ |~/g, '')
    .replace(/\{,\}/g, ',')
    .replace(/[−–]/g, '-')
    .replace(/\\infty/g, 'infty')
    .replace(/\s+/g, '');
}

function computeNumericTolerance(expected: number, customTolerance?: number): number {
  if (customTolerance !== undefined) return customTolerance;
  if (expected === 0) return 1e-6;
  const absExp = Math.abs(expected);
  if (absExp < 0.01) return Math.min(0.0015, absExp * 0.015);
  if (absExp >= 1000) return Math.max(0.0015, absExp * 0.01);
  return 0.0015;
}

const PRIMARY_PROBES = [0.73, 1.41, 2.17, 3.59, -0.83, 4.12, 5.29];
const FALLBACK_PROBES = [
  6.71,
  8.13,
  10.47,
  12.89,
  15.63,
  20.31,
  37.9,
  101.4,
  -1.73,
  -2.41,
  -3.59,
  -5.12,
  -15.7,
  -0.41,
  0.29,
  -0.19,
  0.53,
];

export function checkMathAnswer(
  userRaw: string,
  options: MathEvalOptions
): MathEvalResult {
  if (!userRaw || !userRaw.trim()) {
    return {
      isCorrect: false,
      status: 'invalid_syntax',
      feedback: 'Veuillez saisir une réponse avant de valider.',
    };
  }

  // 1. Symbolic mode
  if (options.mode === 'symbolic') {
    const normUserStr = normalizeSymbolicString(userRaw);
    const candidates = [
      ...(options.expectedLatex ? [options.expectedLatex] : []),
      ...(options.acceptedVariants ?? []),
    ];
    for (const cand of candidates) {
      if (normUserStr === normalizeSymbolicString(cand)) {
        return {
          isCorrect: true,
          status: 'exact',
          feedback: 'Réponse exacte !',
        };
      }
    }

    if (!options.expectedLatex) {
      return {
        isCorrect: false,
        status: 'wrong',
        feedback: 'Réponse incorrecte.',
      };
    }

    const vars = options.symbolicVariables ?? ['x'];
    let userAst: AstNode;
    let expectedAst: AstNode;
    try {
      userAst = parseLatexAst(userRaw, vars);
    } catch {
      return {
        isCorrect: false,
        status: 'invalid_syntax',
        feedback: 'Syntaxe mathématique non reconnue. Vérifiez les parenthèses et symboles.',
      };
    }
    try {
      expectedAst = parseLatexAst(options.expectedLatex, vars);
    } catch {
      return {
        isCorrect: false,
        status: 'wrong',
        feedback: 'Impossible de comparer cette expression.',
      };
    }

    const allProbes = [...PRIMARY_PROBES, ...FALLBACK_PROBES];
    let validMatches = 0;
    let mismatches = 0;

    for (let i = 0; i < allProbes.length; i += 1) {
      if (i >= PRIMARY_PROBES.length && validMatches >= 5) break;
      const env: Record<string, number> = {};
      vars.forEach((v, varIdx) => {
        env[v] = allProbes[i] + 0.37 * varIdx;
      });
      const uVal = evaluateAst(userAst, env);
      const eVal = evaluateAst(expectedAst, env);

      const uNan = !Number.isFinite(uVal);
      const eNan = !Number.isFinite(eVal);
      if (uNan && eNan) continue;
      if (uNan !== eNan) {
        mismatches += 1;
        break;
      }

      const tol = 1e-6 * Math.max(1, Math.abs(eVal));
      if (Math.abs(uVal - eVal) > tol) {
        mismatches += 1;
        break;
      }
      validMatches += 1;
    }

    if (mismatches === 0 && validMatches >= 5) {
      return {
        isCorrect: true,
        status: 'exact',
        feedback: 'Expression algébrique équivalente — bravo !',
      };
    }
    return {
      isCorrect: false,
      status: 'wrong',
      feedback: 'L’expression saisie n’est pas équivalente à la réponse attendue.',
    };
  }

  // 2. Numeric / Exact-Fraction / Scientific modes
  if (options.acceptedVariants?.length) {
    const normUserStr = normalizeSymbolicString(userRaw);
    for (const cand of options.acceptedVariants) {
      if (normUserStr === normalizeSymbolicString(cand)) {
        return {
          isCorrect: true,
          status: 'exact',
          feedback: 'Réponse exacte !',
        };
      }
    }
  }

  const userVal = evaluateLatexNumber(userRaw);
  if (userVal === null) {
    return {
      isCorrect: false,
      status: 'invalid_syntax',
      feedback: 'Syntaxe non reconnue. Utilisez des nombres, fractions (a/b) ou notations scientifiques.',
    };
  }

  let expectedVal: number | null =
    typeof options.expectedNumeric === 'number' && Number.isFinite(options.expectedNumeric)
      ? options.expectedNumeric
      : null;

  if (expectedVal === null && options.expectedLatex) {
    expectedVal = evaluateLatexNumber(options.expectedLatex);
  }

  if (expectedVal === null) {
    return {
      isCorrect: false,
      status: 'wrong',
      feedback: 'Valeur de référence indisponible.',
      userValue: userVal,
    };
  }

  if (options.mode === 'exact-fraction' && options.strictExact) {
    const strictTol = options.tolerance ?? 1e-9;
    const diff = Math.abs(userVal - expectedVal);
    if (diff <= strictTol) {
      return {
        isCorrect: true,
        status: 'exact',
        feedback: 'Valeur exacte validée !',
        userValue: userVal,
        expectedValue: expectedVal,
      };
    }
    if (diff <= 0.01) {
      return {
        isCorrect: false,
        status: 'wrong',
        feedback:
          'Valeur approchée détectée — une valeur exacte (fraction ou racine) est attendue.',
        userValue: userVal,
        expectedValue: expectedVal,
      };
    }
    return {
      isCorrect: false,
      status: 'wrong',
      feedback: 'Valeur incorrecte.',
      userValue: userVal,
      expectedValue: expectedVal,
    };
  }

  if (options.mode === 'scientific') {
    const relTol = options.tolerance ?? 0.01;
    const denom = Math.max(1e-30, Math.abs(expectedVal));
    const relErr =
      expectedVal === 0
        ? Math.abs(userVal)
        : Math.abs(userVal - expectedVal) / denom;
    const isNumOk = expectedVal === 0 ? Math.abs(userVal) <= 1e-6 : relErr <= relTol;
    const sigAnalysis = countSigFigs(userRaw);

    if (!isNumOk) {
      return {
        isCorrect: false,
        status: 'wrong',
        feedback: 'Valeur numérique incorrecte (vérifiez les puissances de 10 et unités SI).',
        userValue: userVal,
        expectedValue: expectedVal,
        userSigFigs: sigAnalysis.sigFigs,
      };
    }

    if (
      typeof options.requireSigFigs === 'number' &&
      sigAnalysis.sigFigs !== null &&
      sigAnalysis.sigFigs !== options.requireSigFigs
    ) {
      return {
        isCorrect: true,
        status: 'correct_sigfig_warning',
        feedback: `Valeur juste ! Attention toutefois aux chiffres significatifs : ${sigAnalysis.sigFigs} CS saisis (${options.requireSigFigs} CS attendus).`,
        userValue: userVal,
        expectedValue: expectedVal,
        userSigFigs: sigAnalysis.sigFigs,
      };
    }

    return {
      isCorrect: true,
      status: 'exact',
      feedback: 'Valeur scientifique validée !',
      userValue: userVal,
      expectedValue: expectedVal,
      userSigFigs: sigAnalysis.sigFigs,
    };
  }

  // Default 'numeric' (or non-strict 'exact-fraction')
  const tol = computeNumericTolerance(expectedVal, options.tolerance);
  const diff = Math.abs(userVal - expectedVal);
  if (diff <= tol) {
    const isExact = diff <= 1e-9;
    return {
      isCorrect: true,
      status: isExact ? 'exact' : 'approx',
      feedback: isExact ? 'Réponse exacte !' : 'Réponse acceptée (dans la tolérance).',
      userValue: userVal,
      expectedValue: expectedVal,
    };
  }

  return {
    isCorrect: false,
    status: 'wrong',
    feedback: 'Valeur incorrecte.',
    userValue: userVal,
    expectedValue: expectedVal,
  };
}
