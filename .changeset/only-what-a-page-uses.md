---
'@grundtone/vue': patch
'@grundtone/nuxt': patch
---

A page gets only the components it uses

The package was one file, and a bundler took all of it: a page with one button also got the rich
text editor. It now has one file for each component. In a small Nuxt app the script went from 173 KB
to 65 KB, gzipped. There is nothing to change in your app: the imports, the styles and the file for
`require()` are the same.
