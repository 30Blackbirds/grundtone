import { GtComponent } from './base';
import { prefersReducedMotion } from './utils';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export class Modal extends GtComponent {
  private dialog!: HTMLElement | null;
  private closeBtn!: HTMLElement | null;
  private isPersistent!: boolean;
  private previousFocus!: HTMLElement | null;
  private boundKeydown!: (e: KeyboardEvent) => void;
  private boundBackdropClick!: (e: MouseEvent) => void;
  private boundCloseClick!: () => void;
  private boundTriggerClick!: () => void;
  private triggers!: HTMLElement[];
  private scrollLocked!: boolean;
  private originalOverflow!: string;
  private originalPaddingRight!: string;

  protected init(): void {
    this.dialog = this.el.querySelector('.modal__dialog');
    // Holds focus after a click on text in it, or on a button in Safari.
    if (this.dialog && !this.dialog.hasAttribute('tabindex')) {
      this.dialog.tabIndex = -1;
    }
    this.closeBtn = this.el.querySelector('.modal__close');
    this.isPersistent = this.el.hasAttribute('data-persistent');
    this.previousFocus = null;
    this.originalOverflow = '';
    this.originalPaddingRight = '';
    this.scrollLocked = false;

    this.boundKeydown = (e: KeyboardEvent) => this.onKeydown(e);
    this.boundBackdropClick = (e: MouseEvent) => this.onBackdropClick(e);
    this.boundCloseClick = () => this.close();
    this.boundTriggerClick = () => this.open();

    // Wire up triggers that target this modal
    const id = this.el.id;
    this.triggers = id
      ? Array.from(
          document.querySelectorAll<HTMLElement>(
            `[data-modal-target="#${id}"]`,
          ),
        )
      : [];
    this.triggers.forEach(trigger =>
      trigger.addEventListener('click', this.boundTriggerClick),
    );

    if (this.closeBtn && !this.isPersistent) {
      this.closeBtn.addEventListener('click', this.boundCloseClick);
    }
  }

  open(): void {
    this.previousFocus = document.activeElement as HTMLElement;

    this.lockScroll();

    this.el.style.display = 'flex';
    this.el.setAttribute('aria-hidden', 'false');

    if (!prefersReducedMotion()) {
      this.el.classList.add('modal--entering');
      this.el.addEventListener(
        'animationend',
        () => this.el.classList.remove('modal--entering'),
        { once: true },
      );
    }

    document.addEventListener('keydown', this.boundKeydown);
    this.el.addEventListener('click', this.boundBackdropClick);

    // Focus trap — focus first focusable in dialog
    if (this.dialog) {
      const focusable = this.dialog.querySelectorAll<HTMLElement>(FOCUSABLE);
      (focusable[0] ?? this.dialog).focus();
    }

    this.el.dispatchEvent(new CustomEvent('gt:modal-open', { bubbles: true }));
  }

  close(): void {
    const event = new CustomEvent('gt:modal-close', {
      bubbles: true,
      cancelable: true,
    });
    if (!this.el.dispatchEvent(event)) return;

    document.removeEventListener('keydown', this.boundKeydown);
    this.el.removeEventListener('click', this.boundBackdropClick);

    const finish = () => {
      this.el.style.display = 'none';
      this.el.setAttribute('aria-hidden', 'true');

      this.unlockScroll();

      // Restore focus
      if (this.previousFocus) this.previousFocus.focus();
    };

    if (prefersReducedMotion()) {
      finish();
    } else {
      this.el.classList.add('modal--leaving');
      this.el.addEventListener(
        'animationend',
        () => {
          this.el.classList.remove('modal--leaving');
          finish();
        },
        { once: true },
      );
    }
  }

  private lockScroll(): void {
    if (this.scrollLocked) return;
    this.scrollLocked = true;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    this.originalOverflow = document.body.style.overflow;
    this.originalPaddingRight = document.body.style.paddingRight;
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
  }

  /** Does nothing when the page is not locked: its own styles stay. */
  private unlockScroll(): void {
    if (!this.scrollLocked) return;
    this.scrollLocked = false;
    document.body.style.overflow = this.originalOverflow;
    document.body.style.paddingRight = this.originalPaddingRight;
  }

  private onKeydown(e: KeyboardEvent): void {
    if (e.key === 'Escape' && !this.isPersistent) {
      e.preventDefault();
      this.close();
      return;
    }

    // Focus trap
    if (e.key === 'Tab' && this.dialog) {
      const { dialog } = this;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(FOCUSABLE),
      ).filter(el => el.offsetParent !== null);
      if (focusable.length === 0) {
        e.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const target = e.shiftKey ? last : first;
      const active = document.activeElement;
      const atEdge = e.shiftKey
        ? active === first || active === dialog
        : active === last;

      if (atEdge) {
        e.preventDefault();
        target.focus();
        return;
      }

      // Safari passes over buttons and links by default, so Tab can leave from
      // an element that is not at the edge. Bring focus back when it has.
      setTimeout(() => {
        const isOpen = this.el.getAttribute('aria-hidden') === 'false';
        if (isOpen && !dialog.contains(document.activeElement)) target.focus();
      });
    }
  }

  private onBackdropClick(e: MouseEvent): void {
    if (this.isPersistent) return;
    if (e.target === this.el) this.close();
  }

  destroy(): void {
    document.removeEventListener('keydown', this.boundKeydown);
    this.el.removeEventListener('click', this.boundBackdropClick);
    if (this.closeBtn) {
      this.closeBtn.removeEventListener('click', this.boundCloseClick);
    }
    this.triggers.forEach(trigger =>
      trigger.removeEventListener('click', this.boundTriggerClick),
    );
    this.unlockScroll();
    this.markDestroyed();
  }
}
