import type { IconDefinition } from '@grundtone/core';

// The list's own glyphs, drawn by GTIcon like the set it ships with. Copied
// from @grundtone/icons (`grip-vertical`, `chevron-up`, `chevron-down`) rather
// than imported: the registry is one object, so importing it would put every
// icon in the vue bundle. glyphs.test.ts keeps the copies equal to the set.
export const sortableGlyphs = {
  grip: {
    body: '<circle cx="9" cy="12" r="1"/> <circle cx="9" cy="5" r="1"/> <circle cx="9" cy="19" r="1"/> <circle cx="15" cy="12" r="1"/> <circle cx="15" cy="5" r="1"/> <circle cx="15" cy="19" r="1"/>',
    viewBox: '0 0 24 24',
  },
  up: { body: '<path d="M18 15l-6-6-6 6"/>', viewBox: '0 0 24 24' },
  down: { body: '<polyline points="6 9 12 15 18 9"/>', viewBox: '0 0 24 24' },
} satisfies Record<string, IconDefinition>;
