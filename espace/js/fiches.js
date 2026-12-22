// Onglet « Fiches conseils » : une touche par trouble ; la fiche du trouble choisi (en tableaux) s'affiche dessous.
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
  let recherche = '', animal = lire(), ouverte = null;
  // Sélection pour la feuille de consultation : [{ cle: 'trouble:index', texte }], gardée dans le navigateur.
  let selection = (() => { try { const v = JSON.parse(localStorage.getItem('fc-selection') || '[]'); return Array.isArray(v) ? v.filter(x => x && x.cle && x.texte) : []; } catch (_) { return []; } })();
  let selOuverte = window.innerWidth > 700; // liste dépliée sur ordinateur, repliée sur téléphone
  const garderSel = () => { try { localStorage.setItem('fc-selection', JSON.stringify(selection)); } catch (_) {} };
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

  // Ligne copiée sur la feuille : nom (marque), sans la remarque (souvent une note pour moi)
  function ligneFeuille(c) {
    const p = estProduit(c) ? produit(c) : { nom: c.nom, marque: '' };
    return `${p.nom}${p.marque ? ` (${p.marque})` : ''}`;
  }
  // Plante : nom, puis ses précautions
  const lignePlante = p => `${p.nom}${p.precautions ? ` : ${p.precautions}` : ''}`;
  // Clé d'un élément : « trouble:3 » pour un complément ou produit, « trouble:p3 » pour une plante
  function element(cle) {
    const [id, n] = cle.split(':'); const t = data.troubles.find(y => y.id === id);
    if (!t || !n) return null;
    if (n[0] === 'p') { const p = t.plantes[+n.slice(1)]; return p ? { nom: p.nom, texte: lignePlante(p), categorie: 'plante', trouble: t.nom } : null; }
    const c = t.complements[+n]; return c ? { nom: estProduit(c) ? produit(c).nom : c.nom, texte: ligneFeuille(c), categorie: estProduit(c) ? 'produit' : 'complement', trouble: t.nom } : null;
  }
  // Sélection déjà enregistrée : on remet le texte au format actuel
  selection = selection.map(x => { const el = element(x.cle); return el ? { cle: x.cle, texte: el.texte } : x; }); garderSel();
  const btnCle = cle => {
    const pris = selection.some(x => x.cle === cle), el = element(cle);
    return `<button type="button" class="fc-ajout no-print" data-cle="${cle}" aria-pressed="${pris}" aria-label="${pris ? 'Retirer de' : 'Ajouter à'} la feuille : ${e(el ? el.nom : '')}">${pris ? '✓ Sur la feuille' : '+ Feuille'}</button>`;
  };
  const btnAjout = (t, c) => btnCle(`${t.id}:${t.complements.indexOf(c)}`);
  const btnPlante = (t, p) => btnCle(`${t.id}:p${t.plantes.indexOf(p)}`);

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
    if (estProduit(c)) { const pour = norm(produit(c).pour); return pour.includes(a) || MOTS[a].test(pour); } // « Vache » compte pour bovin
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

  // Pathologies de la fiche, limitées à l'animal choisi
  const pathosPour = (t, a) => (t.pathologies || []).filter(p => a === 'tous' || p.especes.includes(a));
  // Recherche : chaque mot doit apparaître (pluriel accepté : « myosites » trouve « myosite »)
  const mots = q => norm(q).split(/[\s,;'’-]+/).filter(w => w.length > 1).map(w => w.length > 3 ? w.replace(/(s|x)$/, '') : w);
  const correspond = (texte, m) => m.every(w => texte.includes(w));
  function texteFiche(t) {
    return norm([t.nom, t.resume, ...pathosPour(t, animal).map(p => p.nom + ' ' + (p.alias || '')), ...t.plantes.map(p => p.nom + ' ' + p.interet), ...t.complements.map(c => c.nom + ' ' + c.interet)].join(' '));
  }
  // Pathologies trouvées par la recherche dans une fiche
  const pathosTrouvees = (t, m) => m.length ? pathosPour(t, animal).filter(p => correspond(norm(p.nom + ' ' + (p.alias || '')), m)) : [];

  // Page : choix de l'animal et recherche, une touche par trouble (rangées par type), la fiche ouverte dessous.
  function page() {
    root.innerHTML = `
      <div class="no-print">
        ${choixAnimal()}
        <div class="fc-bar">
          <input type="search" class="inp fc-search" placeholder="Rechercher une pathologie, un trouble, une plante… (ex. myosite)" value="${e(recherche)}" aria-label="Rechercher une pathologie, un trouble ou une plante">
        </div>
        <div id="fcTouches"></div>
      </div>
      <div id="fcFiche"></div>
      <div id="fcSel" class="fc-sel no-print" hidden></div>`;
    root.querySelectorAll('.fc-ani').forEach(b => b.onclick = () => {
      animal = b.dataset.a;
      try { localStorage.setItem('fc-animal', animal); } catch (_) {}
      root.querySelectorAll('.fc-ani').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.a === animal)));
      const t = data.troubles.find(x => x.id === ouverte);
      if (t && !troublePour(t, animal)) ouverte = null; // trouble qui ne concerne pas cet animal : on referme
      touches(); fiche(ouverte);
    });
    const s = root.querySelector('.fc-search');
    s.oninput = () => { recherche = s.value; touches(); };
    touches(); fiche(ouverte); panier();
  }

  // Barre « Pour la feuille de consultation » en bas de l'écran
  function panier() {
    const z = root.querySelector('#fcSel');
    z.hidden = !selection.length;
    if (!selection.length) { z.innerHTML = ''; return; }
    z.innerHTML = `
      <details class="fc-sel-det"${selOuverte ? ' open' : ''}>
        <summary class="fc-sel-tete"><strong>Pour la feuille de consultation</strong> <span>(${selection.length})</span></summary>
        <ul class="fc-sel-liste">${selection.map(x => `<li><span>${e(x.texte)}</span><button type="button" class="fc-sel-x" data-cle="${e(x.cle)}" aria-label="Retirer : ${e(x.texte)}">×</button></li>`).join('')}</ul>
      </details>
      <div class="fc-sel-actions">
        <button type="button" class="btn btn-primary btn-sm" data-act="copier">Copier pour la feuille</button>
        <button type="button" class="btn btn-secondary btn-sm" data-act="dossier">Ajouter au dossier d'un animal</button>
        <button type="button" class="btn btn-secondary btn-sm" data-act="vider">Vider</button>
        <span class="fc-sel-ok" role="status"></span>
      </div>`;
    z.querySelector('.fc-sel-det').ontoggle = ev => { selOuverte = ev.target.open; };
    z.querySelectorAll('.fc-sel-x').forEach(b => b.onclick = () => basculer(b.dataset.cle));
    z.querySelector('[data-act=dossier]').onclick = ajouterAuDossier;
    z.querySelector('[data-act=vider]').onclick = () => { selection = []; garderSel(); panier(); fiche(ouverte); };
    z.querySelector('[data-act=copier]').onclick = async () => {
      const txt = selection.map(x => `- ${x.texte}`).join('\n');
      let ok = false;
      try { await navigator.clipboard.writeText(txt); ok = true; } catch (_) {
        const ta = document.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); try { ok = document.execCommand('copy'); } catch (_) {} ta.remove();
      }
      z.querySelector('.fc-sel-ok').textContent = ok ? 'Copié : colle-le avec la photo de tes notes dans ton projet Claude.' : 'Copie impossible : sélectionne la liste à la main.';
    };
  }
  // Enregistre la sélection dans le dossier d'un animal : le client la voit dans « Mes conseils »
  async function ajouterAuDossier() {
    let clients, animaux;
    try { [clients, animaux] = await Promise.all([API.clients(), API.animals()]); } catch (err) { toast(err.message); return; }
    const groupes = clients.map((c) => [c, animaux.filter((a) => a.owner_id === c.id).sort((x, y) => x.name.localeCompare(y.name, 'fr'))]).filter(([, l]) => l.length);
    if (!groupes.length) { toast('Aucun animal enregistré.'); return; }
    const sans = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const m = openModal('Ajouter au dossier d\'un animal', `
      <div class="field"><label for="fcC">Client *</label>
        <input class="inp" id="fcC" type="search" autocomplete="off" placeholder="Tape un nom, un email ou un téléphone" />
        <div class="fc-cli-res" id="fcCRes" role="listbox"></div></div>
      <div class="field"><label for="fcA">Animal *</label><select class="inp" id="fcA" name="animal" required disabled><option value="">Choisis d'abord le client</option></select></div>
      <p class="hint" style="margin:0">${selection.length} élément${selection.length > 1 ? 's' : ''} : le client les verra dans le dossier de son animal, rubrique « Mes conseils ».</p>`,
    async (fd) => {
      const a = animaux.find((x) => x.id === fd.get('animal'));
      if (!a) throw new Error('Choisis un animal.');
      const deja = new Set((await API.conseils(a.id)).map((c) => c.texte));
      const rows = selection.map((x) => ({ x, el: element(x.cle) })).filter(({ el }) => el && !deja.has(el.texte))
        .map(({ el }) => ({ animal_id: a.id, client_id: a.owner_id, categorie: el.categorie, texte: el.texte, trouble: el.trouble }));
      if (rows.length) await API.addConseils(rows);
      toast(rows.length ? `Ajouté au dossier de ${a.name}` : `Déjà dans le dossier de ${a.name}`);
    }, 'Ajouter');
    const champ = m.form.querySelector('#fcC'), res = m.form.querySelector('#fcCRes'), sel = m.form.querySelector('#fcA');
    const choisir = (c, l) => {
      champ.value = c.full_name || c.email; res.innerHTML = '';
      sel.disabled = false;
      sel.innerHTML = (l.length > 1 ? '<option value="">Choisir…</option>' : '') + l.map((a) => `<option value="${a.id}">${e(a.name)}</option>`).join('');
      sel.focus();
    };
    champ.addEventListener('input', () => {
      sel.disabled = true; sel.innerHTML = '<option value="">Choisis d\'abord le client</option>';
      const q = sans(champ.value.trim()), qt = champ.value.replace(/\D/g, '');
      if (q.length < 2) { res.innerHTML = ''; return; }
      const trouves = groupes.filter(([c]) => sans(c.full_name).includes(q) || sans(c.email).includes(q) || (qt.length >= 3 && String(c.phone || '').replace(/\D/g, '').includes(qt))).slice(0, 8);
      res.innerHTML = trouves.length ? trouves.map(([c, l], i) => `<button type="button" class="fc-cli" data-i="${i}"><b>${e(c.full_name || c.email)}</b><small>${e(l.map((a) => a.name).join(', '))}</small></button>`).join('')
        : '<p class="hint" style="margin:6px 0 0">Aucun client trouvé.</p>';
      res.querySelectorAll('.fc-cli').forEach((b) => b.onclick = () => choisir(...trouves[+b.dataset.i]));
    });
    champ.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); const b = res.querySelector('.fc-cli'); if (b) b.click(); } });
    champ.focus();
  }
  function basculer(cle) {
    const i = selection.findIndex(x => x.cle === cle);
    if (i >= 0) selection.splice(i, 1);
    else {
      const el = element(cle);
      if (!el) return;
      selection.push({ cle, texte: el.texte });
    }
    garderSel(); panier();
    root.querySelectorAll(`.fc-ajout[data-cle="${cle}"]`).forEach(b => { const pris = i < 0; b.setAttribute('aria-pressed', String(pris)); b.textContent = pris ? '✓ Sur la feuille' : '+ Feuille'; b.setAttribute('aria-label', b.getAttribute('aria-label').replace(/^(Ajouter à|Retirer de)/, pris ? 'Retirer de' : 'Ajouter à')); });
  }

  function touches() {
    const m = mots(recherche);
    const items = data.troubles.filter(t => troublePour(t, animal) && (!m.length || correspond(texteFiche(t), m)));
    const zone = root.querySelector('#fcTouches');
    const groupes = ['locomoteur', 'visceral', 'autre'].map(type => [type, items.filter(t => t.type === type).sort((x, y) => x.nom.localeCompare(y.nom, 'fr'))]).filter(([, l]) => l.length);
    zone.innerHTML = groupes.length ? groupes.map(([type, l]) => `
      <div class="fc-groupe fc-g-${type}">
        <h3 class="fc-groupe-titre">${TYPES[type]} <span class="fc-groupe-nb">${l.length} trouble${l.length > 1 ? 's' : ''}</span></h3>
        <div class="fc-touches">${l.map(t => `<button type="button" class="fc-touche" data-id="${t.id}" aria-pressed="${t.id === ouverte}"><span class="fc-touche-ico" aria-hidden="true">${t.icone}</span><span class="fc-touche-nom">${e(t.nom)}${pathosTrouvees(t, m).slice(0, 3).map(p => `<span class="fc-touche-patho">→ ${e(court(p.nom))}</span>`).join('')}</span></button>`).join('')}</div>
      </div>`).join('') : '<p class="empty">Aucun trouble ne correspond.</p>';
    zone.querySelectorAll('.fc-touche').forEach(b => b.onclick = () => {
      ouverte = b.dataset.id;
      zone.querySelectorAll('.fc-touche').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.id === ouverte)));
      fiche(ouverte);
      const f = root.querySelector('#fcFiche');
      if (f.getBoundingClientRect().top > window.innerHeight * 0.6) f.scrollIntoView({ block: 'start', behavior: 'smooth' });
    });
  }

  function fiche(id) {
    const zone = root.querySelector('#fcFiche');
    const t = data.troubles.find(x => x.id === id);
    if (!t) { zone.innerHTML = `<p class="fc-aide fc-choisir">${animal === 'tous' ? 'Choisis un animal pour ne voir que ce qui lui convient, puis ' : `Seulement ce qui convient pour ${NOM[animal]}. `}${animal === 'tous' ? 'clique' : 'Clique'} sur un trouble pour voir sa fiche.</p>`; return; }
    const a = animal, tous = a === 'tous';
    const plantes = t.plantes.filter(p => plantePour(p, a));
    const eviter = tous ? [] : t.plantes.filter(p => caseEspece(p, a)[0] === 'non');
    const comp = t.complements.filter(c => !estProduit(c) && compPour(c, a));
    const prod = t.complements.filter(c => estProduit(c) && compPour(c, a));
    const vigilance = t.vigilance.filter(v => textePour(v, a));
    const regles = data.regles.filter(r => textePour(r, a));
    const pasPour = !troublePour(t, a);
    const pathos = pathosPour(t, a), trouvees = pathosTrouvees(t, mots(recherche));
    let num = 0;

    zone.innerHTML = `
      <div class="fc-nav no-print">
        <button type="button" class="btn btn-secondary btn-sm" data-act="print">Imprimer / PDF</button>
      </div>
      <article class="fc-fiche">
        <header class="fc-head">
          <span class="fc-ico" aria-hidden="true">${t.icone}</span>
          <div><span class="fc-tag fc-${t.type}">${TYPES[t.type]}</span><h2>${e(t.nom)}${tous || (t.especes && t.especes.length === 1) ? '' : ` <span class="fc-pour">pour ${NOM[a]}</span>`}</h2></div>
        </header>
        <p class="fc-intro">${e(t.resume)}</p>
        ${pathos.length ? `<div class="fc-pathos"><h3>Pathologies concernées</h3><ul>${pathos.map(p => `<li class="${trouvees.includes(p) ? 'fc-patho-trouvee' : ''}">${e(p.nom)}${tous ? ` <span class="fc-patho-esp">${p.especes.map(k => ESPECES.find(x => x[0] === k)[2]).join(' ')}</span>` : ''}</li>`).join('')}</ul></div>` : ''}

        ${pasPour ? `<p class="fc-vide">Cette fiche ne concerne pas ${NOM[a]}.</p>` : ''}

        ${plantes.length ? `<h3>${++num}. Plantes</h3>
        <div class="fc-tbl-wrap"><table class="fc-tbl fc-plantes">
          <thead><tr><th>Plante</th><th>À quoi ça sert</th>${tous ? ESPECES.map(([, l]) => `<th class="fc-esp">${l}</th>`).join('') : ''}<th>Précautions</th></tr></thead>
          <tbody>${plantes.map(p => {
            const veto = !tous && caseEspece(p, a)[0] === 'veto';
            return `<tr>
            <th scope="row" data-label="Plante"><span class="fc-nom-ligne">${e(p.nom)}${veto ? ' <span class="fc-badge">avec accord du véto</span>' : ''}</span>${btnPlante(t, p)}</th>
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
            <th scope="row" data-label="Complément"><span class="fc-nom-ligne">${e(c.nom)}</span>${btnAjout(t, c)}</th>
            <td data-label="À quoi ça sert">${e(c.interet)}</td>
            <td data-label="Remarque">${c.note ? e(c.note) : '—'}</td>
          </tr>`).join('')}</tbody>
        </table></div>` : ''}

        ${prod.length ? `<h3>${++num}. Produits du commerce</h3>
        <div class="fc-tbl-wrap"><table class="fc-tbl">
          <thead><tr><th>Produit</th><th>Marque</th>${tous ? '<th>Pour</th>' : ''}<th>Contenu et intérêt</th><th>Dose / remarque</th><th>Source</th></tr></thead>
          <tbody>${prod.map(c => { const p = produit(c); return `<tr>
            <th scope="row" data-label="Produit"><span class="fc-nom-ligne">${e(p.nom)}</span>${btnAjout(t, c)}</th>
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
    zone.querySelector('[data-act=print]').onclick = () => { zone.querySelector('.fc-regles').open = true; window.print(); };
    zone.querySelectorAll('.fc-ajout').forEach(b => b.onclick = () => basculer(b.dataset.cle));
  }

  page();
})();
