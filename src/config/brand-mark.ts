// The bone mark: one outline of a bone, set on the diagonal of a 32×32 grid.
// Each end is two overlapping circular lobes joined by a straight shaft. The
// wordmark (src/components/layout/logo.tsx), the apple icon and the share
// images draw it from here; src/app/icon.svg and favicon.ico repeat it with
// fixed colours.
export const brandMark = {
  viewBox: "0 0 32 32",
  path: "M11.94 17.84L17.84 11.94A2.85 2.85 0 1 1 21.98 10.02A2.85 2.85 0 1 1 20.06 14.16L14.16 20.06A2.85 2.85 0 1 1 10.02 21.98A2.85 2.85 0 1 1 11.94 17.84Z",
  strokeWidth: 2.25,
} as const;
