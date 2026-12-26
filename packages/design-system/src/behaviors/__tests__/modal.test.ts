import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Modal } from '../modal';

const { style } = document.body;

beforeEach(() => {
  // No animations in jsdom: close at once.
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  document.body.innerHTML = `
    <button data-modal-target="#m">Open</button>
    <div id="m" class="modal" aria-hidden="true">
      <div class="modal__dialog"><button class="modal__close">Close</button></div>
    </div>
  `;
});
afterEach(() => {
  vi.unstubAllGlobals();
  style.removeProperty('overflow');
});

const create = () => new Modal(document.getElementById('m')!);
const isOpen = () =>
  document.getElementById('m')!.getAttribute('aria-hidden') === 'false';

describe('Modal', () => {
  it('locks the page while open and puts its overflow back', () => {
    style.overflow = 'scroll';
    const modal = create();
    modal.open();
    expect(style.overflow).toBe('hidden');
    modal.close();
    expect(style.overflow).toBe('scroll');
  });

  it('leaves the page alone when destroyed without having been open', () => {
    style.overflow = 'scroll';
    create().destroy();
    expect(style.overflow).toBe('scroll');
  });

  it('unlocks the page when destroyed while open', () => {
    const modal = create();
    modal.open();
    modal.destroy();
    expect(style.overflow).toBe('');
  });

  it('unlocks the page after it was opened twice', () => {
    const modal = create();
    modal.open();
    modal.open();
    modal.close();
    expect(style.overflow).toBe('');
  });

  it('no longer answers its triggers when destroyed', () => {
    const trigger = document.querySelector<HTMLElement>('[data-modal-target]')!;
    const modal = create();
    trigger.click();
    expect(isOpen()).toBe(true);
    modal.close();
    modal.destroy();
    trigger.click();
    expect(isOpen()).toBe(false);
  });
});
