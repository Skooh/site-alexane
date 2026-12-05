// Onglet « Fiches conseils » : tableau récapitulatif des troubles, puis une fiche en tableaux par trouble.
// Données dans fiches-conseils.js (window.FICHES_CONSEILS).
(function () {
  const data = window.FICHES_CONSEILS;
  const root = document.getElementById('fichesRoot');
  if (!data || !root) return;

  const TYPES = { tous: 'Tous', locomoteur: 'Locomoteur', visceral: 'Viscéral', autre: 'Autres' };
  const ESPECES = [['chien', 'Chien'], ['chat', 'Chat'], ['cheval', 'Cheval']];
  const e = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const court = s => String(s).replace(/\s*\(.*?\)\s*/g, ' ').trim();
  let filtre = 'tous', recherche = '';

  // Produits du commerce (marque) d'un côté, compléments génériques de l'autre.
  const estProduit = c => /^ESC Laboratoire/.test(c.nom) || /joint max/i.test(c.nom);
  function produit(c) {
    if (/^ESC Laboratoire/.test(c.nom)) return { marque: 'ESC Laboratoire', nom: c.nom.replace(/^ESC Laboratoire\s*[–-]\s*/, ''), pour: 'Cheval' };
    return { marque: '', nom: c.nom, pour: 'Chien, chat' };
  }

  // Case espèce : ✓ conseillé, « véto » seulement sur avis vétérinaire, ✗ à éviter, — non indiqué.
  function caseEspece(p, esp) {
    const s = norm(p.especes), pr = norm(p.precautions);
    if (new RegExp(`(interdite?|toxique|jamais)[^.]*(chez le |pour le |le )${esp}`).test(pr)) return ['non', '✗'];
    if (new RegExp(`${esp} seulement`).test(s)) return ['veto', 'avis véto'];
    if (s.includes('tous') || s.includes(esp)) return ['oui', '✓'];
    return ['nd', '—'];
  }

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
        <input type="search" class="inp fc-search" placeholder="Rechercher (plante, trouble, ESC…)" value="${e(recherche)}" aria-label="Rechercher">
      </div>
      <p class="fc-aide">Clique sur un trouble pour ouvrir sa fiche complète.</p>
      ${items.length ? `<div class="fc-tbl-wrap"><table class="fc-tbl fc-recap">
        <thead><tr><th>Trouble</th><th>Plantes</th><th>Compléments</th><th>Produits du commerce</th></tr></thead>
        <tbody>${items.map(t => {
          const comp = t.complements.filter(c => !estProduit(c)).map(c => court(c.nom));
          const prod = t.complements.filter(estProduit).map(c => court(produit(c).nom));
          return `<tr class="fc-ligne" data-id="${t.id}" tabindex="0">
            <td data-label="Trouble"><span class="fc-trouble"><span aria-hidden="true">${t.icone}</span> <strong>${e(t.nom)}</strong></span><span class="fc-tag fc-${t.type}">${TYPES[t.type]}</span></td>
            <td data-label="Plantes">${e(t.plantes.map(p => court(p.nom)).join(', '))}</td>
            <td data-label="Compléments">${comp.length ? e(comp.join(', ')) : '—'}</td>
            <td data-label="Produits">${prod.length ? e(prod.join(', ')) : '—'}</td>
          </tr>`;
        }).join('')}</tbody></table></div>` : '<p class="empty">Aucune fiche ne correspond.</p>'}`;

    root.querySelectorAll('.fc-chip').forEach(b => b.onclick = () => { filtre = b.dataset.f; liste(); });
    const s = root.querySelector('.fc-search');
    s.oninput = () => { recherche = s.value; const pos = s.selectionStart; liste(); const n = root.querySelector('.fc-search'); n.focus(); n.setSelectionRange(pos, pos); };
    root.querySelectorAll('.fc-ligne').forEach(r => {
      r.onclick = () => fiche(r.dataset.id);
      r.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); fiche(r.dataset.id); } };
    });
  }

  function fiche(id) {
    const t = data.troubles.find(x => x.id === id);
    if (!t) return liste();
    const comp = t.complements.filter(c => !estProduit(c));
    const prod = t.complements.filter(estProduit);
    root.innerHTML = `
      <div class="fc-nav no-print">
        <button type="button" class="btn btn-secondary btn-sm" data-act="retour">← Tous les troubles</button>
        <button type="button" class="btn btn-secondary btn-sm" data-act="print">Imprimer / PDF</button>
      </div>
      <article class="fc-fiche">
        <header class="fc-head">
          <span class="fc-ico" aria-hidden="true">${t.icone}</span>
          <div><span class="fc-tag fc-${t.type}">${TYPES[t.type]}</span><h2>${e(t.nom)}</h2></div>
        </header>
        <p class="fc-intro">${e(t.resume)}</p>

        <h3>1. Plantes</h3>
        <div class="fc-tbl-wrap"><table class="fc-tbl fc-plantes">
          <thead><tr><th>Plante</th><th>À quoi ça sert</th>${ESPECES.map(([, l]) => `<th class="fc-esp">${l}</th>`).join('')}<th>Précautions</th></tr></thead>
          <tbody>${t.plantes.map(p => `<tr>
            <th scope="row" data-label="Plante">${e(p.nom)}</th>
            <td data-label="À quoi ça sert">${e(p.interet)}</td>
            ${ESPECES.map(([k, l]) => { const [c, v] = caseEspece(p, k); return `<td class="fc-esp fc-${c}" data-label="${l}">${v}</td>`; }).join('')}
            <td data-label="Précautions" class="fc-prec">${p.precautions ? e(p.precautions) : '—'}</td>
          </tr>`).join('')}</tbody>
        </table></div>
        <p class="fc-legende">✓ adapté · avis véto : seulement avec l'accord du vétérinaire · ✗ à éviter · — non indiqué (ne pas donner sans se renseigner)</p>

        ${comp.length ? `<h3>2. Compléments alimentaires</h3>
        <div class="fc-tbl-wrap"><table class="fc-tbl">
          <thead><tr><th>Complément</th><th>À quoi ça sert</th><th>Conseil / remarque</th></tr></thead>
          <tbody>${comp.map(c => `<tr>
            <th scope="row" data-label="Complément">${e(c.nom)}</th>
            <td data-label="À quoi ça sert">${e(c.interet)}</td>
            <td data-label="Remarque">${c.note ? e(c.note) : '—'}</td>
          </tr>`).join('')}</tbody>
        </table></div>` : ''}

        ${prod.length ? `<h3>${comp.length ? 3 : 2}. Produits du commerce</h3>
        <div class="fc-tbl-wrap"><table class="fc-tbl">
          <thead><tr><th>Produit</th><th>Marque</th><th>Pour</th><th>Contenu et intérêt</th><th>Dose / remarque</th></tr></thead>
          <tbody>${prod.map(c => { const p = produit(c); return `<tr>
            <th scope="row" data-label="Produit">${e(p.nom)}</th>
            <td data-label="Marque">${e(p.marque) || '—'}</td>
            <td data-label="Pour">${p.pour}</td>
            <td data-label="Contenu">${e(c.interet)}</td>
            <td data-label="Dose / remarque">${c.note ? e(c.note) : '—'}</td>
          </tr>`; }).join('')}</tbody>
        </table></div>` : ''}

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
