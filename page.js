{
  const { games, groups, main, counter, telegram, youtube } = window.NESK;
  const $ = (id) => document.getElementById(id);
  const game = (id) => games.find((g) => g.id === id);
  const EN = {
    title: 'Nesk Games: browser games', studio: 'Studio', play: 'Play', recent: 'Played recently', dice: 'Surprise me',
    team: 'Who makes these games',
    nesk: 'Comes up with the games, plays every version and decides what goes out. Also makes videos and streams.',
    claude: 'The AI teammate. Writes the code, puts together the art and sound, fixes whatever broke.',
    talk: 'Tell us which game you liked most. New games show up on Telegram, videos and streams are on YouTube.',
    foot: 'The games open on Playgama and are free to play.',
    counted: 'Visits are counted with GoatCounter, without cookies.',
  };
  const RU = { title: document.title };
  document.querySelectorAll('[data-t]').forEach((el) => { RU[el.dataset.t] = el.textContent; });

  // Память браузера: язык и недавние игры. В закрытом режиме её может не быть.
  const load = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };

  // Откуда пришёл игрок: ссылка вида ?from=youtube. Без метки GoatCounter сам видит сайт, с которого перешли.
  const from = new URLSearchParams(location.search).get('from')?.slice(0, 40);
  // Нажатие в GoatCounter видно отдельной строкой, например play-duck, а в ней источник.
  const track = (name) => window.goatcounter?.count?.({ path: name, title: name, event: true, referrer: from || document.referrer });
  if (counter) {
    window.goatcounter = { endpoint: `https://${counter}.goatcounter.com/count`, referrer: from, no_events: true };
    const s = document.createElement('script');
    s.async = true;
    s.src = 'count.js';
    document.head.append(s);
    $('counted').hidden = false;
  }

  // На телефоне обложки квадратные, а первая из трёх в разделе широкая.
  const card = (g, wide) => `<a class="card${wide ? ' wide' : ''}" id="${g.id}" data-game="${g.id}" href="${g.url}" target="_blank" rel="noopener">
    <span class="pic"><picture>${wide ? '' : `<source media="(max-width: 640px)" srcset="media/${g.id}-s.webp">`}<img src="media/${g.id}.webp" alt="" loading="lazy" width="960" height="540"></picture>
    <video data-src="media/${g.id}.mp4" muted loop playsinline preload="none" tabindex="-1" aria-hidden="true"></video></span>
    <div class="txt"><h3 data-name="${g.id}"></h3><p data-line="${g.id}"></p><svg class="go" aria-hidden="true"><use href="#i-play"/></svg></div></a>`;
  const icon = (id) => `<svg aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const paint = (c) => `style="--bg:${c.bg};--ink:${c.ink};--tint:${c.tint}"`;
  $('groups').innerHTML = groups.map((c) => {
    const own = games.filter((g) => g.group === c.id);
    const size = { 3: ' three', 4: ' four' }[own.length] || '';
    return `<section class="group" id="${c.id}" ${paint(c)}>${icon(c.id)}<h2 data-group="${c.id}"></h2><p data-about="${c.id}"></p>
      <div class="cards${size}" style="--n:${own.length > 4 ? 3 : own.length}">${own.map((g, i) => card(g, own.length === 3 && !i)).join('')}</div></section>`;
  }).join('');
  $('chips').innerHTML = groups.map((c) => `<a class="chip" href="#${c.id}" data-chip="${c.id}" ${paint(c)}>${icon(c.id)}<span data-group="${c.id}"></span></a>`).join('');
  $('picks').innerHTML = main.map((id) => `<button type="button" data-pick="${id}"><img src="media/${id}-s.webp" width="480" height="480" alt=""></button>`).join('');

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
  const big = matchMedia('(min-width: 861px)').matches;
  let lang;
  let now;
  const clip = $('clip');
  let seen = true;
  const roll = () => { if (!calm && seen) clip.play().catch(() => {}); else clip.pause(); };
  clip.onplaying = () => clip.classList.add('on');
  const label = () => { $('now-name').textContent = game(now).name[lang]; $('now-line').textContent = game(now)[lang]; };
  const pick = (id) => {
    now = id;
    $('still').src = `media/${id}-stage.webp`;
    clip.classList.remove('on');
    if (!calm) clip.src = `media/${id}${big ? '-wide' : ''}.mp4`;
    for (const a of [$('screen'), $('now-play')]) { a.href = game(id).url; a.dataset.game = id; }
    document.querySelectorAll('[data-pick]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.pick === id));
    label();
    roll();
  };

  let recent = (load('nesk-recent') || '').split(',').filter(game);
  const showRecent = () => {
    $('recent').hidden = !recent.length;
    $('recent-list').innerHTML = recent.map((id) => `<a data-game="${id}" href="${game(id).url}" target="_blank" rel="noopener"><img src="media/${id}-s.webp" alt="">${game(id).name[lang]}</a>`).join('');
  };

  const setLang = (l) => {
    lang = l;
    const t = l === 'en' ? EN : RU;
    document.documentElement.lang = l;
    document.title = t.title;
    const fill = (key, text) => document.querySelectorAll(`[data-${key}]`).forEach((el) => { el.textContent = text(el.dataset[key]); });
    fill('t', (k) => t[k]);
    fill('name', (id) => game(id).name[l]);
    fill('line', (id) => game(id)[l]);
    fill('group', (id) => groups.find((c) => c.id === id)[l][0]);
    fill('about', (id) => groups.find((c) => c.id === id)[l][1]);
    $('random').setAttribute('aria-label', t.dice);
    document.querySelectorAll('[data-pick]').forEach((b) => b.setAttribute('aria-label', game(b.dataset.pick).name[l]));
    for (const x of ['ru', 'en']) $('lang-' + x).setAttribute('aria-pressed', x === l);
    if (now) label();
    showRecent();
  };
  const saved = load('nesk-lang');
  setLang(saved === 'ru' || saved === 'en' ? saved : /^(ru|uk|be|kk)/.test(navigator.language) ? 'ru' : 'en');
  for (const x of ['ru', 'en']) $('lang-' + x).onclick = () => { setLang(x); save('nesk-lang', x); };
  pick(main[0]);
  $('picks').onclick = (e) => { const b = e.target.closest('[data-pick]'); if (b) pick(b.dataset.pick); };

  const out = { tg: telegram, yt: youtube };
  document.querySelectorAll('[data-out]').forEach((a) => { a.href = out[a.dataset.out]; });
  const dice = () => {
    const g = games[Math.floor(Math.random() * games.length)];
    $('random').href = g.url;
    $('random').dataset.game = g.id;
  };
  dice();

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[target]');
    if (!a) return;
    const id = a.dataset.game;
    track(id ? `play-${id}` : `link-${a.dataset.out}`);
    // Меняем ссылки после перехода, иначе откроется уже другая игра.
    setTimeout(() => {
      if (a.id === 'random') dice();
      if (!id) return;
      recent = [id, ...recent.filter((x) => x !== id)].slice(0, 4);
      save('nesk-recent', recent.join());
      showRecent();
    });
  });

  new IntersectionObserver(([x]) => {
    seen = x.isIntersecting;
    roll();
    if (seen) $('chips').scrollTo({ left: 0 });
  }).observe($('screen'));

  // Ролики в карточках только под мышкой: на телефоне они зря тратили бы трафик.
  if (!calm && matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.card').forEach((c) => {
      const box = c.querySelector('.pic');
      const v = box.querySelector('video');
      v.onplaying = () => box.classList.toggle('on', !v.paused);
      c.onmouseenter = c.onfocus = () => { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); };
      c.onmouseleave = c.onblur = () => { v.pause(); box.classList.remove('on'); };
    });
  }

  // Подсвечиваем раздел, который сейчас на экране, и держим его кнопку на виду.
  const chips = $('chips');
  const spy = new IntersectionObserver((list) => list.forEach((x) => {
    const chip = chips.querySelector(`[data-chip="${x.target.id}"]`);
    if (!x.isIntersecting) { chip.removeAttribute('aria-current'); return; }
    chip.setAttribute('aria-current', 'true');
    chips.scrollTo({ left: chip.offsetLeft - (chips.clientWidth - chip.offsetWidth) / 2 });
  }), { rootMargin: '-40% 0px -59% 0px' });
  document.querySelectorAll('.group').forEach((s) => spy.observe(s));

  // Ссылка прямо на игру или раздел: страница#duck, страница#cooking
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ block: game(location.hash.slice(1)) ? 'center' : 'start' });
}
