// Zero-dependency 60/120Hz smooth inertia scroll engine.
// Handles smooth programmatic section/top scrolling and damped mouse-wheel easing
// while preserving native trackpad momentum, pinch-zoom, and nested scroll containers.

export class SmoothInertiaScroller {
  private currentY = 0;
  private targetY = 0;
  private rafId: number | null = null;
  private isAnimatingProgrammatic = false;
  private destroyed = false;

  constructor() {
    if (typeof window === 'undefined') return;
    this.currentY = window.scrollY;
    this.targetY = window.scrollY;

    window.addEventListener('wheel', this.onWheel, { passive: false });
    window.addEventListener('scroll', this.onNativeScroll, { passive: true });
    window.addEventListener('keydown', this.onUserInterrupt, { passive: true });
    window.addEventListener('touchstart', this.onUserInterrupt, { passive: true });
  }

  private getMaxScroll(): number {
    return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }

  private hasScrollableAncestor(target: EventTarget | null, deltaY: number): boolean {
    let el = target as HTMLElement | null;
    while (el && el !== document.body && el !== document.documentElement) {
      const style = window.getComputedStyle(el);
      const overflowY = style.overflowY;
      if ((overflowY === 'auto' || overflowY === 'scroll') && el.scrollHeight > el.clientHeight) {
        const atTop = el.scrollTop <= 0 && deltaY < 0;
        const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1 && deltaY > 0;
        if (!atTop && !atBottom) return true;
      }
      el = el.parentElement;
    }
    return false;
  }

  private onUserInterrupt = () => {
    this.isAnimatingProgrammatic = false;
  };

  private onNativeScroll = () => {
    if (this.rafId === null) {
      this.currentY = window.scrollY;
      this.targetY = window.scrollY;
    }
  };

  private onWheel = (e: WheelEvent) => {
    if (this.destroyed || e.ctrlKey || e.metaKey) return;
    if (this.hasScrollableAncestor(e.target, e.deltaY)) return;

    // Preserve native precision trackpads; smooth stepped mouse wheels
    const isSteppedWheel = e.deltaMode !== 0 || Math.abs(e.deltaY) >= 48;
    if (!isSteppedWheel) return;

    e.preventDefault();
    this.isAnimatingProgrammatic = false;

    const unitMultiplier = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1;
    const delta = e.deltaY * unitMultiplier;

    if (this.rafId === null) {
      this.currentY = window.scrollY;
      this.targetY = window.scrollY;
    }

    this.targetY = Math.max(0, Math.min(this.getMaxScroll(), this.targetY + delta));
    this.startLoop();
  };

  private startLoop() {
    if (this.rafId !== null || this.destroyed) return;

    const step = () => {
      if (this.destroyed) return;
      const diff = this.targetY - this.currentY;

      if (Math.abs(diff) < 0.6) {
        window.scrollTo(0, this.targetY);
        this.currentY = this.targetY;
        this.rafId = null;
        this.isAnimatingProgrammatic = false;
        return;
      }

      const factor = this.isAnimatingProgrammatic ? 0.14 : 0.16;
      this.currentY += diff * factor;
      window.scrollTo(0, this.currentY);
      this.rafId = window.requestAnimationFrame(step);
    };

    this.rafId = window.requestAnimationFrame(step);
  }

  public scrollTo(target: number | HTMLElement, offset = 0) {
    if (typeof window === 'undefined' || this.destroyed) return;

    const rawY =
      typeof target === 'number'
        ? target
        : target.getBoundingClientRect().top + window.scrollY + offset;

    this.currentY = window.scrollY;
    this.targetY = Math.max(0, Math.min(this.getMaxScroll(), rawY));
    this.isAnimatingProgrammatic = true;
    this.startLoop();
  }

  public destroy() {
    this.destroyed = true;
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('wheel', this.onWheel);
      window.removeEventListener('scroll', this.onNativeScroll);
      window.removeEventListener('keydown', this.onUserInterrupt);
      window.removeEventListener('touchstart', this.onUserInterrupt);
    }
  }
}
