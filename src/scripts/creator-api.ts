/** Client for https://github.com/otto616/ai-creator-api */

const RESPONSE_KEYS = {
  summarize: 'summary',
  titles: 'titles',
  hashtags: 'hashtags',
  translate: 'translated',
} as const;

export type Tool = keyof typeof RESPONSE_KEYS;
export type DemoErrorKind = 'tooShort' | 'rateLimited' | 'timeout' | 'failed';

export const MIN_LENGTH = 15;
const TIMEOUT_MS = 90_000;

export class DemoError extends Error {
  readonly kind: DemoErrorKind;

  constructor(kind: DemoErrorKind) {
    super(kind);
    this.kind = kind;
  }
}

export function isTool(value: string): value is Tool {
  return Object.hasOwn(RESPONSE_KEYS, value);
}

/** Turns the raw API value into the text that the page shows. */
export function formatResult(tool: Tool, value: unknown): string {
  if (Array.isArray(value)) {
    return tool === 'titles' ? value.map((title, i) => `${i + 1}. ${title}`).join('\n') : value.join(' ');
  }
  return typeof value === 'string' ? value.trim() : '';
}

export function wakeUp(api: string): void {
  fetch(`${api}/health`, { mode: 'no-cors' }).catch(() => {});
}

export async function callTool(api: string, tool: Tool, text: string, timeoutMs = TIMEOUT_MS): Promise<string> {
  const trimmed = text.trim();
  if (trimmed.length < MIN_LENGTH) throw new DemoError('tooShort');

  let data: Record<string, unknown>;
  try {
    const response = await fetch(`${api}/api/ai/${tool}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: trimmed }),
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (response.status === 429) throw new DemoError('rateLimited');
    if (!response.ok) throw new DemoError('failed');
    data = await response.json();
  } catch (error) {
    if (error instanceof DemoError) throw error;
    throw new DemoError(error instanceof DOMException && error.name === 'TimeoutError' ? 'timeout' : 'failed');
  }

  const result = formatResult(tool, data[RESPONSE_KEYS[tool]]);
  if (!result) throw new DemoError('failed');
  return result;
}
