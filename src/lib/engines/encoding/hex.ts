import type { EncodingTool } from './types';
import { byteLength, count } from './util';
import { readClientI18n } from '@lib/i18n/client';

const tpl = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));

export const hex: EncodingTool = {
  id: 'hex',
  family: 'binary-text',
  displayName: 'Hex',
  sample: 'Hello',
  placeholder: 'Type text to encode, or paste hex bytes to decode.',
  insight:
    'Hexadecimal shows each byte of the UTF-8 text as two base-16 digits. It is a readable view of raw bytes, common in debugging, color codes, and binary file inspection.',
  technical: [
    { term: 'Base', detail: 'Base-16, each byte is two hex digits (00–ff)' },
    { term: 'Text encoding', detail: 'Input is UTF-8 encoded before conversion' },
    { term: 'Decode input', detail: 'Tolerant: ignores whitespace and 0x prefixes, case-insensitive' },
    { term: 'Output', detail: 'Space-separated lowercase byte pairs' },
  ],
  encode(input: string): string {
    return Array.from(new TextEncoder().encode(input))
      .map(b => b.toString(16).padStart(2, '0'))
      .join(' ');
  },
  decode(input: string): string {
    const cleaned = input.replace(/0x/gi, '').replace(/[^0-9a-f]/gi, '');
    if (cleaned.length % 2 !== 0) throw new Error('Invalid hex: odd number of nibbles');
    const bytes = new Uint8Array(cleaned.length / 2);
    for (let i = 0; i < bytes.length; i++) {
      bytes[i] = parseInt(cleaned.slice(i * 2, i * 2 + 2), 16);
    }
    return new TextDecoder().decode(bytes);
  },

  detect(input) {
    const ei = (readClientI18n().engine ?? {}) as Record<string, any>;
    const cleaned = input.replace(/0x/gi, '').replace(/\s+/g, '');
    if (cleaned.length >= 2 && /^[0-9a-fA-F]+$/.test(cleaned) && cleaned.length % 2 === 0) {
      const grouped = /^([0-9a-fA-F]{2}[\s]+)+[0-9a-fA-F]{2}$/.test(input.trim());
      return { mode: 'decode', confidence: grouped ? 'high' : 'medium', label: ei.detHex ?? 'Hex' };
    }
    return { mode: 'encode', confidence: 'low', label: ei.detText ?? 'Text' };
  },

  validate(input, mode) {
    if (mode === 'encode' || !input) return { ok: true, severity: 'info' };
    const ei = (readClientI18n().engine ?? {}) as Record<string, any>;
    const stripped = input.replace(/0x/gi, '');
    const bad = stripped.search(/[^0-9a-fA-F\s]/);
    if (bad !== -1) {
      return {
        ok: false,
        severity: 'error',
        message: ei.errBadCharTpl
          ? tpl(ei.errBadCharTpl, { ch: stripped[bad], pos: bad + 1 })
          : `Unexpected character "${stripped[bad]}" near position ${bad + 1}: hex uses 0–9 and a–f only.`,
        position: bad,
      };
    }
    const cleaned = stripped.replace(/\s+/g, '');
    if (cleaned.length % 2 !== 0) {
      return {
        ok: false,
        severity: 'error',
        message: ei.errEvenDigits ?? 'Hex needs an even number of digits, since each byte is exactly two hex digits.',
      };
    }
    return { ok: true, severity: 'info' };
  },

  meta(input, output, mode) {
    const ei = (readClientI18n().engine ?? {}) as Record<string, any>;
    const hexStr = (mode === 'encode' ? output : input).replace(/0x/gi, '').replace(/\s+/g, '');
    const bytes = Math.floor(hexStr.length / 2);
    const byteVal = bytes === 1 && ei.byteOneTpl
      ? tpl(ei.byteOneTpl, { n: bytes })
      : bytes !== 1 && ei.byteManyTpl
        ? tpl(ei.byteManyTpl, { n: bytes })
        : count(bytes, 'byte');
    return [
      { label: ei.metaBytes ?? 'Bytes', value: byteVal },
      { label: ei.metaDigits ?? 'Hex digits', value: String(hexStr.length) },
      { label: ei.metaTextBytes ?? 'Text bytes', value: String(byteLength(mode === 'encode' ? input : output)) },
    ];
  },

  recover(text, mode) {
    if (mode === 'decode') {
      const ei = (readClientI18n().engine ?? {}) as Record<string, any>;
      if (/[,:]/.test(text) && /[0-9a-fA-F]/i.test(text)) {
        return {
          label: ei.recDelimiters ?? 'Strip comma or colon delimiters',
          text: text.replace(/[,:]/g, ' '),
        };
      }
      if (/\b0x/i.test(text)) {
        return {
          label: ei.recStrip0x ?? 'Strip 0x prefixes',
          text: text.replace(/\b0x/gi, ''),
        };
      }
    }
    return null;
  },
};
