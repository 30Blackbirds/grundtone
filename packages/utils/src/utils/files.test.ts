import { describe, expect, it } from 'vitest';
import { fileMatchesAccept } from './files';

const file = (name: string, type: string) => ({ name, type });

describe('fileMatchesAccept', () => {
  it('matches everything without accept', () => {
    expect(fileMatchesAccept(file('a.exe', ''), undefined)).toBe(true);
    expect(fileMatchesAccept(file('a.exe', ''), ' , ')).toBe(true);
  });

  it('matches extensions case-insensitively', () => {
    expect(fileMatchesAccept(file('Report.PDF', ''), '.pdf')).toBe(true);
    expect(fileMatchesAccept(file('report.pdf.txt', ''), '.pdf')).toBe(false);
  });

  it('matches exact MIME types and wildcards', () => {
    expect(fileMatchesAccept(file('a', 'image/png'), 'image/png')).toBe(true);
    expect(fileMatchesAccept(file('a', 'image/jpeg'), 'image/png')).toBe(false);
    expect(fileMatchesAccept(file('a', 'IMAGE/JPEG'), 'image/*')).toBe(true);
    expect(fileMatchesAccept(file('a', 'video/mp4'), 'image/*')).toBe(false);
  });

  it('accepts when any token in the list matches', () => {
    const accept = 'image/*, .pdf';
    expect(fileMatchesAccept(file('x.pdf', 'application/pdf'), accept)).toBe(
      true,
    );
    expect(fileMatchesAccept(file('x.txt', 'text/plain'), accept)).toBe(false);
  });
});
