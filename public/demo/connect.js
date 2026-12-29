// Stands in for the Go side of the desktop app, so that its screen runs in a web page.
//
// The address says what to show: #<example>,<view>,<language>. For the pictures of the site
// it can also say "bare" (nothing but the picture) and a place to stop at, such as at=0.5.
(() => {
  const root = document.documentElement;
  const asked = location.hash.slice(1).split(',');
  const pick = (known) => known.find((x) => asked.includes(x)) ?? known[0];
  const at = asked.find((x) => x.startsWith('at='))?.slice(3);
  root.classList.add('starting');
  root.classList.toggle('bare', asked.includes('bare'));

  // The app keeps its settings here. The ones of a visitor to the site are not worth keeping,
  // and each demo has to start the way its address says.
  const settings = new Map([
    ['goviz.lang', pick(['en', 'ko'])],
    ['goviz.theme', 'dark'],
    ['goviz.picture', pick(['sequence', 'metro', 'critical', 'ring'])],
    ['goviz.onboarded', 'true'],
  ]);
  Object.defineProperty(window, 'localStorage', {
    value: {
      getItem: (key) => settings.get(key) ?? null,
      setItem: (key, value) => settings.set(key, String(value)),
    },
  });

  let first = pick(['leak', 'pool', 'pipeline', 'sieve', 'mutex', 'cancel']);
  window.go = {
    main: {
      App: {
        async LoadExample(name) {
          // The first call comes from the click below, on whichever example is on top.
          const response = await fetch(`ex/${first || name}.json`);
          first = '';
          if (!response.ok) throw 'Could not load that example.';
          return response.json();
        },
        OpenTraceDialog: async () => null,
        PickSourceFolder: async () => null,
      },
    },
  };
  window.runtime = {
    ClipboardSetText: (text) =>
      navigator.clipboard.writeText(text).then(
        () => true,
        () => false,
      ),
  };

  // On a small screen only the picture, its sentence and the buttons stay.
  const small = matchMedia('(max-width: 719px)');
  const fit = () => root.classList.toggle('small', small.matches);
  small.addEventListener('change', fit);
  fit();

  // The pictures of the app take the wheel. On the site it has to scroll the page, until the
  // visitor clicks into the demo.
  let inUse = false;
  addEventListener('pointerdown', () => (inUse = true), true);
  root.addEventListener('pointerleave', () => (inUse = false));
  addEventListener('wheel', (e) => inUse || e.stopImmediatePropagation(), { capture: true, passive: true });

  addEventListener('load', () => {
    document.querySelector('.examples button')?.click();
    const started = Date.now();
    const wait = setInterval(() => {
      const slider = document.querySelector('.track input');
      if (!slider && Date.now() - started < 5000) return;
      clearInterval(wait);
      root.classList.remove('starting');
      if (!slider) return;
      if (at !== undefined) {
        slider.value = String(Number(slider.min || 0) + (Number(slider.max || 1) - Number(slider.min || 0)) * Number(at));
        slider.dispatchEvent(new Event('input', { bubbles: true }));
      } else if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setTimeout(() => document.querySelector('.play')?.click(), 600);
      }
    }, 50);
  });
})();
