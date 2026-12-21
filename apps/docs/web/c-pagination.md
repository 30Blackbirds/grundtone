# Pagination

"1–25 af 240" with previous / next buttons and an optional page-number list. The Vue component is
[`GTPagination`](/vue/pagination).

---

## Classes

| Class | Purpose |
| --- | --- |
| `.pagination` | `<nav>` — flex row, wraps on narrow screens |
| `.pagination__range` | Range text |
| `.pagination__list` | `<ul>` of buttons |
| `.pagination__button` | Previous, next and page buttons |
| `.pagination__page--current` | The current page |
| `.pagination__ellipsis` | Skipped pages |

---

## Usage

```html
<nav class="pagination" aria-label="Sidenavigation">
  <p class="pagination__range">26–50 af 240</p>
  <ul class="pagination__list">
    <li><button type="button" class="pagination__button">Forrige</button></li>
    <li><button type="button" class="pagination__button" aria-label="Side 1">1</button></li>
    <li>
      <button type="button" class="pagination__button pagination__page--current"
        aria-current="page" aria-label="Side 2">2</button>
    </li>
    <li><span class="pagination__ellipsis" aria-hidden="true">…</span></li>
    <li><button type="button" class="pagination__button">Næste</button></li>
  </ul>
</nav>
```

## Accessibility

- Use a `<nav>` with an `aria-label`.
- Mark the current page with `aria-current="page"` and disable previous / next at the ends.
