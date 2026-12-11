// Onglet « Fiches conseils » : tableau récapitulatif des troubles, puis une fiche en tableaux par trouble.
// Le choix de l'animal (chien, chat, cheval) filtre tout : troubles, plantes, compléments, produits, conseils.
// Données dans fiches-conseils.js (window.FICHES_CONSEILS).
(function () {
  const data = window.FICHES_CONSEILS;
  const root = document.getElementById('fichesRoot');
  if (!data || !root) return;

  const TYPES = { tous: 'Tous', locomoteur: 'Locomoteur', visceral: 'Viscéral', autre: 'Autres' };
  const ESPECES = [['chien', 'Chien', '🐕'], ['chat', 'Chat', '🐈'], ['cheval', 'Cheval', '🐴'], ['bovin', 'Vache', '🐄']];
  const NOM = { chien: 'le chien', chat: 'le chat', cheval: 'le cheval', bovin: 'la vache' };
  // Mots qui désignent chaque animal dans les textes de conseils.
  const MOTS = { chien: /\b(chien|chiot)/, chat: /\bchat/, cheval: /\b(cheval|chevaux|jument|poulain)/, bovin: /\b(bovin|vache|veau)/ };
  const e = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const court = s => String(s).replace(/\s*\(.*?\)\s*/g, ' ').trim();
  const lire = () => { try { return localStorage.getItem('fc-animal') || 'tous'; } catch (_) { return 'tous'; } };
  let filtre = 'tous', recherche = '', animal = lire(), ouverte = null;
  if (!['tous', 'chien', 'chat', 'cheval', 'bovin'].includes(animal)) animal = 'tous';

  // Produits du commerce (marque) d'un côté, compléments génériques de l'autre.
  // Lien vers la fiche du produit chez le revendeur où il a été relevé (https seulement)
  const SITES = { 'www.esclaboratoire.com': 'Site ESC', 'www.decathlon.fr': 'Decathlon', 'www.lacompagniedesanimaux.com': 'La Compagnie des Animaux', 'ohlala-equestrian.com': 'Ohlala Equestrian' };
  function sourceLien(c) {
    if (!estProduit(c) || !/^ESC/.test(c.nom)) return '—';
    let u; try { u = new URL(c.source || ''); } catch (_) { return '<span class="fc-a-verifier">à vérifier</span>'; }
    if (u.protocol !== 'https:') return '<span class="fc-a-verifier">à vérifier</span>';
    return `<a href="${e(u.href)}" target="_blank" rel="noopener noreferrer">${e(SITES[u.hostname] || u.hostname)}</a>`;
  }
  const estProduit = c => !!c.marque || /^ESC Laboratoire/.test(c.nom) || /joint max/i.test(c.nom);
  function produit(c) {
    if (/^ESC Laboratoire/.test(c.nom)) return { marque: 'ESC Laboratoire', nom: c.nom.replace(/^ESC Laboratoire\s*[–-]\s*/, ''), pour: 'Cheval' };
    if (c.marque) return { marque: c.marque === '—' ? '' : c.marque, nom: c.nom, pour: c.pour || 'Chien, chat' };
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

  // Filtres par animal
  const plantePour = (p, a) => a === 'tous' || ['oui', 'veto'].includes(caseEspece(p, a)[0]);
  const compPour = (c, a) => {
    if (a === 'tous') return true;
    if (estProduit(c)) return norm(produit(c).pour).includes(a);
    return c.especes ? norm(c.especes).includes(a) : a !== 'bovin'; // sans précision : chien, chat, cheval
  };
  // Un conseil qui commence par « Cheval : … » ou « Chat (surtout mâle) … : » ne concerne que cet animal.
  const textePour = (txt, a) => {
    if (a === 'tous') return true;
    const tete = norm(String(txt).split(':')[0]);
    const cites = ESPECES.map(x => x[0]).filter(k => MOTS[k].test(tete));
    return !cites.length || cites.includes(a);
  };
  const troublePour = (t, a) => a === 'tous' || (t.especes ? t.especes.includes(a) : (t.plantes.some(p => plantePour(p, a)) || t.complements.some(c => compPour(c, a))));

  function choixAnimal() {
    return `<div class="fc-animal" role="group" aria-label="Pour quel animal ?">
      <span class="fc-animal-label">Pour quel animal ?</span>
      ${ESPECES.map(([k, l, ico]) => `<button type="button" class="fc-ani" data-a="${k}" aria-pressed="${animal === k}"><span aria-hidden="true">${ico}</span> ${l}</button>`).join('')}
      <button type="button" class="fc-ani" data-a="tous" aria-pressed="${animal === 'tous'}">Tous</button>
    </div>`;
  }
  function brancherAnimal() {
    root.querySelectorAll('.fc-ani').forEach(b => b.onclick = () => {
      animal = b.dataset.a;
      try { localStorage.setItem('fc-animal', animal); } catch (_) {}
      ouverte ? fiche(ouverte, true) : liste();
    });
  }

  function texteFiche(t) {
    return norm([t.nom, t.resume, ...t.plantes.map(p => p.nom + ' ' + p.interet), ...t.complements.map(c => c.nom + ' ' + c.interet)].join(' '));
  }

  function liste() {
    ouverte = null;
    const q = norm(recherche.trim());
    const items = data.troubles.filter(t => (filtre === 'tous' || t.type === filtre) && troublePour(t, animal) && (!q || texteFiche(t).includes(q)));
    const ordre = { locomoteur: 0, visceral: 1, autre: 2 };
    items.sort((x, y) => ordre[x.type] - ordre[y.type] || x.nom.localeCompare(y.nom, 'fr'));
    root.innerHTML = `
      ${choixAnimal()}
      <div class="fc-bar">
        <div class="fc-filtres" role="group" aria-label="Type de trouble">
          ${Object.entries(TYPES).map(([k, v]) => `<button type="button" class="chip fc-chip" data-f="${k}" aria-pressed="${k === filtre}">${v}</button>`).join('')}
        </div>
        <input type="search" class="inp fc-search" placeholder="Rechercher (plante, trouble, ESC…)" value="${e(recherche)}" aria-label="Rechercher">
      </div>
      <p class="fc-aide">${animal === 'tous' ? 'Choisis un animal pour ne voir que ce qui lui convient. ' : `Seulement ce qui convient pour ${NOM[animal]}. `}Clique sur un trouble pour ouvrir sa fiche.</p>
      ${items.length ? `<div class="fc-tbl-wrap"><table class="fc-tbl fc-recap">
        <thead><tr><th>Trouble</th><th>Plantes</th><th>Compléments</th><th>Produits du commerce</th></tr></thead>
        <tbody>${items.map(t => {
          const comp = t.complements.filter(c => !estProduit(c) && compPour(c, animal)).map(c => court(c.nom));
          const prod = t.complements.filter(c => estProduit(c) && compPour(c, animal)).map(c => court(produit(c).nom));
          const pl = t.plantes.filter(p => plantePour(p, animal)).map(p => court(p.nom));
          return `<tr class="fc-ligne" data-id="${t.id}" tabindex="0">
            <td data-label="Trouble"><span class="fc-trouble"><span aria-hidden="true">${t.icone}</span> <strong>${e(t.nom)}</strong></span><span class="fc-tag fc-${t.type}">${TYPES[t.type]}</span></td>
            <td data-label="Plantes">${pl.length ? e(pl.join(', ')) : '—'}</td>
            <td data-label="Compléments">${comp.length ? e(comp.join(', ')) : '—'}</td>
            <td data-label="Produits">${prod.length ? e(prod.join(', ')) : '—'}</td>
          </tr>`;
        }).join('')}</tbody></table></div>` : '<p class="empty">Aucune fiche ne correspond.</p>'}`;

    brancherAnimal();
    root.querySelectorAll('.fc-chip').forEach(b => b.onclick = () => { filtre = b.dataset.f; liste(); });
    const s = root.querySelector('.fc-search');
    s.oninput = () => { recherche = s.value; const pos = s.selectionStart; liste(); const n = root.querySelector('.fc-search'); n.focus(); n.setSelectionRange(pos, pos); };
    root.querySelectorAll('.fc-ligne').forEach(r => {
      r.onclick = () => fiche(r.dataset.id);
      r.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); fiche(r.dataset.id); } };
    });
  }

  function fiche(id, garderPosition) {
    const t = data.troubles.find(x => x.id === id);
    if (!t) return liste();
    ouverte = id;
    const a = animal, tous = a === 'tous';
    const plantes = t.plantes.filter(p => plantePour(p, a));
    const eviter = tous ? [] : t.plantes.filter(p => caseEspece(p, a)[0] === 'non');
    const comp = t.complements.filter(c => !estProduit(c) && compPour(c, a));
    const prod = t.complements.filter(c => estProduit(c) && compPour(c, a));
    const vigilance = t.vigilance.filter(v => textePour(v, a));
    const regles = data.regles.filter(r => textePour(r, a));
    const pasPour = !troublePour(t, a);
    let num = 0;

    root.innerHTML = `
      <div class="fc-nav no-print">
        <button type="button" class="btn btn-secondary btn-sm" data-act="retour">← Tous les troubles</button>
        <button type="button" class="btn btn-secondary btn-sm" data-act="print">Imprimer / PDF</button>
      </div>
      <div class="no-print">${choixAnimal()}</div>
      <article class="fc-fiche">
        <header class="fc-head">
          <span class="fc-ico" aria-hidden="true">${t.icone}</span>
          <div><span class="fc-tag fc-${t.type}">${TYPES[t.type]}</span><h2>${e(t.nom)}${tous || (t.especes && t.especes.length === 1) ? '' : ` <span class="fc-pour">pour ${NOM[a]}</span>`}</h2></div>
        </header>
        <p class="fc-intro">${e(t.resume)}</p>

        ${pasPour ? `<p class="fc-vide">Cette fiche ne concerne pas ${NOM[a]}.</p>` : ''}

        ${plantes.length ? `<h3>${++num}. Plantes</h3>
        <div class="fc-tbl-wrap"><table class="fc-tbl fc-plantes">
          <thead><tr><th>Plante</th><th>À quoi ça sert</th>${tous ? ESPECES.map(([, l]) => `<th class="fc-esp">${l}</th>`).join('') : ''}<th>Précautions</th></tr></thead>
          <tbody>${plantes.map(p => {
            const veto = !tous && caseEspece(p, a)[0] === 'veto';
            return `<tr>
            <th scope="row" data-label="Plante">${e(p.nom)}${veto ? ' <span class="fc-badge">avec accord du véto</span>' : ''}</th>
            <td data-label="À quoi ça sert">${e(p.interet)}</td>
            ${tous ? ESPECES.map(([k, l]) => { const [c, v] = caseEspece(p, k); return `<td class="fc-esp fc-${c}" data-label="${l}">${v}</td>`; }).join('') : ''}
            <td data-label="Précautions" class="fc-prec">${p.precautions ? e(p.precautions) : '—'}</td>
          </tr>`; }).join('')}</tbody>
        </table></div>
        ${tous ? `<p class="fc-legende">✓ adapté · avis véto : seulement avec l'accord du vétérinaire · ✗ à éviter · — non indiqué (ne pas donner sans se renseigner)</p>` : ''}` : ''}

        ${eviter.length ? `<div class="fc-eviter"><h3>À éviter pour ${NOM[a]}</h3><ul>${eviter.map(p => `<li><strong>${e(court(p.nom))}</strong> : ${e(p.precautions)}</li>`).join('')}</ul></div>` : ''}

        ${comp.length ? `<h3>${++num}. Compléments alimentaires</h3>
        <div class="fc-tbl-wrap"><table class="fc-tbl">
          <thead><tr><th>Complément</th><th>À quoi ça sert</th><th>Conseil / remarque</th></tr></thead>
          <tbody>${comp.map(c => `<tr>
            <th scope="row" data-label="Complément">${e(c.nom)}</th>
            <td data-label="À quoi ça sert">${e(c.interet)}</td>
            <td data-label="Remarque">${c.note ? e(c.note) : '—'}</td>
          </tr>`).join('')}</tbody>
        </table></div>` : ''}

        ${prod.length ? `<h3>${++num}. Produits du commerce</h3>
        <div class="fc-tbl-wrap"><table class="fc-tbl">
          <thead><tr><th>Produit</th><th>Marque</th>${tous ? '<th>Pour</th>' : ''}<th>Contenu et intérêt</th><th>Dose / remarque</th><th>Source</th></tr></thead>
          <tbody>${prod.map(c => { const p = produit(c); return `<tr>
            <th scope="row" data-label="Produit">${e(p.nom)}</th>
            <td data-label="Marque">${e(p.marque) || '—'}</td>
            ${tous ? `<td data-label="Pour">${p.pour}</td>` : ''}
            <td data-label="Contenu">${e(c.interet)}</td>
            <td data-label="Dose / remarque">${c.note ? e(c.note) : '—'}</td>
            <td data-label="Source" class="fc-source">${sourceLien(c)}</td>
          </tr>`; }).join('')}</tbody>
        </table></div>` : ''}

        ${vigilance.length ? `<div class="fc-alerte"><h3>Quand consulter le vétérinaire</h3><ul>${vigilance.map(v => `<li>${e(v)}</li>`).join('')}</ul></div>` : ''}

        <details class="fc-regles"><summary>Règles de sécurité${tous ? ' valables pour toutes les fiches' : ` pour ${NOM[a]}`}</summary><ul>${regles.map(r => `<li>${e(r)}</li>`).join('')}</ul></details>
        <p class="fc-mention">Conseils de naturopathie à adapter à chaque animal. Doses : suivre le fabricant. Ne remplace pas un avis vétérinaire.</p>
      </article>`;
    brancherAnimal();
    root.querySelector('[data-act=retour]').onclick = () => { liste(); root.scrollIntoView({ block: 'start' }); };
    root.querySelector('[data-act=print]').onclick = () => { root.querySelector('.fc-regles').open = true; window.print(); };
    if (!garderPosition) root.scrollIntoView({ block: 'start' });
  }

  liste();
})();
