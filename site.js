(() => {
  'use strict';
  const cfg = window.PURPLEPILOT_CONFIG;
  if (!cfg || !Array.isArray(cfg.games)) return;   // the plain page stays usable without the settings file
  const $ = id => document.getElementById(id);
  // Text from the settings is only ever set as text, never as HTML.
  const make = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = String(text);
    return node;
  };
  const isUrl = url => { try { return new URL(url).protocol === 'https:'; } catch { return false; } };
  const isAsset = path => typeof path === 'string' && /^assets\/[\w/-]+\.[a-z0-9]+$/.test(path);
  const day = text => /^\d{4}-\d\d-\d\d$/.test(text || '') ? new Date(text + 'T00:00:00') : null;
  const now = new Date();
  const games = new Map(cfg.games.map(game => [game.id, game]));
  const outLink = (cls, text, url) => {
    const link = make('a', cls, text);
    link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    return link;
  };

  // ------------------------------------------------------------ games
  const inSeason = game => {
    const from = day(game.season?.from), until = day(game.season?.until);
    return Boolean(from && until && now >= from && now < new Date(until.getTime() + 864e5));
  };
  const gameRow = (game, first) => {
    const row = make('article', 'game');
    row.id = 'game-' + game.id;
    const canPlay = game.status === 'playable' && isUrl(game.url);
    if (isAsset(game.thumbnail)) {
      const picture = make('img', 'sticker');
      picture.src = isAsset(game.thumbnailSmall) ? game.thumbnailSmall : game.thumbnail;
      if (isAsset(game.thumbnailSmall)) {
        picture.srcset = `${game.thumbnailSmall} 780w, ${game.thumbnail} 1280w`;
        picture.sizes = '(min-width: 900px) 650px, 100vw';
      }
      picture.width = 1280; picture.height = 720;
      picture.alt = game.alt || '';
      if (!first) picture.loading = 'lazy';
      const frame = canPlay ? outLink('game-picture', null, game.url) : make('div', 'game-picture');
      if (canPlay) frame.setAttribute('aria-label', `Play ${game.name} on Roblox`);
      frame.append(picture); row.append(frame);
    }
    const text = make('div', 'game-text');
    text.append(make('h3', '', game.name), make('p', '', game.description));
    const newsDay = day(game.news?.date);
    if (newsDay && game.news.text && now - newsDay < 45 * 864e5) {
      const news = make('p', 'game-news');
      news.append(make('strong', '', 'New'), ' ' + game.news.text);
      text.append(news);
    }
    const buttons = make('div', 'game-buttons');
    if (canPlay) {
      const play = outLink('play', 'Play', game.url);
      play.setAttribute('aria-label', `Play ${game.name} on Roblox`);
      const share = make('button', 'share', 'Share');
      share.type = 'button'; share.dataset.share = game.id;
      buttons.append(play, share);
    } else {
      buttons.append(make('p', '', 'Coming soon'));
    }
    text.append(buttons); row.append(text);
    return row;
  };
  const season = cfg.games.find(inSeason);
  if (season) {
    const block = make('section', 'season'), shell = make('div', 'shell');
    block.setAttribute('aria-label', season.season.title || season.name);
    shell.append(make('h2', '', season.season.title || season.name), gameRow(season, true));
    block.append(shell); $('season').replaceChildren(block);
  }
  const list = $('game-list');
  const regular = cfg.games.filter(game => game !== season && !game.friend);
  regular.sort((a, b) => Boolean(a.season) - Boolean(b.season));   // a holiday game goes last when its holiday is over
  list.replaceChildren(...regular.map((game, i) => gameRow(game, i === 0)));
  for (const game of cfg.games.filter(item => item.friend && isUrl(item.url))) {
    const line = make('p', 'friend');
    line.id = 'game-' + game.id;
    line.append('Also worth a try: ', outLink('text-link', game.name, game.url), '. ' + game.description);
    list.append(line);
  }

  // ------------------------------------------------------------ the word box
  const toy = cfg.toy, form = $('toy');
  if (toy && form && Array.isArray(toy.pictures)) {
    const input = $('toy-word'), picture = $('toy-picture'), answer = $('toy-answer'), play = $('toy-play');
    const small = window.matchMedia('(max-width: 899px)').matches;
    const file = (id, size) => `assets/games/${id}-${size}.webp`;
    const target = games.get(toy.gameId);
    if (target && isUrl(target.url)) play.href = target.url;
    const show = word => {
      const clean = word.toLowerCase().replace(/[^a-z ]/g, '').trim();
      if (!clean) { answer.textContent = toy.empty; input.focus(); return; }
      const parts = clean.split(/\s+/);
      const hit = toy.pictures.find(item => /^[a-z-]+$/.test(item.id) && item.words.some(known => parts.includes(known)));
      answer.textContent = hit ? hit.answer : toy.unknown;   // the typed word itself is never repeated on the page
      const next = hit || toy.pictures.find(item => item.id === toy.start);
      if (next) {
        picture.srcset = `${file(next.id, 780)} 780w, ${file(next.id, 1280)} 1280w`;
        picture.src = file(next.id, small ? 780 : 1280);
        picture.alt = next.alt;
        picture.classList.remove('landed'); void picture.offsetWidth; picture.classList.add('landed');
      }
    };
    form.addEventListener('submit', event => { event.preventDefault(); show(input.value); input.blur(); });
    answer.addEventListener('click', event => {
      const word = event.target.closest('button')?.dataset.word;
      if (word) { input.value = word; show(word); }
    });
    // fetch the other pictures once the page is quiet, so the switch is instant
    window.addEventListener('load', () => setTimeout(() => toy.pictures.forEach(item => { new Image().src = file(item.id, small ? 780 : 1280); }), 1500));
  }

  // ------------------------------------------------------------ videos
  const youtubeId = raw => {
    try {
      const url = new URL(raw), parts = url.pathname.split('/').filter(Boolean);
      const id = url.hostname === 'youtu.be' ? parts[0]
        : /(^|\.)youtube\.com$/.test(url.hostname) ? (url.pathname === '/watch' ? url.searchParams.get('v') : parts[1]) : '';
      return /^[\w-]{11}$/.test(id || '') ? id : '';
    } catch { return ''; }
  };
  const strip = $('clip-list');
  for (const clip of Array.isArray(cfg.clips) ? cfg.clips : []) {
    const own = isAsset(clip.file) && clip.file.endsWith('.mp4'), tube = own ? '' : youtubeId(clip.url);
    if ((!own && !tube) || !clip.title) continue;
    const card = make('div', 'clip'), frame = make('div', 'clip-frame sticker');
    if (isAsset(clip.poster)) {
      const poster = make('img');
      poster.src = clip.poster; poster.alt = ''; poster.loading = 'lazy'; poster.width = 360; poster.height = 640;
      frame.append(poster);
    }
    const start = make('button', 'clip-play');
    start.type = 'button'; start.setAttribute('aria-label', 'Play video: ' + clip.title);
    start.addEventListener('click', () => {
      strip.querySelectorAll('video').forEach(other => other.pause());
      if (own) {
        const video = make('video');
        video.controls = true; video.playsInline = true; video.autoplay = true; video.src = clip.file;
        video.setAttribute('aria-label', clip.title);
        video.addEventListener('error', () => frame.replaceChildren(make('p', '', 'This video did not load. Try again later.')));
        frame.replaceChildren(video); video.focus();
      } else {
        const player = make('iframe');
        player.title = clip.title; player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; player.allowFullscreen = true;
        player.referrerPolicy = 'strict-origin-when-cross-origin';
        player.src = `https://www.youtube-nocookie.com/embed/${tube}?autoplay=1&playsinline=1`;
        frame.replaceChildren(player);
      }
    });
    frame.append(start);
    const title = make('p', '', clip.title);
    if (games.has(clip.gameId)) title.append(make('small', '', games.get(clip.gameId).name));
    card.append(frame, title); strip.append(card);
  }
  if (!strip.children.length) $('videos').hidden = true;

  // ------------------------------------------------------------ follow us, footer
  const links = (cfg.socials || []).filter(item => isUrl(item.url));
  if (isUrl(cfg.studio?.communityUrl)) links.unshift({ name: 'Roblox group', handle: 'Join us', url: cfg.studio.communityUrl });
  $('social-links').replaceChildren(...links.map(item => {
    const row = make('li'), link = outLink('', item.name, item.url);
    link.append(' ', make('span', '', item.handle || '')); row.append(link);
    return row;
  }));
  if (cfg.announcement?.title) $('follow-title').textContent = cfg.announcement.title;
  if (cfg.announcement?.body) $('follow-text').textContent = cfg.announcement.body;
  if (cfg.studio?.description) $('about').textContent = cfg.studio.description;
  $('year').textContent = now.getFullYear();

  // ------------------------------------------------------------ share
  document.addEventListener('click', async event => {
    const button = event.target.closest('button[data-share]');
    const game = button && games.get(button.dataset.share);
    if (!game) return;
    try {
      if (navigator.share) await navigator.share({ title: game.name, url: game.url });
      else {
        await navigator.clipboard.writeText(game.url);
        button.textContent = 'Link copied';
        setTimeout(() => { button.textContent = 'Share'; }, 2000);
      }
    } catch (error) { if (error.name !== 'AbortError') window.prompt('Copy the link:', game.url); }
  });

  // ------------------------------------------------------------ feedback: only shown when the server says the inbox is open
  const box = $('feedback'), feedback = $('feedback-form'), status = $('feedback-status'), opener = $('feedback-open'), submit = $('feedback-submit'), gameSelect = $('feedback-game');
  for (const game of games.values()) { const option = make('option', '', game.name); option.value = game.id; gameSelect.append(option); }
  let token = '', widget = null, starting = false;
  const settings = async () => {
    const response = await fetch('/api/feedback', { cache: 'no-store' });
    const data = await response.json();
    if (!response.ok || !data.enabled || !data.siteKey || data.testMode) throw Error('closed');
    return data;
  };
  const loadTurnstile = () => new Promise((resolve, reject) => {
    if (window.turnstile) { resolve(); return; }
    const script = make('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.onload = () => window.turnstile ? resolve() : reject(Error('unavailable'));
    script.onerror = () => { script.remove(); reject(Error('unavailable')); };
    document.head.append(script);
  });
  const setToken = value => { token = value; submit.disabled = !token; };
  opener.addEventListener('click', async () => {
    if (starting || !feedback.hidden) return;
    starting = true; opener.disabled = true;
    try {
      const data = await settings();
      await loadTurnstile();
      feedback.hidden = false; opener.hidden = true; status.textContent = '';
      widget = window.turnstile.render('#feedback-challenge', { sitekey: data.siteKey, action: 'feedback', callback: setToken, 'expired-callback': () => setToken(''), 'error-callback': () => { setToken(''); status.textContent = 'The robot check did not finish. Try again.'; } });
    } catch { status.textContent = 'The form did not open. Try again later.'; }
    finally { starting = false; opener.disabled = false; }
  });
  feedback.addEventListener('submit', async event => {
    event.preventDefault();
    if (!token || submit.disabled) return;
    submit.disabled = true; status.textContent = 'Sending…';
    try {
      const response = await fetch('/api/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ game: gameSelect.value, category: $('feedback-kind').value, message: $('feedback-message').value.trim(), token }) });
      const result = await response.json();
      if (!response.ok || !result.ok) throw Error('failed');
      feedback.reset(); status.textContent = 'Sent. Thank you!';
    } catch { status.textContent = 'Not sent. Your message is still here, so you can try again.'; }
    finally { setToken(''); if (widget !== null) window.turnstile.reset(widget); }
  });
  settings().then(() => { box.hidden = false; }).catch(() => {});
})();
