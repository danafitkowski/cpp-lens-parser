import { describe, it, expect } from 'vitest';
import { parseXer, writeXer } from '../../src/index.js';

const BODY = [
  'ERMHDR\t24.12\t2026-01-01\tProject\tu\tUser\tdb\tProject Management\tCAD',
  '%T\tPROJECT',
  '%F\tproj_id\tproj_short_name',
  '%R\t1\tDEMO',
  '%E',
];
const CRLF = BODY.join('\r\n') + '\r\n';
const CRLF_NO_FINAL = BODY.join('\r\n');

describe('writeXer eol and finalNewline options', () => {
  it('keeps CRLF', () => {
    expect(writeXer(parseXer(CRLF), { eol: '\r\n' })).toBe(CRLF);
  });

  it('default unchanged', () => {
    const out = writeXer(parseXer(CRLF));
    expect(out).not.toContain('\r');
    expect(out.endsWith('%E\n')).toBe(true);
  });

  it('no final newline', () => {
    expect(writeXer(parseXer(CRLF_NO_FINAL), { eol: '\r\n', finalNewline: false })).toBe(CRLF_NO_FINAL);
  });
});
