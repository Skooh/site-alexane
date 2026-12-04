// Onglet « Fiches conseils » : dossiers par trouble, puis la fiche plantes + compléments.
// Données dans fiches-conseils.js (window.FICHES_CONSEILS).
(function () {
  const data = window.FICHES_CONSEILS;
  const root = document.getElementById('fichesRoot');
  if (!data || !root) return;

  const TYPES = { tous: 'Tous', locomoteur: 'Locomoteur', visceral: 'Viscéral', autre: 'Autres' };
  const e = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const n = (k, mot) => k + ' ' + mot + (k > 1 ? 's' : '');
  let filtre = 'tous', recherche = '';

  function texteFiche(t) {
    return norm([t.nom, t.resume, ...t.plantes.map(p => p.nom + ' ' + p.interet), ...t.complements.map(c => c.nom + ' ' + c.interet)].join(' '));
  }

  function liste() {
    const q = norm(recherche.trim());
    const items = data.troubles.filter(t => (filtre === 'tous' || t.type === filtre) && (!q || texteFiche(t).includes(q)));
    root.innerHTML = `
      <div class="fc-bar">
        <div class="fc-filtres" role="group" aria-label="Type de trouble">
          ${Object.entries(TYPES).map(([k, v]) => `<button type="button" class="chip fc-chip" data-f="${k}" aria-pressed="${k === filtre}">${v}</button>`).join('')}
        </div>
        <input type="search" class="inp fc-search" placeholder="Chercher un trouble, une plante…" value="${e(recherche)}" aria-label="Rechercher">
      </div>
      ${items.length ? `<div class="fc-grid">${items.map(t => `
        <button type="button" class="fc-dossier" data-id="${t.id}">
          <span class="fc-ico" aria-hidden="true">${t.icone}</span>
          <span class="fc-tag fc-${t.type}">${TYPES[t.type]}</span>
          <strong>${e(t.nom)}</strong>
          <span class="fc-resume">${e(t.resume)}</span>
          <span class="fc-count">${n(t.plantes.length,'plante')}${t.complements.length ? ' · ' + n(t.complements.length,'complément') : ''}</span>
        </button>`).join('')}</div>` : '<p class="empty">Aucune fiche ne correspond.</p>'}`;

    root.querySelectorAll('.fc-chip').forEach(b => b.onclick = () => { filtre = b.dataset.f; liste(); });
    const s = root.querySelector('.fc-search');
    s.oninput = () => { recherche = s.value; const pos = s.selectionStart; liste(); const n = root.querySelector('.fc-search'); n.focus(); n.setSelectionRange(pos, pos); };
    root.querySelectorAll('.fc-dossier').forEach(b => b.onclick = () => fiche(b.dataset.id));
  }

  function fiche(id) {
    const t = data.troubles.find(x => x.id === id);
    if (!t) return liste();
    root.innerHTML = `
      <div class="fc-nav no-print">
        <button type="button" class="btn btn-secondary btn-sm" data-act="retour">← Tous les dossiers</button>
        <button type="button" class="btn btn-secondary btn-sm" data-act="print">Imprimer / PDF</button>
      </div>
      <article class="card fc-fiche">
        <header class="fc-head">
          <span class="fc-ico" aria-hidden="true">${t.icone}</span>
          <div><span class="fc-tag fc-${t.type}">${TYPES[t.type]}</span><h2>${e(t.nom)}</h2></div>
        </header>
        <p class="fc-intro">${e(t.resume)}</p>

        <h3>Plantes</h3>
        <div class="fc-table">${t.plantes.map(p => `
          <div class="fc-row">
            <div class="fc-nom">${e(p.nom)}<small>${e(p.especes)}</small></div>
            <div class="fc-txt">${e(p.interet)}${p.precautions ? `<span class="fc-warn">⚠ ${e(p.precautions)}</span>` : ''}</div>
          </div>`).join('')}</div>

        ${t.complements.length ? `<h3>Compléments alimentaires</h3>
        <div class="fc-table">${t.complements.map(c => `
          <div class="fc-row">
            <div class="fc-nom">${e(c.nom)}</div>
            <div class="fc-txt">${e(c.interet)}${c.note ? `<span class="fc-note">${e(c.note)}</span>` : ''}</div>
          </div>`).join('')}</div>` : ''}

        ${t.vigilance.length ? `<div class="fc-alerte"><h3>Quand orienter vers le vétérinaire</h3><ul>${t.vigilance.map(v => `<li>${e(v)}</li>`).join('')}</ul></div>` : ''}

        <details class="fc-regles"><summary>Règles de sécurité valables pour toutes les fiches</summary><ul>${data.regles.map(r => `<li>${e(r)}</li>`).join('')}</ul></details>
        <p class="fc-mention">Repères de naturopathie à adapter à chaque animal. Doses : suivre le fabricant. Ne remplace pas un avis vétérinaire.</p>
      </article>`;
    root.querySelector('[data-act=retour]').onclick = () => { liste(); root.scrollIntoView({ block: 'start' }); };
    root.querySelector('[data-act=print]').onclick = () => { root.querySelector('.fc-regles').open = true; window.print(); };
    root.scrollIntoView({ block: 'start' });
  }

  liste();
})();
