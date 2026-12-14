import { grundtoneTokens } from './tokens';
import { formatSummary, syncTokens } from './sync';

figma.showUI(__html__, { width: 320, height: 220 });

figma.ui.onmessage = async (msg: { type: string }) => {
  if (msg.type !== 'sync') return;
  try {
    const summary = await syncTokens(figma, grundtoneTokens);
    const text = formatSummary(summary);
    figma.notify('Grundtone tokens synced');
    figma.ui.postMessage({ type: 'done', summary: text });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    figma.ui.postMessage({ type: 'error', message });
  }
};
