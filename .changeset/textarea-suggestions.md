---
'@grundtone/vue': minor
'@grundtone/nuxt': patch
'@grundtone/mcp': patch
---

`GTTextarea` can offer suggestions while writing: with `suggestions`, `@` opens a list of, for
example, people to mention. New props `suggestions`, `trigger` and `suggestionsLabel`, event
`select` and slot `suggestion`.

Attributes that are not props, such as `maxlength` and `aria-*`, now go to the `<textarea>` and not
to the element around it. `class`, `style`, `hidden`, `inert`, `data-*` and listeners stay where
they were.
