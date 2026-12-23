---
'@grundtone/design-system': patch
'@grundtone/vue': patch
---

Date input: the day, month and year fields are as wide as their digits again. The input class
`width: 100%` overrode them, so the fields ran together and could cover the next grid column. They
now wrap to a new line when the column is too narrow.
