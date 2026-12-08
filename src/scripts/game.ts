// ── Reveal on scroll + active nav link ──
const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('.nav nav a')];

const io = new IntersectionObserver((entries) => {
  // Items entering together appear one after another.
  entries.filter((e) => e.isIntersecting).forEach((e, i) => {
    const el = e.target as HTMLElement;
    el.style.transitionDelay = `${i * 90}ms`;
    el.classList.add('on');
    el.addEventListener('transitionend', () => { el.style.transitionDelay = ''; }, { once: true });
    io.unobserve(el);
  });
}, { threshold: 0.08 });
document.querySelectorAll('[data-r]').forEach((el) => io.observe(el));

const sectionIo = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    navLinks.forEach((a) => a.classList.toggle('active', a.hash === `#${e.target.id}`));
  }
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main > section[id]').forEach((s) => sectionIo.observe(s));

// ── Toasts ──
const toasts = document.createElement('div');
toasts.className = 'toasts';
toasts.setAttribute('aria-live', 'polite');
document.body.append(toasts);
export function toast(icon: string, title: string, text: string) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<span class="ico" aria-hidden="true"></span><span><b></b></span>`;
  t.querySelector('.ico')!.textContent = icon;
  t.querySelector('b')!.textContent = title;
  t.querySelector('b')!.after(text);
  toasts.append(t);
  blip(784, 0.08); setTimeout(() => blip(1046, 0.12), 90);
  setTimeout(() => t.remove(), 3200);
}
// ── 8-bit SFX (off by default, Web Audio, no assets) ──
let ctx: AudioContext | undefined;
const sfxBtn = document.querySelector<HTMLButtonElement>('.hud-sfx');
const sfxOn = () => localStorage.getItem('sfx') === '1';
const renderSfx = () => {
  if (!sfxBtn) return;
  sfxBtn.setAttribute('aria-pressed', String(sfxOn()));
  sfxBtn.textContent = sfxOn() ? '♪ SFX ON' : '♪ SFX OFF';
};
export function blip(freq = 660, dur = 0.07) {
  if (!sfxOn()) return;
  ctx ??= new AudioContext();
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = 'square';
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.04, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
  o.connect(g).connect(ctx.destination);
  o.start();
  o.stop(ctx.currentTime + dur);
}
sfxBtn?.addEventListener('click', () => {
  localStorage.setItem('sfx', sfxOn() ? '0' : '1');
  renderSfx();
  blip(990, 0.12);
});
renderSfx();

const interactive = '.menu a, .menu button, .btn';
document.addEventListener('pointerover', (e) => {
  const t = (e.target as Element).closest(interactive);
  if (t && !t.contains(e.relatedTarget as Node)) blip(880, 0.04);
});
document.addEventListener('click', (e) => {
  if ((e.target as Element).closest(interactive)) blip(520, 0.08);
});

// ── Arrow-key navigation inside menus ──
document.querySelectorAll<HTMLElement>('[data-menu]').forEach((menu) => {
  menu.addEventListener('keydown', (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const items = [...menu.querySelectorAll<HTMLElement>('a, button')];
    const i = items.indexOf(document.activeElement as HTMLElement);
    e.preventDefault();
    items[(i + step + items.length) % items.length]?.focus();
    blip(880, 0.04);
  });
});
// ── Contact form: submit via fetch so the visitor stays on the page ──
document.querySelectorAll<HTMLFormElement>('form[data-ajax]').forEach((form) => {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector<HTMLButtonElement>('[type=submit]')!;
    const label = btn.innerHTML;
    btn.disabled = true;
    btn.textContent = 'Sending...';
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      toast('✓', 'Message sent', "Thanks! I'll get back to you soon.");
    } catch {
      toast('⚠', "Couldn't send", 'Try again or email me directly.');
    } finally {
      btn.disabled = false;
      btn.innerHTML = label;
    }
  });
});
