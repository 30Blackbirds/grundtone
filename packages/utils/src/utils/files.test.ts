import { describe, expect, it } from 'vitest';
import { fileMatchesAccept, formatAccept } from './files';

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

describe('formatAccept', () => {
  it.each([
    ['image/png,image/jpeg,image/webp', 'PNG, JPEG, WebP'],
    ['.pdf', 'PDF'],
    [' .PDF , image/PNG ,', 'PDF, PNG'],
    ['.jpg,.jpeg,image/jpeg', 'JPEG'],
    ['image/svg+xml,video/quicktime,audio/mpeg', 'SVG, MOV, MP3'],
    ['.docx,application/msword,application/x-tar', 'DOCX, DOC, TAR'],
    [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'XLSX',
    ],
    ['image/*,.pdf', 'Images, PDF'],
    ['video/*,audio/*,text/*', 'Video, Audio, Text'],
    ['*/*', 'All files'],
    ['font/*', 'FONT'],
    ['', ''],
    [undefined, ''],
  ])('writes %s as "%s"', (accept, text) => {
    expect(formatAccept(accept)).toBe(text);
  });

  it('names the wildcards in English', () => {
    expect(formatAccept('image/*,video/*,audio/*,text/*,*/*')).toBe(
      'Images, Video, Audio, Text, All files',
    );
  });

  it('takes other words for the wildcards', () => {
    expect(formatAccept('image/*,video/*', { image: 'Billeder' })).toBe(
      'Billeder, Video',
    );
  });
});
