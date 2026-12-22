document.addEventListener('DOMContentLoaded', function () {
  initResourcesMenu();
  initPhotoGallery();
  initProcessScroller();
  initWhenTabs();
  initBurgerMenu();
  initZoneMap();
  initAccountLinks();
});

// Les boutons « Me connecter » pointent vers espace/connexion.html (« Prendre rendez-vous » mène à rendez-vous.html) (version publiée, reliée à Supabase).
// Sur le Mac d'Alexis (serveur local ou fichier ouvert directement), ils ouvrent l'espace de travail
// local « Espace client » (vrais dossiers Consultation/, génération des fiches).
function initAccountLinks() {
  var local = ['localhost', '127.0.0.1', '[::1]'].indexOf(location.hostname) !== -1;
  if (location.protocol !== 'file:' && !local) {
    return;
  }
  var cible = local ? '../Espace%20client/connexion.html' : 'http://localhost:8000/Espace%20client/connexion.html';
  document.querySelectorAll('a.nav-account, a.btn-account').forEach(function (a) {
    a.href = cible;
  });

}

function initZoneMap() {
  const el = document.getElementById('zone-map');
  // Leaflet is only loaded on pages that show the coverage map.
  if (!el || typeof L === 'undefined') {
    return;
  }

  const BASE = [43.6603, -1.3053]; // Saint-Vincent-de-Tyrosse
  const towns = [
    ['Saint-Vincent-de-Tyrosse', 43.6603, -1.3053],
    ['Capbreton', 43.642, -1.434],
    ['Hossegor', 43.664, -1.396],
    ['Seignosse', 43.69, -1.374],
    ['Soustons', 43.752, -1.328],
    ['Léon', 43.877, -1.302],
    ['Castets', 43.881, -1.146],
    ['Labenne', 43.596, -1.427],
    ['Tarnos', 43.541, -1.461],
    ['Bayonne', 43.4933, -1.4748],
    ['Anglet', 43.485, -1.514],
    ['Biarritz', 43.4832, -1.5586],
    ['Saint-Jean-de-Luz', 43.388, -1.6636],
    ['Hendaye', 43.359, -1.7746],
    ['Ustaritz', 43.396, -1.456],
    ['Cambo-les-Bains', 43.36, -1.403],
    ['Hasparren', 43.386, -1.305],
    ['Saint-Palais', 43.329, -1.033],
    ['Peyrehorade', 43.549, -1.115],
    ['Salies-de-Béarn', 43.475, -0.925],
    ['Orthez', 43.488, -0.772],
    ['Dax', 43.71, -1.053],
    ['Saint-Paul-lès-Dax', 43.726, -1.051],
    ['Pouillon', 43.604, -1.002],
    ['Tartas', 43.833, -0.807],
    ['Morcenx', 44.035, -0.913]
  ];

  // Set an initial view before adding any layers: Leaflet can only project
  // points once the map has a center/zoom, otherwise circle/marker layers
  // throw during creation.
  const map = L.map(el, {
    scrollWheelZoom: false,
    zoomSnap: 0.25,
    // On touch devices a one-finger drag would trap the page scroll, so pan
    // is disabled there; the +/- controls still allow zooming.
    dragging: !L.Browser.mobile
  }).setView(BASE, 9);

  // Fond de carte OpenStreetMap (gratuit, sans clé). Les couleurs sont adoucies en CSS
  // (#zone-map .leaflet-tile-pane) pour rester dans les tons du site.
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 18
  }).addTo(map);

  // 70 km coverage radius around Saint-Vincent-de-Tyrosse.
  const radius = L.circle(BASE, {
    radius: 70000,
    color: '#5A3A22',
    weight: 3,
    fillColor: '#8B5A2B',
    fillOpacity: 0.22
  }).addTo(map);

  // Principales villes : nom toujours affiché pour se repérer.
  const LABELS = ['Saint-Vincent-de-Tyrosse', 'Dax', 'Bayonne', 'Saint-Jean-de-Luz', 'Soustons', 'Peyrehorade', 'Orthez', 'Hasparren', 'Morcenx', 'Pau', 'Mont-de-Marsan', 'Oloron-Sainte-Marie', 'Saint-Jean-Pied-de-Port'];

  // Each served commune, coloured in the brand dark.
  towns.forEach(function (t) {
    L.circleMarker([t[1], t[2]], {
      radius: 6,
      color: '#FFFFFF',
      weight: 1.5,
      fillColor: '#3A2A1A',
      fillOpacity: 1
    })
      .addTo(map)
      .bindTooltip(t[0], LABELS.indexOf(t[0]) >= 0
        ? { permanent: true, direction: 'right', offset: [6, 0], className: 'zone-label' }
        : { direction: 'top', offset: [0, -4] });
  });


  // Cadrage serré sur les communes desservies (côté français) pour qu'on
  // reconnaisse les villes, plutôt que sur tout le cercle (océan, Espagne).
  map.fitBounds(L.latLngBounds(towns.map(function (t) { return [t[1], t[2]]; })), { padding: [24, 24] });
}

