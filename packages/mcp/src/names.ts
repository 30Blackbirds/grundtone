/** `MenuBar` → `menu-bar`, the form used in docs pages, CSS and templates. */
export const kebab = (name: string) =>
  name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
