# Toggle Group

Joined options where the chosen ones are filled. Also called a segmented control. It is made of radio
buttons, or of checkboxes when any number can be chosen, and needs no JavaScript.

---

## Preview

<CodePreview name="c-toggle-group" />

---

## When to use

Use for two to five short options that take effect at once, such as list or grid. Use
[Radio](/web/c-radio) for a question in a form, and [Tabs](/web/c-tabs) when each option shows a panel.

---

## Usage

```html
<fieldset class="toggle-group" role="radiogroup" aria-label="View">
  <label class="toggle-group__option">
    <input class="toggle-group__input" type="radio" name="view" value="list" checked />
    <span>List</span>
  </label>
  <label class="toggle-group__option">
    <input class="toggle-group__input" type="radio" name="view" value="files" />
    <span>Files</span>
  </label>
</fieldset>
```

With `type="checkbox"` any number can be chosen. Leave out `role="radiogroup"` then.

---

## Modifiers

| Class | Description |
| --- | --- |
| `.toggle-group--sm` / `.toggle-group--lg` | As high as a small or large button |
| `.toggle-group--block` | As wide as its container |

---

## Accessibility

- Name the group with `aria-label`
- An option with an icon alone needs its text in `.sr-only`
- The chosen option is filled, which also shows without colour