function initBurgerMenu() {
  const header = document.querySelector('.site-header');
  const toggle = header && header.querySelector('.nav-toggle');
  const nav = header && header.querySelector('.site-nav');
  if (!header || !toggle || !nav) {
    return;
  }

  function setOpen(open) {
    header.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  }

  toggle.addEventListener('click', function () {
    setOpen(!header.classList.contains('nav-open'));
  });

  // Close when a menu link is chosen
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) {
      setOpen(false);
    }
  });

  // Close on Escape or when clicking outside the header
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      setOpen(false);
    }
  });

  document.addEventListener('click', function (event) {
    if (header.classList.contains('nav-open') && !header.contains(event.target)) {
      setOpen(false);
    }
  });
}

function initWhenTabs() {
  const tabs = Array.from(document.querySelectorAll('.when-tab'));
  const panels = Array.from(document.querySelectorAll('.when-panel'));
  if (!tabs.length || !panels.length) {
    return;
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const target = tab.getAttribute('data-when-target');

      tabs.forEach(function (t) {
        const isActive = t === tab;
        t.classList.toggle('is-active', isActive);
        t.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      panels.forEach(function (panel) {
        const isActive = panel.getAttribute('data-when-panel') === target;
        panel.classList.toggle('is-active', isActive);
        panel.hidden = !isActive;
      });
    });
  });
}

function initProcessScroller() {
  const scroller = document.getElementById('process-scroller');
  if (!scroller || scroller.dataset.scrollerInit) {
    return;
  }
  scroller.dataset.scrollerInit = 'true';

  const steps = Array.from(scroller.querySelectorAll('.process-step'));
  const dots = Array.from(scroller.querySelectorAll('.process-dot'));
  let activeIndex = 0;
  let ticking = false;

  // Read live rather than cached: content above the scroller (e.g. the
  // "Quand consulter" tabs) can change height and shift this section,
  // so a cached position would drift out of sync with the real layout.
  function getScrollerTop() {
    return scroller.getBoundingClientRect().top + window.scrollY;
  }

  function getScrollableDistance() {
    return scroller.offsetHeight - window.innerHeight;
  }

  function setActive(index) {
    if (index === activeIndex) {
      return;
    }
    activeIndex = index;

    steps.forEach(function (step, i) {
      const isActive = i === index;
      step.classList.toggle('is-active', isActive);
      step.setAttribute('aria-hidden', isActive ? 'false' : 'true');
    });

    dots.forEach(function (dot, i) {
      dot.classList.toggle('is-filled', i <= index);
      if (i === index) {
        dot.setAttribute('aria-current', 'step');
      } else {
        dot.removeAttribute('aria-current');
      }
    });
  }

  function updateFromScroll() {
    ticking = false;
    const scrollableDistance = getScrollableDistance();

    if (scrollableDistance <= 0) {
      setActive(0);
      return;
    }

    const scrolled = window.scrollY - getScrollerTop();
    const progress = Math.min(1, Math.max(0, scrolled / scrollableDistance));
    const index = Math.min(steps.length - 1, Math.floor(progress * steps.length));
    setActive(index);
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateFromScroll);
    }
  }, { passive: true });

  window.addEventListener('resize', updateFromScroll);

  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () {
      const scrollableDistance = getScrollableDistance();
      // Aim for the middle of step i's scroll range so it lands solidly
      // on that step regardless of rounding.
      const stepCenter = scrollableDistance <= 0 ? 0 : scrollableDistance * (i + 0.5) / steps.length;
      window.scrollTo({ top: getScrollerTop() + stepCenter, behavior: 'smooth' });
    });
  });

  updateFromScroll();
}

// Menu « Ressources » : s'ouvre au survol (ordinateur) ou au toucher/clavier ; ferme en cliquant ailleurs ou avec Échap
function initResourcesMenu() {
  document.querySelectorAll('.nav-dropdown').forEach(function (dd) {
    var btn = dd.querySelector('.nav-drop-btn');
    function setOpen(open) {
      dd.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(!dd.classList.contains('open'));
    });
    document.addEventListener('click', function (e) {
      if (!dd.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
  });
}

// Page Photos : grande visionneuse (flèches, Échap, glisser sur téléphone)
function initPhotoGallery() {
  var gallery = document.querySelector('.photo-gallery');
  var box = document.getElementById('lightbox');
  if (!gallery || !box) return;
  var items = Array.prototype.slice.call(gallery.querySelectorAll('.photo-item'));
  var img = box.querySelector('img');
  var current = 0;
  var lastFocus = null;

  function show(i) {
    var list = items;
    current = (i + list.length) % list.length;
    var source = list[current].querySelector('img');
    img.src = source.src;
    img.alt = source.alt;
  }
  function open(item) {
    lastFocus = document.activeElement;
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    show(items.indexOf(item));
    box.querySelector('.lightbox-close').focus();
  }
  function close() {
    box.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  items.forEach(function (it) {
    it.querySelector('.photo-open').addEventListener('click', function () { open(it); });
  });
  box.querySelector('.lightbox-close').addEventListener('click', close);
  box.querySelector('.lightbox-prev').addEventListener('click', function () { show(current - 1); });
  box.querySelector('.lightbox-next').addEventListener('click', function () { show(current + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
  var startX = null;
  box.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
    startX = null;
  });
}
