---
'@grundtone/vue': minor
'@grundtone/react-native': minor
'@grundtone/mcp': patch
---

`GTAddressInput` says so when the address service does not answer, instead of "No addresses found".
Change the text with `searchErrorText`. The list no longer shows "No addresses found" for a moment
while a newer search is running.
