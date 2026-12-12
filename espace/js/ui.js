// Petits utilitaires partagés par les pages de l'espace client.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const SPECIES = { cheval: ['Cheval / équidé', '🐴'], bovin: ['Bovin', '🐮'], chien: ['Chien', '🐶'], chat: ['Chat', '🐱'], nac: ['NAC', '🐰'], autre: ['Autre', '🐾'] };
const SEX = { femelle: 'Femelle', male: 'Mâle', hongre: 'Hongre', castre: 'Mâle castré' };
const STATUS = { requested: 'En attente de confirmation', confirmed: 'Confirmé', cancelled: 'Annulé', done: 'Effectué' };

const statusBadge = (s) => `<span class="status st-${s}">${STATUS[s] || s}</span>`;
const fmtDay = (iso) => new Date(iso).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
const fmtFull = (iso) => new Date(iso).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + ' à ' + fmtTime(iso);
// Date d'un RDV, sans heure quand elle n'est pas connue (consultations importées)
const rdvWhen = (r) => r.time_unknown ? new Date(r.starts_at).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : fmtFull(r.starts_at);
const fmtTime = (iso) => new Date(iso).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
const dateChip = (iso) => { const d = new Date(iso); return `<div class="date"><b>${d.getDate()}</b><span>${d.toLocaleDateString('fr-FR', { month: 'short' })}</span></div>`; };
const pad = (n) => String(n).padStart(2, '0');
const localDate = (iso) => { const d = new Date(iso); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const localTime = (iso) => { const d = new Date(iso); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const toIso = (date, time) => new Date(`${date}T${time || '09:00'}`).toISOString();
const animalAge = (a) => age(a.birth_date) || a.age_text || '';
const KINDS = { fiche: 'Fiche de consultation', ordonnance: 'Ordonnance', radio: 'Radio / imagerie', autre: 'Document' };
const fmtDate = (d) => d ? new Date(d.length === 10 ? d + 'T12:00' : d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '';

// Dossier d'un animal : ses rendez-vous (dates) et ses documents, du plus récent au plus ancien.
// opts.admin : affiche les boutons d'ajout / suppression de documents.
function dossierHtml(animal, rdvs, docs, opts = {}) {
  const mine = rdvs.filter((r) => r.animal_id === animal.id).sort((a, b) => b.starts_at.localeCompare(a.starts_at));
  const ds = docs.filter((d) => d.animal_id === animal.id);
  // Les fichiers rangés sur le disque (url) se gèrent dans le dossier Consultation, pas depuis l'espace
  const docLine = (d) => {
    const meta = `${esc(KINDS[d.kind] || 'Document')}${d.doc_date ? ' · ' + esc(fmtDate(d.doc_date)) : ''}`;
    const open = (label = 'Ouvrir') => `<button type="button" class="btn btn-secondary btn-sm" data-open-doc="${d.id}">${label}</button>`;
    let extra = '', actions = open();
    if (d.kind === 'fiche') extra = '<small class="verified">✓ Consultation vérifiée</small>';
    if (opts.admin && !d.url) actions += `<button type="button" class="btn btn-danger btn-sm" data-del-doc="${d.id}" aria-label="Supprimer ${esc(d.title)}">✕</button>`;
    return `<div class="item"><div class="date" style="font-size:22px;padding:8px 0">📄</div><div class="grow"><b>${esc(d.title)}</b><small>${meta}</small>${extra}</div>
      <div class="actions">${actions}</div></div>`;
  };
  // Conseils (plantes, compléments, produits) ajoutés par Alexane depuis ses Fiches conseils
  const cs = opts.conseils || [];
  const CAT = [['plante', 'Plantes'], ['complement', 'Compléments alimentaires'], ['produit', 'Produits du commerce']];
  const conseilLine = (c) => {
    const i = c.texte.indexOf(' : '), nom = i > 0 ? c.texte.slice(0, i) : c.texte, detail = i > 0 ? c.texte.slice(i + 3) : '';
    const meta = [c.trouble, c.added_on ? 'ajouté le ' + fmtDate(c.added_on) : ''].filter(Boolean).join(' · ');
    return `<div class="conseil"><div class="grow"><b>${esc(nom)}</b>${detail ? `<small class="conseil-detail">${esc(detail)}</small>` : ''}${meta ? `<small>${esc(meta)}</small>` : ''}</div>
      ${opts.admin ? `<button type="button" class="btn btn-danger btn-sm" data-del-conseil="${c.id}" data-animal="${animal.id}" aria-label="Retirer ${esc(nom)}">✕</button>` : ''}</div>`;
  };
  const conseilsHtml = `<h3 class="sub-title">${opts.admin ? 'Conseils' : 'Mes conseils'}</h3>
    ${cs.length ? CAT.map(([k, l]) => { const g = cs.filter((c) => c.categorie === k); return g.length ? `<p class="conseil-cat">${l}</p>${g.map(conseilLine).join('')}` : ''; }).join('')
      : `<p class="empty">${opts.admin ? 'Aucun conseil pour le moment. Ajoutez-en depuis l\'onglet Fiches conseils.' : 'Pas encore de conseils. Je les ajouterai ici après une séance.'}</p>`}`;
  if (opts.admin) return dossierSuivi();
  return `<div class="dossier-cols"><section class="dossier-col">${conseilsHtml}</section><section class="dossier-col">${dossierSuivi()}</section></div>`;

  function dossierSuivi() { return `<h3 class="sub-title">Rendez-vous</h3>
    ${mine.length ? mine.map((r) => `<div class="item">${dateChip(r.starts_at)}<div class="grow"><b>${esc(r.reason || 'Consultation')}</b><small>${esc(rdvWhen(r))}</small>${r.admin_note ? `<small style="color:var(--brown-dark)">💬 ${esc(r.admin_note)}</small>` : ''}<div style="margin-top:4px">${statusBadge(r.status)}</div></div>
      ${ds.filter((d) => d.appointment_id === r.id).map((d) => `<div class="actions"><button type="button" class="btn btn-secondary btn-sm" data-open-doc="${d.id}">📄 Fiche</button></div>`).join('')}</div>`).join('') : '<p class="empty">Aucun rendez-vous.</p>'}
    <h3 class="sub-title sub-title-row"><span>${opts.admin ? 'Documents' : 'Comptes rendus et documents'} ${opts.admin ? `<button type="button" class="btn btn-primary btn-sm" data-add-doc="${animal.id}" style="margin-left:8px">Ajouter</button>` : ''}</span></h3>
    ${ds.length ? ds.map(docLine).join('') : '<p class="empty">Aucun document pour le moment.</p>'}`; }
}

// Ouvre un document dans un nouvel onglet (lien signé Supabase ou fichier local)
async function openDocument(doc) {
  const w = window.open('', '_blank');
  try { const url = await API.documentUrl(doc); if (w) w.location = url; else location.href = url; }
  catch (e) { if (w) w.close(); toast(e.message); }
}

const age = (b) => { if (!b) return ''; const d = new Date(b), n = new Date(); let y = n.getFullYear() - d.getFullYear(); if (n < new Date(n.getFullYear(), d.getMonth(), d.getDate())) y--; return y < 1 ? 'moins d\'un an' : y + ' an' + (y > 1 ? 's' : ''); };

function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg; document.body.append(t); setTimeout(() => t.remove(), 2600); }

function showMsg(el, text, kind = 'err') { el.className = 'msg ' + kind; el.textContent = text; el.hidden = !text; }

// Ouvre une fenêtre avec un formulaire. onSubmit(FormData) peut renvoyer une promesse ;
// en cas d'erreur, le message s'affiche dans la fenêtre au lieu de la fermer.
function openModal(title, bodyHtml, onSubmit, submitLabel = 'Enregistrer') {
  const bg = document.createElement('div');
  bg.className = 'modal-bg';
  bg.innerHTML = `<form class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}"><h2>${esc(title)}</h2><div class="msg" hidden></div>${bodyHtml}
    <div class="form-actions"><button type="button" class="btn btn-secondary" data-close>${onSubmit ? 'Annuler' : 'Fermer'}</button>${onSubmit ? `<button class="btn btn-primary">${esc(submitLabel)}</button>` : ''}</div></form>`;
  document.body.append(bg);
  const form = $('form', bg);
  const close = () => { bg.remove(); document.removeEventListener('keydown', onKey); };
  const onKey = (e) => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  bg.addEventListener('click', (e) => { if (e.target === bg || e.target.closest('[data-close]')) close(); });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!onSubmit) return close();
    const btn = $('button.btn-primary', form); btn.disabled = true;
    try { await onSubmit(new FormData(form), form); close(); }
    catch (err) { showMsg($('.msg', form), err.message); btn.disabled = false; }
  });
  const first = $('input:not([type=hidden]),select,textarea', form); if (first) first.focus();
  return { form, close };
}

