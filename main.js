// Pinta las secciones del portfolio a partir de window.PORTFOLIO (data.js).
(function () {
  'use strict';

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  // Iconos geométricos propios para las piezas de equipo.
  const ICONS = {
    blade: '<path d="M12 2l3 3-8 13-3 1 1-3z"/><path d="M5 17l2 2M3 21l3-3"/>',
    shield: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M12 6v12"/>',
    rune: '<path d="M7 3v18M7 8l10-5M7 13l10 5"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    gem: '<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M9 3l3 18 3-18"/>',
    scroll: '<path d="M6 4h11a3 3 0 010 6H8"/><path d="M6 4a2 2 0 00-2 2v12a2 2 0 002 2h11a2 2 0 000-4H8V4"/>',
  };
  const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.rune}</svg>`;

  function renderAttributes(list) {
    return list.map((a) => `
      <div class="attr">
        <dt>${esc(a.label)}</dt>
        <dd>
          <span class="attr-value">${esc(a.value)}</span>
          ${a.bar ? `<span class="bar" role="presentation"><span class="bar-fill" style="--fill:${Number(a.bar)}%"></span></span>` : ''}
        </dd>
      </div>`).join('');
  }

  function renderSkills(groups) {
    return groups.map((g) => `
      <div class="slot panel">
        <p class="slot-name">${esc(g.slot)}</p>
        <h3 class="slot-group">${esc(g.group)}</h3>
        <ul class="items">
          ${g.items.map((i) => `
            <li class="item" tabindex="0">
              <span class="item-icon">${icon(i.icon)}</span>
              <span class="item-name">${esc(i.name)}</span>
              <span class="tooltip" role="tooltip">${esc(i.note)}</span>
            </li>`).join('')}
        </ul>
      </div>`).join('');
  }

  function renderProject(p) {
    const media = p.media && p.media.length
      ? p.media.map((m) => `<img src="${esc(m.src)}" alt="${esc(m.alt)}" loading="lazy">`).join('')
      : `<div class="media-empty"><span>Capturas próximamente</span><a href="${esc(p.repo)}" target="_blank" rel="noopener">Mientras tanto, mira el código</a></div>`;
    return `
      <div class="quest-media">${media}</div>
      <div class="quest-body">
        <p class="quest-meta">${esc(p.meta)}</p>
        <h3 class="quest-name">${esc(p.name)}</h3>
        <p class="quest-tagline">${esc(p.tagline)}</p>
        <h4 class="quest-sub">Logros</h4>
        <ul class="achievements">${p.achievements.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
        <ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        <a class="btn" href="${esc(p.repo)}" target="_blank" rel="noopener">Ver en GitHub</a>
      </div>`;
  }

  function renderLore(list) {
    return list.map((l) => `
      <li class="event">
        <span class="event-mark" aria-hidden="true"></span>
        <div class="event-card panel">
          <div class="event-head">
            <h3>${esc(l.title)}</h3>
            ${l.years ? `<span class="event-years">${esc(l.years)}</span>` : ''}
          </div>
          <p class="event-place">${esc(l.place)}</p>
          <p class="event-text">${esc(l.text)}</p>
        </div>
      </li>`).join('');
  }

  function renderAll(data) {
    const put = (key, html) => {
      const el = document.querySelector(`[data-render="${key}"]`);
      if (el) el.innerHTML = html;
    };
    put('attributes', renderAttributes(data.attributes));
    put('skills', renderSkills(data.skills));
    put('project', renderProject(data.project));
    put('lore', renderLore(data.lore));
    const intro = document.querySelector('[data-field="profile.intro"]');
    if (intro) intro.textContent = data.profile.intro;
  }

  window.renderAll = renderAll;
  if (window.PORTFOLIO) renderAll(window.PORTFOLIO);
})();
