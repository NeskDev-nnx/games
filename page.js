{
  const { games, metrika, telegram, youtube } = window.NESK;
  const $ = (id) => document.getElementById(id);
  const EN = {
    title: 'Nesk games', all: 'All games', random: 'Pick a random one', play: 'Play',
    ask: 'Which one did you like most?',
    askText: 'Tell us on Telegram, new games show up there too. Videos and streams are on YouTube.',
    foot: 'The games open on Playgama and are free to play.',
    counted: 'Visits are counted with Yandex Metrica.',
  };
  const RU = { title: document.title, play: 'Играть' };
  document.querySelectorAll('[data-t]').forEach((el) => { RU[el.dataset.t] = el.textContent; });

  // Откуда пришёл игрок: ссылка вида ?from=youtube, иначе сайт, с которого перешли.
  const from = (() => {
    const tag = new URLSearchParams(location.search).get('from');
    if (tag) return tag.slice(0, 40);
    try { return new URL(document.referrer).hostname; } catch { return 'direct'; }
  })();
  // В Метрике это отчёт «Параметры визитов»: откуда пришли, что нажали. Цели настраивать не нужно.
  const track = (params) => { if (metrika) window.ym(metrika, 'params', params); };
  if (metrika) {
    window.ym = function () { (window.ym.a ??= []).push(arguments); };
    window.ym.l = Date.now();
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://mc.yandex.ru/metrika/tag.js';
    document.head.append(s);
    window.ym(metrika, 'init', { clickmap: false, trackLinks: true, accurateTrackBounce: true, webvisor: false });
    $('counted').hidden = false;
  }

  const media = (g, eager) => `<span class="media">
    <img src="media/${g.id}.webp" alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>
    <video data-src="media/${g.id}.mp4" muted loop playsinline preload="none" tabindex="-1" aria-hidden="true"></video></span>`;
  const [top, ...rest] = games;
  const link = (g, cls) => `class="${cls}" id="${g.id}" data-game="${g.id}" href="${g.url}" target="_blank" rel="noopener"`;
  $('hero').innerHTML = `<a ${link(top, 'big')}><span class="in">${media(top, true)}
    <span class="txt"><span><h1>${top.name}</h1><p data-line="${top.id}"></p></span><span class="play" data-t="play"></span></span></span></a>`;
  $('grid').innerHTML = rest.map((g) => `<a ${link(g, 'card')}><span class="in">${media(g)}
    <span class="txt"><h3>${g.name}</h3><p data-line="${g.id}"></p><span class="go"></span></span></span></a>`).join('');

  let lang;
  const setLang = (l) => {
    lang = l;
    const t = l === 'en' ? EN : RU;
    document.documentElement.lang = l;
    document.title = t.title;
    document.querySelector('.brand').lastChild.data = t.title;
    document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = t[el.dataset.t]; });
    document.querySelectorAll('[data-line]').forEach((el) => { el.textContent = games.find((g) => g.id === el.dataset.line)[l]; });
    for (const x of ['ru', 'en']) $('lang-' + x).setAttribute('aria-pressed', x === l);
  };
  let saved = null;
  try { saved = localStorage.getItem('nesk-lang'); } catch {}
  setLang(saved === 'ru' || saved === 'en' ? saved : /^(ru|uk|be|kk)/.test(navigator.language) ? 'ru' : 'en');
  for (const x of ['ru', 'en']) $('lang-' + x).onclick = () => { setLang(x); try { localStorage.setItem('nesk-lang', x); } catch {} };

  $('tg').href = telegram;
  $('yt').href = youtube;
  const roll = () => {
    const g = games[Math.floor(Math.random() * games.length)];
    $('random').href = g.url;
    $('random').dataset.game = g.id;
  };
  roll();

  track({ from, lang });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[target]');
    if (!a) return;
    track(a.dataset.game ? { play: a.dataset.game, playFrom: { [from]: a.dataset.game } } : { link: a.id });
    if (a.id === 'random') setTimeout(roll);
  });

  // Ролик играет: на ПК под мышкой, на телефоне у карточки ближе к середине экрана. Большая игра сверху играет всегда, пока видна.
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
  const show = (box, on) => {
    const v = box.querySelector('video');
    if (!on) { v.pause(); box.classList.remove('on'); return; }
    if (!v.src) { v.src = v.dataset.src; v.onplaying = () => { if (!v.paused) box.classList.add('on'); }; }
    v.play().catch(() => {});
  };
  if (!calm) {
    const watch = (els, margin) => {
      const seen = new IntersectionObserver((list) => list.forEach((x) => show(x.target, x.isIntersecting)), { rootMargin: margin });
      els.forEach((el) => seen.observe(el));
    };
    const cards = [...document.querySelectorAll('.card')];
    watch([document.querySelector('.big .media')], '0px');
    if (matchMedia('(hover: hover)').matches) {
      cards.forEach((c) => {
        const box = c.querySelector('.media');
        c.onmouseenter = c.onfocus = () => show(box, true);
        c.onmouseleave = c.onblur = () => show(box, false);
      });
    } else watch(cards.map((c) => c.querySelector('.media')), '-42% 0px -42% 0px');
  }

  // Ссылка прямо на игру: страница#duck
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ block: 'center' });
}