function demoBanner() {
  if (!API.demo) return;
  const b = document.createElement('div');
  b.className = 'demo-banner';
  b.innerHTML = 'Mode démo : les données restent dans ce navigateur. <button class="link-btn" id="demoReset">Réinitialiser la démo</button>';
  document.body.prepend(b);
  $('#demoReset').onclick = () => { API.reset(); location.href = 'connexion.html'; };
}

function animalOptions(list, selected) {
  return list.map((a) => `<option value="${a.id}" ${a.id === selected ? 'selected' : ''}>${esc(a.name)} (${SPECIES[a.species]?.[0] || a.species})</option>`).join('');
}

function animalFields(a = {}) {
  return `<div class="field"><label for="an-name">Nom de l'animal *</label><input class="inp" id="an-name" name="name" required value="${esc(a.name)}"></div>
  <div class="row2"><div class="field"><label for="an-sp">Espèce *</label><select class="inp" id="an-sp" name="species">${Object.entries(SPECIES).map(([k, [l]]) => `<option value="${k}" ${a.species === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
  <div class="field"><label for="an-sex">Sexe</label><select class="inp" id="an-sex" name="sex"><option value="">Non précisé</option>${Object.entries(SEX).map(([k, l]) => `<option value="${k}" ${a.sex === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div></div>
  <div class="row2"><div class="field"><label for="an-br">Race</label><input class="inp" id="an-br" name="breed" value="${esc(a.breed)}"></div>
  <div class="field"><label for="an-bd">Date de naissance</label><input class="inp" id="an-bd" type="date" name="birth_date" value="${esc(a.birth_date)}"></div></div>
  <div class="field"><label for="an-age">Ou âge approximatif</label><input class="inp" id="an-age" name="age_text" placeholder="Ex. : environ 2 ans" value="${esc(a.age_text)}"></div>
  <div class="field"><label for="an-no">Informations utiles</label><textarea class="inp" id="an-no" name="notes" placeholder="Antécédents, traitements, comportement…">${esc(a.notes)}</textarea></div>`;
}
function readAnimal(fd) {
  return { name: fd.get('name').trim(), species: fd.get('species'), sex: fd.get('sex') || null, breed: fd.get('breed').trim() || null, birth_date: fd.get('birth_date') || null, age_text: fd.get('age_text').trim() || null, notes: fd.get('notes').trim() || null };
}

// Onglets accessibles : boutons [role=tab][data-tab] et sections [data-panel]
function initTabs(onChange) {
  const tabs = $$('[role=tab]');
  function select(name, push = true) {
    if (!tabs.some((t) => t.dataset.tab === name)) name = tabs[0].dataset.tab;
    tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.tab === name)));
    $$('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== name; });
    if (push) history.replaceState(null, '', '#' + name);
    onChange && onChange(name);
  }
  tabs.forEach((t) => t.addEventListener('click', () => select(t.dataset.tab)));
  select(location.hash.slice(1), false);
  window.addEventListener('hashchange', () => select(location.hash.slice(1), false));
  return select;
}

// Photo d'animal : réduite dans le navigateur avant l'envoi (800 px de côté au plus, JPEG)
async function reduireImage(file, max = 800) {
  if (!file || !/^image\//.test(file.type || 'image/')) throw new Error('Choisissez une image (JPEG, PNG…).');
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('Format de photo non reconnu : choisissez une photo JPEG ou PNG.')); i.src = url; });
    const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return await new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error('Impossible de préparer la photo.'))), 'image/jpeg', 0.85));
  } finally { URL.revokeObjectURL(url); }
}

