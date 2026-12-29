import { readFileSync } from 'node:fs';
import { chromium, webkit, firefox } from 'playwright';
const css = { before: readFileSync('/private/tmp/claude-501/s/290512206294/scratchpad/rel.5yIQ/x-grundtone-design-system-3.35.0.tgz/package/dist/index.css', 'utf8'), after: readFileSync('../design-system/dist/index.css', 'utf8') };
const line = '<p>The buttons must stay in view while this text scrolls.</p>';
const dlg = (kind: string, n: number) => {
  const body = '<div class="modal__body">' + line.repeat(n) + '</div>', foot = '<div class="modal__footer"><button class="btn">Cancel</button><button class="btn btn--primary">Save</button></div>';
  const inner = kind === 'form' ? '<form>' + body + foot + '</form>' : kind === 'loose' ? '<div style="padding:16px">' + line.repeat(n) + '</div>' + foot : body + foot;
  return '<div class="modal"><div class="modal__dialog ' + (kind === 'window' ? 'modal__dialog--window' : kind === 'full' ? 'modal__dialog--full' : '') + '" role="dialog" aria-modal="true" aria-labelledby="t"><div class="modal__header"><h2 class="modal__title" id="t">Title</h2><button class="modal__close" aria-label="Close">&times;</button></div>' + inner + '</div></div>';
};
for (const [name, engine] of Object.entries({ chromium, webkit, firefox })) {
  const b = await engine.launch();
  for (const when of ['before', 'after'] as const) {
    const p = await b.newPage({ viewport: { width: 390, height: 560 } });
    const out: string[] = [];
    for (const [kind, n] of [['plain', 1], ['plain', 14], ['window', 14], ['full', 1], ['form', 14], ['loose', 14]] as const) {
      await p.setContent('<!doctype html><html lang="en"><meta charset="utf-8"><title>t</title><style>' + css[when] + '</style>' + dlg(kind, n) + '</html>');
      out.push(kind + n + ' ' + await p.evaluate(`(() => { const d = document.querySelector('.modal__dialog'), r = d.getBoundingClientRect(), f = document.querySelector('.modal__footer').getBoundingClientRect(); const seen = f.bottom <= r.bottom + 1; d.scrollTop = 1e5; const g = document.querySelector('.modal__footer').getBoundingClientRect(); return 'h' + Math.round(r.height) + ' buttons:' + (seen ? 'in view' : g.bottom <= r.bottom + 1 ? 'after scroll' : 'LOST'); })()`));
      if (name === 'chromium' && kind === 'plain' && n === 14) for (const t of ['light', 'dark']) {
        await p.evaluate("document.querySelector('.modal__dialog').scrollTop=0;document.documentElement.setAttribute('data-theme','" + t + "')"); await p.waitForTimeout(300);
        await p.screenshot({ path: '/private/tmp/claude-501/s/290512206294/scratchpad/parity/' + when + '-' + t + '.png' });
      }
    }
    console.log(name, when, out.join(' | ')); await p.close();
  }
  if (name === 'chromium') {
    const p = await b.newPage({ viewport: { width: 1660, height: 620 } });
    const img = (n: string) => '<figure style="display:inline-block;margin:8px"><img width="390" src="data:image/png;base64,' + readFileSync('/private/tmp/claude-501/s/290512206294/scratchpad/parity/' + n + '.png').toString('base64') + '"><figcaption>' + n.replace('-', ', ') + '</figcaption></figure>';
    await p.setContent('<body style="font:16px sans-serif">' + ['before-light', 'after-light', 'before-dark', 'after-dark'].map(img).join('')); await p.screenshot({ path: '/private/tmp/claude-501/s/290512206294/scratchpad/parity/all.png' }); await p.close();
  }
  await b.close();
}
