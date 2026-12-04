// Page « Prendre rendez-vous » : calendrier des créneaux libres, puis formulaire.
// Visiteur : le formulaire crée son compte et garde la demande ; elle est créée par la base
// quand il confirme son email (voir Espace client/supabase/schema-4-reservation-en-ligne.sql).
// Client connecté : la demande part tout de suite.
(function () {

  // Téléphone français au format « 06 51 45 03 05 » ; un numéro étranger reste tel quel
  function fmtTel(t) {
    const brut = String(t || '').trim(); if (!brut) return '';
    let d = brut.replace(/\D/g, '');
    if (d.length === 11 && d.startsWith('33')) d = '0' + d.slice(2);
    else if (d.length === 13 && d.startsWith('0033')) d = '0' + d.slice(4);
    return d.length === 10 && d.startsWith('0') ? d.replace(/(\d{2})(?=\d)/g, '$1 ') : brut;
  }
  'use strict';

  var cfg = window.ESPACE_CONFIG || {};
  var grille = document.getElementById('rdvGrille');
  if (!grille) return;

  var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  var JOURS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
  var MOMENTS = [
    { id: 'matin', label: 'Matin', heure: '09:00' },
    { id: 'apres-midi', label: 'Après-midi', heure: '14:00' },
    { id: 'fin', label: 'Fin de journée', heure: '17:30' }
  ];
  var ESPECES = [['cheval', 'Cheval / équidé'], ['bovin', 'Bovin'], ['chien', 'Chien'], ['chat', 'Chat'], ['nac', 'NAC'], ['autre', 'Autre']];
  var HORIZON_JOURS = 90;

  var sb = (window.supabase && cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY)
    ? window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY) : null;

  var etat = {
    curseur: debutMois(new Date()),
    pris: {},        // 'AAAA-MM-JJ' -> { matin: true, ... }
    bloques: {},     // 'AAAA-MM-JJ' -> true
    jour: null,
    moment: null,
    session: null,
    animaux: [],
    profil: null,
    connexion: false, // formulaire en mode « J'ai déjà un compte »
    pret: false        // créneaux chargés
  };

  function debutMois(d) { return new Date(d.getFullYear(), d.getMonth(), 1); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function demain() { var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + 1); return d; }
  function limite() { var d = demain(); d.setDate(d.getDate() + HORIZON_JOURS); return d; }
  function el(tag, attrs, texte) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'class') e.className = attrs[k];
      else if (k.indexOf('data-') === 0 || k.indexOf('aria-') === 0 || k === 'for' || k === 'type' || k === 'name') e.setAttribute(k, attrs[k]);
      else e[k] = attrs[k];
    });
    if (texte != null) e.textContent = texte;
    return e;
  }
  function jourLong(j) {
    var d = new Date(j + 'T12:00');
    var t = d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
    return t.charAt(0).toUpperCase() + t.slice(1);
  }
  function libreLe(j) {
    if (etat.bloques[j]) return [];
    var pris = etat.pris[j] || {};
    return MOMENTS.filter(function (m) { return !pris[m.id]; });
  }

  // ---------- Données ----------
  function charger() {
    if (!sb) { afficherSansConnexion(); return Promise.resolve(); }
    var d1 = iso(demain()), d2 = iso(limite());
    return Promise.all([
      sb.rpc('creneaux_pris', { debut: d1, fin: d2 }),
      sb.from('blocked_days').select('day').gte('day', d1).lte('day', d2),
      sb.auth.getSession()
    ]).then(function (r) {
      etat.pris = {}; etat.bloques = {};
      (r[0].data || []).forEach(function (x) { (etat.pris[x.jour] = etat.pris[x.jour] || {})[x.moment] = true; });
      (r[1].data || []).forEach(function (x) { etat.bloques[x.day] = true; });
      etat.session = r[2].data && r[2].data.session;
      if (r[0].error || r[1].error) console.warn('Réservation :', (r[0].error || r[1].error).message);
      if (etat.session) {
        return Promise.all([
          sb.from('profiles').select('full_name,address,is_admin').eq('id', etat.session.user.id).maybeSingle(),
          sb.from('animals').select('id,name,species').order('name')
        ]).then(function (p) { etat.profil = p[0].data; etat.animaux = p[1].data || []; });
      }
    });
  }

  function afficherSansConnexion() {
    document.getElementById('rdvAide').textContent = 'La réservation en ligne n’est pas disponible pour le moment : appelez-moi ou écrivez-moi, je vous réponds rapidement.';
  }

  // ---------- Calendrier ----------
  function dessinerCalendrier() {
    var c = etat.curseur, y = c.getFullYear(), m = c.getMonth();
    document.getElementById('rdvTitre').textContent = MOIS[m].charAt(0).toUpperCase() + MOIS[m].slice(1) + ' ' + y;
    var min = demain(), max = limite();
    document.querySelector('[data-rdv-nav="-1"]').disabled = debutMois(min) >= c;
    document.querySelector('[data-rdv-nav="1"]').disabled = debutMois(max) <= c;

    grille.textContent = '';
    JOURS.forEach(function (j) { grille.appendChild(el('span', { class: 'rdv-head' }, j)); });
    var premier = new Date(y, m, 1), decalage = (premier.getDay() + 6) % 7;
    for (var k = 0; k < decalage; k++) grille.appendChild(el('span', { class: 'rdv-vide' }));
    var nb = new Date(y, m + 1, 0).getDate();
    for (var n = 1; n <= nb; n++) {
      var d = new Date(y, m, n), j = iso(d);
      var dimanche = d.getDay() === 0;
      var dansPeriode = d >= min && d < max;
      var libres = dansPeriode && !dimanche ? libreLe(j) : [];
      var b = el('button', { type: 'button', class: 'rdv-day' + (libres.length ? ' libre' : ' ferme') + (etat.jour === j ? ' choisi' : '') }, String(n));
      b.setAttribute('data-jour', j);
      if (!libres.length) {
        b.disabled = true;
        b.setAttribute('aria-label', jourLong(j) + ' : indisponible');
      } else {
        b.setAttribute('aria-label', jourLong(j) + ' : ' + libres.length + ' créneau' + (libres.length > 1 ? 'x' : '') + ' libre' + (libres.length > 1 ? 's' : ''));
      }
      grille.appendChild(b);
    }
  }

  function choisirJour(j) {
    etat.jour = j; etat.moment = null;
    dessinerCalendrier();
    document.getElementById('rdvAide').textContent = jourLong(j) + ' : choisissez un moment.';
    var box = document.getElementById('rdvMoments');
    box.textContent = '';
    libreLe(j).forEach(function (mo) {
      var b = el('button', { type: 'button', class: 'rdv-moment' }, mo.label);
      b.setAttribute('data-moment', mo.id);
      box.appendChild(b);
    });
    document.getElementById('rdvForm').hidden = true;
    document.getElementById('rdvFin').hidden = true;
    // Sur téléphone, le panneau est sous le calendrier : on y descend
    if (window.innerWidth <= 960) document.getElementById('rdvPanneau').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function choisirMoment(id) {
    etat.moment = id;
    Array.prototype.forEach.call(document.querySelectorAll('.rdv-moment'), function (b) {
      b.classList.toggle('choisi', b.getAttribute('data-moment') === id);
    });
    dessinerFormulaire();
  }

  // ---------- Formulaire ----------
  function champ(form, label, input, aide) {
    var f = el('div', { class: 'rdv-field' });
    var l = el('label', { for: input.id }, label);
    f.appendChild(l); f.appendChild(input);
    if (aide) f.appendChild(el('span', { class: 'rdv-aide' }, aide));
    form.appendChild(f);
    return input;
  }
  function input(id, name, type, attrs) {
    var i = el('input', { class: 'rdv-input', type: type || 'text', name: name });
    i.id = id;
    Object.keys(attrs || {}).forEach(function (k) { i.setAttribute(k, attrs[k]); });
    return i;
  }
  function selectEspece(id) {
    var s = el('select', { class: 'rdv-input', name: 'espece' }); s.id = id;
    ESPECES.forEach(function (e) { s.appendChild(el('option', { value: e[0] }, e[1])); });
    return s;
  }

  function dessinerFormulaire() {
    var form = document.getElementById('rdvForm');
    form.textContent = '';
    form.hidden = false;
    var mo = MOMENTS.filter(function (x) { return x.id === etat.moment; })[0];
    form.appendChild(el('p', { class: 'rdv-step' }, '2 · Votre demande'));
    form.appendChild(el('p', { class: 'rdv-recap' }, jourLong(etat.jour) + ', ' + mo.label.toLowerCase()));
    form.appendChild(el('div', { class: 'rdv-msg', hidden: true }));

    var connecte = !!etat.session;
    if (connecte && etat.profil && etat.profil.is_admin) {
      form.appendChild(el('p', { class: 'rdv-hint' }, 'Vous êtes connectée en administratrice : ajoutez les rendez-vous depuis votre espace de gestion.'));
      return;
    }

    // Animal
    if (connecte && etat.animaux.length) {
      var s = el('select', { class: 'rdv-input', name: 'animal_id' }); s.id = 'rdvAnimal';
      etat.animaux.forEach(function (a) { s.appendChild(el('option', { value: a.id }, a.name)); });
      s.appendChild(el('option', { value: '' }, '+ Un autre animal'));
      champ(form, 'Animal *', s);
      var nouveau = el('div', { class: 'rdv-row', hidden: true });
      form.appendChild(nouveau);
      champ(nouveau, 'Nom de l’animal *', input('rdvNom', 'animal_nom'));
      champ(nouveau, 'Espèce', selectEspece('rdvEspece'));
      s.addEventListener('change', function () { nouveau.hidden = !!s.value; });
    } else {
      var ligne = el('div', { class: 'rdv-row' });
      form.appendChild(ligne);
      champ(ligne, 'Nom de l’animal *', input('rdvNom', 'animal_nom', 'text', { required: '', maxlength: '60' }));
      champ(ligne, 'Espèce', selectEspece('rdvEspece'));
    }
    champ(form, 'Motif *', input('rdvMotif', 'motif', 'text', { required: '', maxlength: '200', placeholder: 'Boiterie, suivi, après une chute…' }));
    var lieu = champ(form, 'Lieu de la consultation *', input('rdvLieu', 'lieu', 'text', { required: '', maxlength: '200', placeholder: 'Écurie, ferme ou domicile + commune' }));
    if (etat.profil && etat.profil.address) lieu.value = etat.profil.address;
    var prec = el('textarea', { class: 'rdv-input', name: 'precisions' }); prec.id = 'rdvPrec'; prec.setAttribute('maxlength', '1000');
    prec.placeholder = 'Disponibilités, accès, comportement de l’animal…';
    champ(form, 'Précisions', prec);

    if (!connecte) {
      form.appendChild(el('p', { class: 'rdv-step' }, etat.connexion ? '3 · Connexion à votre espace' : '3 · Votre compte'));
      var bascule = el('button', { type: 'button', class: 'rdv-lien' },
        etat.connexion ? 'Pas encore de compte ? En créer un' : 'J’ai déjà un compte');
      bascule.setAttribute('data-bascule', '1');
      form.appendChild(bascule);
      if (etat.connexion) {
        champ(form, 'Email *', input('rdvEmail', 'email', 'email', { required: '', autocomplete: 'email' }));
        champ(form, 'Mot de passe *', input('rdvMdp', 'password', 'password', { required: '', autocomplete: 'current-password' }));
      } else {
        var id1 = el('div', { class: 'rdv-row' }); form.appendChild(id1);
        champ(id1, 'Prénom *', input('rdvPrenom', 'prenom', 'text', { required: '', autocomplete: 'given-name', maxlength: '60' }));
        champ(id1, 'Nom *', input('rdvNomFamille', 'nom', 'text', { required: '', autocomplete: 'family-name', maxlength: '60' }));
        var id2 = el('div', { class: 'rdv-row' }); form.appendChild(id2);
        champ(id2, 'Email *', input('rdvEmail', 'email', 'email', { required: '', autocomplete: 'email' }));
        champ(id2, 'Téléphone', input('rdvTel', 'telephone', 'tel', { autocomplete: 'tel' }));
        champ(form, 'Mot de passe *', input('rdvMdp', 'password', 'password', { required: '', minlength: '8', autocomplete: 'new-password' }),
          '8 caractères minimum. Il vous servira à suivre vos rendez-vous et les fiches de vos animaux.');
        var c = el('label', { class: 'rdv-consent' });
        var cb = el('input', { type: 'checkbox', name: 'consent' }); cb.required = true;
        c.appendChild(cb);
        c.appendChild(document.createTextNode(' J’accepte que mes coordonnées et celles de mes animaux soient conservées pour le suivi de mes rendez-vous.'));
        form.appendChild(c);
      }
    }
    form.appendChild(el('button', { type: 'submit', class: 'btn btn-primary rdv-submit' },
      connecte || etat.connexion ? 'Envoyer ma demande' : 'Créer mon compte et envoyer ma demande'));
    var premier = form.querySelector('input, select');
    if (premier && window.innerWidth > 960) premier.focus();
  }

  function message(texte, ok) {
    var m = document.querySelector('#rdvForm .rdv-msg');
    m.textContent = texte; m.hidden = !texte;
    m.className = 'rdv-msg' + (ok ? ' ok' : '');
    if (texte) m.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function traduire(err) {
    var t = (err && err.message) || String(err);
    if (/Invalid login credentials/i.test(t)) return 'Email ou mot de passe incorrect.';
    if (/Email not confirmed/i.test(t)) return 'Votre email n’est pas encore confirmé : cliquez d’abord sur le lien reçu par email.';
    if (/Password should be at least/i.test(t)) return 'Le mot de passe est trop court.';
    if (/rate limit|too many/i.test(t)) return 'Trop de tentatives : réessayez dans quelques minutes.';
    if (/signups? not allowed|Signups not allowed/i.test(t)) return 'Les inscriptions en ligne sont fermées pour le moment : appelez-moi au 07 81 78 78 30.';
    return 'Une erreur est survenue : ' + t;
  }

  function startsAt() {
    var mo = MOMENTS.filter(function (x) { return x.id === etat.moment; })[0];
    return new Date(etat.jour + 'T' + mo.heure).toISOString();
  }

  function envoyer(e) {
    e.preventDefault();
    var form = e.target;
    if (!form.checkValidity()) {
      var bad = form.querySelector(':invalid');
      message(bad.type === 'checkbox' ? 'Merci de cocher la case de consentement.'
        : 'Vérifiez le champ « ' + (form.querySelector('label[for="' + bad.id + '"]') || { textContent: bad.name }).textContent.replace(' *', '') + ' ».');
      bad.focus();
      return;
    }
    var v = function (n) { var x = form.elements[n]; return x ? String(x.value || '').trim() : ''; };
    var bouton = form.querySelector('.rdv-submit');
    bouton.disabled = true; message('');
    var fini = function () { bouton.disabled = false; };

    var demande = {
      jour: etat.jour, moment: etat.moment,
      animal: { nom: v('animal_nom'), espece: v('espece') || 'autre' },
      motif: v('motif'), lieu: v('lieu'), precisions: v('precisions')
    };

    if (etat.session || etat.connexion) {
      var suite = etat.session ? Promise.resolve()
        : sb.auth.signInWithPassword({ email: v('email').toLowerCase(), password: v('password') }).then(function (r) {
          if (r.error) throw r.error;
          etat.session = r.data.session;
          return sb.from('animals').select('id,name,species').then(function (a) { etat.animaux = a.data || []; });
        });
      suite.then(function () { return envoyerConnecte(form, demande); })
        .then(function () { termine(true); })
        .catch(function (err) { message(traduire(err)); })
        .then(fini);
      return;
    }

    sb.auth.signUp({
      email: v('email').toLowerCase(),
      password: form.elements.password.value,
      options: {
        data: { full_name: (v('prenom') + ' ' + v('nom')).trim(), first_name: v('prenom'), last_name: v('nom'), phone: fmtTel(v('telephone')) || null, demande: demande },
        emailRedirectTo: new URL('espace/index.html', location.href).href
      }
    }).then(function (r) {
      if (r.error) throw r.error;
      var u = r.data && r.data.user;
      // Adresse déjà utilisée : Supabase ne crée rien et ne le dit pas, par sécurité
      if (u && Array.isArray(u.identities) && u.identities.length === 0) {
        etat.connexion = true;
        dessinerFormulaire();
        message('Un compte existe déjà avec cette adresse : connectez-vous pour envoyer votre demande.');
        return;
      }
      termine(!!(r.data && r.data.session));
    }).catch(function (err) { message(traduire(err)); }).then(fini);
  }

  function envoyerConnecte(form, demande) {
    var choix = form.elements.animal_id ? form.elements.animal_id.value : '';
    var animal = choix ? Promise.resolve(choix)
      : (function () {
        if (!demande.animal.nom) throw new Error('Indiquez le nom de l’animal.');
        var deja = etat.animaux.filter(function (a) { return a.name.toLowerCase() === demande.animal.nom.toLowerCase(); })[0];
        if (deja) return Promise.resolve(deja.id);
        return sb.from('animals').insert({ name: demande.animal.nom, species: demande.animal.espece }).select('id').single()
          .then(function (r) { if (r.error) throw r.error; return r.data.id; });
      })();
    return animal.then(function (id) {
      return sb.from('appointments').insert({
        animal_id: id, starts_at: startsAt(), location: demande.lieu || null,
        reason: demande.motif || null, client_note: demande.precisions || null
      }).then(function (r) { if (r.error) throw r.error; });
    });
  }

  function termine(directe) {
    document.getElementById('rdvForm').hidden = true;
    document.getElementById('rdvMoments').textContent = '';
    document.getElementById('rdvAide').textContent = '';
    var fin = document.getElementById('rdvFin');
    fin.textContent = '';
    fin.hidden = false;
    if (directe) {
      fin.appendChild(el('h3', {}, 'Demande envoyée'));
      fin.appendChild(el('p', {}, 'Je reviens vers vous rapidement pour confirmer le créneau. Vous suivez votre demande dans votre espace.'));
      var a = el('a', { class: 'btn btn-primary', href: 'espace/index.html' }, 'Voir mon espace');
      fin.appendChild(a);
    } else {
      fin.appendChild(el('h3', {}, 'Presque fini : confirmez votre adresse'));
      fin.appendChild(el('p', {}, 'Je vous ai envoyé un email. Cliquez sur « Confirmer mon adresse » : votre demande me parviendra à ce moment-là, et vous arriverez dans votre espace.'));
      fin.appendChild(el('p', { class: 'rdv-aide' }, 'Rien reçu ? Regardez dans les courriers indésirables.'));
    }
    fin.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  // ---------- Événements ----------
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-rdv-nav],[data-jour],[data-moment],[data-bascule]');
    if (!t) return;
    if (t.hasAttribute('data-rdv-nav')) {
      etat.curseur = new Date(etat.curseur.getFullYear(), etat.curseur.getMonth() + Number(t.getAttribute('data-rdv-nav')), 1);
      dessinerCalendrier();
    } else if (t.hasAttribute('data-jour')) { if (etat.pret) choisirJour(t.getAttribute('data-jour')); }
    else if (t.hasAttribute('data-moment')) choisirMoment(t.getAttribute('data-moment'));
    else if (t.hasAttribute('data-bascule')) { etat.connexion = !etat.connexion; dessinerFormulaire(); }
  });
  document.getElementById('rdvForm').addEventListener('submit', envoyer);

  // Premier mois proposé : celui de demain
  etat.curseur = debutMois(demain());
  dessinerCalendrier();
  document.getElementById('rdvAide').textContent = 'Chargement des disponibilités…';
  charger().then(function () {
    etat.pret = true;
    if (sb) document.getElementById('rdvAide').textContent = 'Cliquez sur un jour du calendrier.';
    dessinerCalendrier();
  }).catch(function (err) {
    console.warn(err);
    afficherSansConnexion();
    dessinerCalendrier();
  });
})();