// Vignette ronde : la photo si elle existe, sinon l'emoji de l'espèce
function animalThumb(a, url, cls = 'emo') {
  return url ? `<div class="${cls} has-photo"><img src="${esc(url)}" alt="Photo de ${esc(a.name)}"></div>` : `<div class="${cls}">${SPECIES[a.species]?.[1] || '🐾'}</div>`;
}

// Cadrage d'une photo dans un cercle : on la fait glisser et on zoome, puis on obtient un carré JPEG.
// conteneur : l'élément où afficher l'outil ; autre() : appelé (pendant le clic) pour choisir une autre photo.
// Renvoie une promesse : le Blob cadré, ou null si on abandonne.
function cadrerPhoto(file, conteneur, autre, sortie = 600) {
  return new Promise((resolve, reject) => {
    if (!file || !/^image\//.test(file.type || 'image/')) return reject(new Error('Choisissez une image (JPEG, PNG…).'));
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Format de photo non reconnu : choisissez une photo JPEG ou PNG.')); };
    img.onload = () => {
      const S = Math.min(260, Math.max(180, conteneur.clientWidth - 8));
      const W = img.naturalWidth, H = img.naturalHeight;
      const base = S / Math.min(W, H);
      let zoom = 1, x = 0, y = 0;
      conteneur.innerHTML = `<div class="cadrage">
        <div class="cadrage-cercle" tabindex="0" role="img" aria-label="Photo à cadrer : faites-la glisser pour la placer" style="width:${S}px;height:${S}px"><img alt="" draggable="false"></div>
        <div class="cadrage-zoom"><span aria-hidden="true">−</span><input type="range" min="1" max="4" step="0.01" value="1" aria-label="Zoom"><span aria-hidden="true">+</span></div>
        <p class="hint" style="margin:0">Faites glisser la photo pour la placer dans le cercle.</p>
        <div class="cadrage-btns"><button type="button" class="btn btn-primary btn-sm" data-cadre-ok>Valider le cadrage</button><button type="button" class="link-btn" data-cadre-autre>Choisir une autre photo</button></div>
      </div>`;
      const cercle = conteneur.querySelector('.cadrage-cercle'), im = cercle.querySelector('img'), range = conteneur.querySelector('input[type=range]');
      im.src = url;
      const ech = () => base * zoom;
      const borner = () => {
        x = Math.min(0, Math.max(S - W * ech(), x));
        y = Math.min(0, Math.max(S - H * ech(), y));
      };
      const dessiner = () => { borner(); im.style.width = `${W * ech()}px`; im.style.height = `${H * ech()}px`; im.style.transform = `translate(${x}px, ${y}px)`; };
      x = (S - W * base) / 2; y = (S - H * base) / 2; dessiner();
      // Zoom autour du centre du cercle
      const zoomer = (z) => {
        const cx = (S / 2 - x) / ech(), cy = (S / 2 - y) / ech();
        zoom = Math.min(4, Math.max(1, z));
        x = S / 2 - cx * ech(); y = S / 2 - cy * ech();
        range.value = zoom; dessiner();
      };
      range.addEventListener('input', () => zoomer(+range.value));
      cercle.addEventListener('wheel', (e) => { e.preventDefault(); zoomer(zoom * (e.deltaY < 0 ? 1.08 : 1 / 1.08)); }, { passive: false });
      // Glisser à la souris ou au doigt
      let depart = null;
      cercle.addEventListener('pointerdown', (e) => { depart = { px: e.clientX, py: e.clientY, x, y }; cercle.setPointerCapture(e.pointerId); cercle.classList.add('saisi'); });
      cercle.addEventListener('pointermove', (e) => { if (!depart) return; x = depart.x + e.clientX - depart.px; y = depart.y + e.clientY - depart.py; dessiner(); });
      const lacher = () => { depart = null; cercle.classList.remove('saisi'); };
      cercle.addEventListener('pointerup', lacher); cercle.addEventListener('pointercancel', lacher);
      // Clavier : flèches pour déplacer, + et − pour zoomer
      cercle.addEventListener('keydown', (e) => {
        const pas = e.shiftKey ? 30 : 8;
        const k = { ArrowLeft: [pas, 0], ArrowRight: [-pas, 0], ArrowUp: [0, pas], ArrowDown: [0, -pas] }[e.key];
        if (k) { e.preventDefault(); x += k[0]; y += k[1]; dessiner(); }
        else if (e.key === '+' || e.key === '=') { e.preventDefault(); zoomer(zoom + 0.1); }
        else if (e.key === '-') { e.preventDefault(); zoomer(zoom - 0.1); }
      });
      conteneur.querySelector('[data-cadre-autre]').onclick = () => { URL.revokeObjectURL(url); conteneur.innerHTML = ''; autre(); resolve(null); };
      conteneur.querySelector('[data-cadre-ok]').onclick = () => {
        const c = document.createElement('canvas'); c.width = c.height = sortie;
        const cote = S / ech();
        c.getContext('2d').drawImage(img, -x / ech(), -y / ech(), cote, cote, 0, 0, sortie, sortie);
        c.toBlob((b) => { URL.revokeObjectURL(url); conteneur.innerHTML = ''; b ? resolve(b) : reject(new Error('Impossible de préparer la photo.')); }, 'image/jpeg', 0.88);
      };
      cercle.focus();
    };
    img.src = url;
  });
}

// Prénom et nom d'un profil : les colonnes si elles sont remplies, sinon le nom complet coupé au premier espace
function prenomNom(p = {}) {
  if (p.first_name || p.last_name) return { prenom: p.first_name || '', nom: p.last_name || '' };
  const t = String(p.full_name || '').trim(); const i = t.indexOf(' ');
  return i < 0 ? { prenom: t, nom: '' } : { prenom: t.slice(0, i), nom: t.slice(i + 1) };
}
const nomComplet = (prenom, nom) => `${(prenom || '').trim()} ${(nom || '').trim()}`.trim();

// Téléphone français toujours au format « 06 51 45 03 05 » (+33 6… devient 06…) ; un numéro étranger reste tel quel
function fmtTel(t) {
  const brut = String(t || '').trim(); if (!brut) return '';
  let d = brut.replace(/\D/g, '');
  if (d.length === 11 && d.startsWith('33')) d = '0' + d.slice(2);
  else if (d.length === 13 && d.startsWith('0033')) d = '0' + d.slice(4);
  return d.length === 10 && d.startsWith('0') ? d.replace(/(\d{2})(?=\d)/g, '$1 ') : brut;
}
