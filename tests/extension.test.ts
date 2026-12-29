// The example extension's own behavior. Rewrite this file for your blocks; the other tests need no change.
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import {extensionConfig} from '../src/config.js';
import {ExampleExtension} from '../src/extension.js';
import type {ScratchApi} from '../src/runtime-api.js';

beforeEach(() => {
  vi.stubGlobal('Scratch', {
    BlockType: {REPORTER: 'reporter'},
    ArgumentType: {STRING: 'string'},
    Cast: {
      toString: (value: unknown) => String(value)
    },
    translate: (
      message: string | {default: string},
      placeholders: Record<string, string | number> = {}
    ) => {
      const text = typeof message === 'string' ? message : message.default;
      return Object.entries(placeholders).reduce(
        (result, [name, value]) => result.replace(`{${name}}`, String(value)),
        text
      );
    }
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('ExampleExtension', () => {
  it('returns a greeting', () => {
    const extension = new ExampleExtension(Scratch);
    expect(extension.hello({NAME: 'TurboWarp'})).toBe('Hello, TurboWarp!');
  });

  it('keeps the host it was given when a block runs later', () => {
    const host = (prefix: string): ScratchApi => ({
      ...Scratch,
      Cast: {...Scratch.Cast, toString: value => `${prefix}${String(value)}`}
    });
    const [first, second] = [new ExampleExtension(host('first:')), new ExampleExtension(host('second:'))];
    expect(second.hello({NAME: 'Ada'})).toBe('Hello, second:Ada!');
    expect(first.hello({NAME: 'Ada'})).toBe('Hello, first:Ada!');
  });

  it('uses localizable extension and block text', () => {
    const info = new ExampleExtension(Scratch).getInfo() as {name: string; blocks: Array<{text: string}>};
    expect(info.name).toBe('TurboWarp-Example-Extension');
    expect(info.blocks[0]?.text).toBe('hello [NAME]');
  });

  it('publishes documentation and a self-contained SVG block icon', () => {
    const info = new ExampleExtension(Scratch).getInfo() as {docsURI: string; blockIconURI: string};
    expect(info.docsURI).toBe(extensionConfig.docsURI);
    expect(info.blockIconURI).toMatch(/^data:image\/svg\+xml;base64,/);
  });
});


it.each([false, true])('registers the minimal extension with GUI available = %s', async available => {
  vi.resetModules();
  const register = vi.fn();
  const gui = Object.defineProperty({}, 'blockEditors', {get() { throw new Error('Template must not access editor registration.'); }});
  vi.stubGlobal('Scratch', {extensions: {unsandboxed: false, register}, ...(available ? {gui} : {})});
  await import('../src/index.js');
  expect(register).toHaveBeenCalledOnce();
  expect(register.mock.calls[0]?.[0]).toBeInstanceOf((await import('../src/extension.js')).ExampleExtension);
});
