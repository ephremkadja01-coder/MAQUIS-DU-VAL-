/* ══════════════════════════════════════════════════════════════
   MAQUIS DU VAL — script.js
   ══════════════════════════════════════════════════════════════ */

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📸  CONFIGURATION DES IMAGES — MODIFIEZ ICI UNIQUEMENT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   INSTRUCTIONS :
   ─────────────
   1. Placez vos photos dans un dossier "images/" à côté de index.html
   2. Pour chaque plat, remplacez la valeur entre guillemets par
      le nom exact de votre fichier (ex: "images/mon-plat.jpeg")
   3. Si vous n'avez pas encore la photo d'un plat, laissez ""
      → un placeholder doré s'affichera automatiquement
   4. Les noms de fichiers sont sensibles à la casse :
      "Sauce-Graine.jpeg" ≠ "sauce-graine.jpeg"

   EXEMPLE :
      'sauce-graine'  : 'images/sauce-graine.jpeg',   ✅ avec photo
      'alloco'        : '',                             ⏳ sans photo encore
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const IMAGES = {
  /* ── SOUPES & SAUCES ── */
  'sauce-graine'               : 'images/sauce graine.jpeg',
  'gouagouassou'               : 'images/sauce graine et djouble.jpeg',
  'kpala'                      : 'images/sauce feuille avec riz.jpeg',
  'sauce-arachide'             : 'images/sauce claire ou arachide.jpeg',
  'sauce-dah'                  : 'images/sauce feuille avec riz.jpeg',
  'soupe-legumes'              : 'images/attieke avec soupe.jpeg',

  /* ── GRILLADES ── */
  'poulet-braise'              : 'images/grillade de poulet.jpeg',
  'capitaine-braise'           : 'images/Le poisson et l attieke.jpeg',
  'carpe-braisee'              : 'images/poisson sol.jpeg',
  'tilapia-braise'             : 'images/alloco et poisson.jpeg',
  'brochettes-boeuf'           : 'images/grillade et attieke.jpeg',
  'poulet-yassa'               : 'images/grillade de poulet.jpeg',

  /* ── PLATS SIGNATURES ── */
  'kedjenou-poulet'            : 'images/sauce graine et djouble.jpeg',
  'kedjenou-queue-boeuf'       : 'images/sauce graine et foutou.jpeg',
  'foutou-banane-sauce-graine' : 'images/sauce graine et foutou.jpeg',
  'kabato'                     : 'images/sauce graine et foutou.jpeg',
  'garba-prestige'             : 'images/attieke avec poisson fumee.jpeg',
  'plat-du-jour'               : 'images/riz avec sauce en mode haricot.jpeg',

  /* ── ACCOMPAGNEMENTS ── */
  'attieke-maison'             : 'images/attieke avec poisson fumee.jpeg',
  'alloco'                     : 'images/alloco et poisson.jpeg',
  'foutou-igname'              : 'images/sauce graine et foutou.jpeg',
  'riz-blanc'                  : 'images/riz avec sauce en mode haricot.jpeg',
  'bissap-maison'              : '',
  'gnamakoudji'                : '',
};

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   NE PAS MODIFIER EN DESSOUS DE CETTE LIGNE
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

/* Retourne le chemin d'image pour un id de plat.
   Injection directe — fonctionne en file://, http:// et https:// */
function loadImage(id, altText, onSuccess, onError) {
  const src = IMAGES[id] || '';
  if (!src) { onError(); return; }
  onSuccess(src);
}

/* Construit le HTML d'un placeholder doré */
function placeholderHTML(altText) {
  return `
    <div class="item-img-placeholder">
      <span>🍽️</span>
      <span>${altText || 'Photo à venir'}<br><em>— Photo à venir —</em></span>
    </div>`;
}

/* ── INJECTION DES IMAGES DANS LES CARTES MENU ── */
function injectMenuImages() {
  document.querySelectorAll('.menu-item[data-plat-id]').forEach(card => {
    const id      = card.dataset.platId;
    const wrap    = card.querySelector('.item-img-wrap');
    const altText = card.querySelector('.item-name')?.textContent?.trim() || '';
    if (!wrap) return;

    const src = IMAGES[id] || '';

    if (!src) {
      // Pas de chemin configuré → placeholder
      wrap.innerHTML = placeholderHTML(altText) + `<div class="item-img-overlay"></div>`;
      return;
    }

    // Injection directe — onerror remplace par placeholder si fichier absent
    wrap.innerHTML = `
      <img
        src="${src}"
        alt="${altText}"
        style="width:100%;height:100%;object-fit:cover;display:block;
               transition:transform .6s ease,filter .4s;
               filter:brightness(.88) saturate(1.1);"
        onerror="this.parentElement.innerHTML='${placeholderHTML(altText).replace(/'/g,"\\'").replace(/\n/g,'')} <div class=\\"item-img-overlay\\"></div>'"
      />
      <div class="item-img-overlay"></div>`;

    // Zoom hover
    const img = wrap.querySelector('img');
    if (img) {
      card.addEventListener('mouseenter', () => {
        img.style.transform = 'scale(1.08)';
        img.style.filter    = 'brightness(1) saturate(1.25)';
      });
      card.addEventListener('mouseleave', () => {
        img.style.transform = '';
        img.style.filter    = 'brightness(.88) saturate(1.1)';
      });
    }
  });
}

/* ── CURSEUR PERSONNALISÉ ── */
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursorRing');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
  setTimeout(() => {
    ring.style.left = e.clientX + 'px';
    ring.style.top  = e.clientY + 'px';
  }, 80);
});

/* ── NAVBAR AU SCROLL ── */
window.addEventListener('scroll', () => {
  document.getElementById('navbar')
    .classList.toggle('scrolled', window.scrollY > 60);
});

/* ── RÉVÉLATION DES ÉLÉMENTS AU SCROLL ── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── ONGLETS DU MENU ── */
function switchTab(id) {
  document.querySelectorAll('.menu-grid').forEach(g => g.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + id).classList.add('active');
  event.target.classList.add('active');
}

/* ── FORMULAIRE DE RÉSERVATION ── */
function submitForm() {
  alert('Merci pour votre demande ! Nous vous contacterons très prochainement pour confirmer votre réservation. 🙏');
}

/* ── MENU MOBILE (HAMBURGER) ── */
function toggleMenu() {
  const links = document.querySelector('.nav-links');
  if (links.style.display === 'flex') {
    links.style.display = 'none';
  } else {
    links.style.cssText = `display:flex;flex-direction:column;position:fixed;
      top:70px;left:0;right:0;background:rgba(15,10,5,0.98);
      padding:32px;gap:24px;z-index:99;`;
    links.querySelectorAll('a').forEach(a => {
      a.style.cssText = 'font-size:1rem;letter-spacing:0.15em;';
      a.onclick = () => { links.style.display = 'none'; };
    });
  }
}

/* ════════════════════════════════════════════════════════════
   BASE DE DONNÉES DES PLATS
   ════════════════════════════════════════════════════════════ */
const PLATS = [
  { id:'sauce-graine',    nom:'Sauce Graine',         prix:'8 000 FCFA',  cat:'Soupes & Sauces',  tag:'Incontournable',
    desc:'Préparée à partir de noix de palme fraîches soigneusement triées et pilées, notre Sauce Graine mijote pendant des heures dans une marmite en terre cuite. La viande ou le poisson s\'y fond lentement, s\'imprégnant de cette couleur orangée profonde et de cette saveur boisée unique. Servie avec du foutou d\'igname ou de banane plantain.',
    similaires: ['gouagouassou','sauce-arachide','kpala'] },

  { id:'gouagouassou',    nom:'Gouagouassou',          prix:'7 500 FCFA',  cat:'Soupes & Sauces',  tag:null,
    desc:'Le Gouagouassou est l\'une des soupes les plus complexes de la cuisine ivoirienne. Préparé à base d\'ingrédients soigneusement sélectionnés au marché chaque matin — légumes frais, herbes aromatiques, épices locales — ce plat raconte à chaque bouchée l\'histoire des traditions culinaires du pays.',
    similaires: ['sauce-graine','kpala','soupe-legumes'] },

  { id:'kpala',           nom:'Kpala',                 prix:'7 000 FCFA',  cat:'Soupes & Sauces',  tag:null,
    desc:'La sauce Kpala est reconnaissable entre toutes par sa texture gluante et veloutée, obtenue grâce à des gombos fraîchement pilés. Douce en apparence, elle révèle une profondeur aromatique surprenante grâce aux épices locales et à la cuisson lente.',
    similaires: ['sauce-graine','gouagouassou','sauce-arachide'] },

  { id:'sauce-arachide',  nom:'Sauce Arachide',        prix:'8 500 FCFA',  cat:'Soupes & Sauces',  tag:'Favori',
    desc:'Notre sauce arachide est préparée à partir de pâte d\'arachide artisanale, travaillée à la main avec tomates fraîches, piment et épices du terroir. La viande y mijote jusqu\'à tendreté absolue. Généreuse, crémeuse et parfumée.',
    similaires: ['sauce-graine','kpala','kedjenou-poulet'] },

  { id:'sauce-dah',       nom:'Sauce Dah',             prix:'7 000 FCFA',  cat:'Soupes & Sauces',  tag:null,
    desc:'Préparée à partir de feuilles de dah — l\'oseille de Guinée — la Sauce Dah se distingue par sa légère acidité naturelle et sa couleur vert sombre profond. Elle séduit par sa texture onctueuse et son goût unique, à mi-chemin entre l\'amertume douce et la fraîcheur herbacée.',
    similaires: ['soupe-legumes','kpala','gouagouassou'] },

  { id:'soupe-legumes',   nom:'Soupe Légumes',         prix:'6 000 FCFA',  cat:'Soupes & Sauces',  tag:null,
    desc:'Un bouillon clair et parfumé, composé chaque matin de légumes frais du marché : carottes, courgettes, aubergines locales, haricots verts et feuilles aromatiques. Relevé d\'une pointe de piment et d\'épices douces.',
    similaires: ['sauce-dah','gouagouassou','attieke-maison'] },

  { id:'poulet-braise',   nom:'Poulet Braisé',         prix:'9 000 FCFA',  cat:'Grillades',        tag:'Best-seller',
    desc:'Notre poulet braisé est mariné pendant 12 heures dans un mélange secret d\'épices ivoiriennes — ail, gingembre, piment, herbes locales — avant d\'être grillé lentement sur un lit de charbon de bois. La peau craque sous la dent, la chair est juteuse et parfumée jusqu\'à l\'os.',
    similaires: ['capitaine-braise','kedjenou-poulet','poulet-yassa'] },

  { id:'capitaine-braise',nom:'Poisson Capitaine Braisé',prix:'12 000 FCFA',cat:'Grillades',       tag:'Spécialité',
    desc:'Le Capitaine arrive chaque matin directement des pêcheurs. Entier, vidé et assaisonné avec notre préparation maison d\'huile, citron, piment et épices, il est grillé à la braise sur feu vif pour une peau dorée et croustillante. Accompagné d\'alloco et de sauce pimentée.',
    similaires: ['tilapia-braise','carpe-braisee','poulet-braise'] },

  { id:'carpe-braisee',   nom:'Carpe Braisée',         prix:'10 000 FCFA', cat:'Grillades',        tag:null,
    desc:'La carpe fraîche, généreusement assaisonnée d\'un mélange d\'herbes et d\'épices, est grillée sur charbon de bois pour développer ses saveurs naturelles. Sa chair ferme et savoureuse se marie parfaitement avec l\'attiéké maison ou les allocos.',
    similaires: ['capitaine-braise','tilapia-braise','garba-prestige'] },

  { id:'tilapia-braise',  nom:'Tilapia Braisé',        prix:'9 500 FCFA',  cat:'Grillades',        tag:'Très apprécié',
    desc:'Reconnu pour la délicatesse de sa chair blanche et sa saveur douce, le tilapia est grillé à la perfection sur charbon vif, et servi accompagné d\'alloco ou d\'attiéké selon votre préférence, avec sauce pimentée maison.',
    similaires: ['carpe-braisee','capitaine-braise','garba-prestige'] },

  { id:'brochettes-boeuf',nom:'Brochettes de Bœuf',   prix:'8 500 FCFA',  cat:'Grillades',        tag:null,
    desc:'Des morceaux de bœuf soigneusement sélectionnés, marinés dans une préparation épicée maison, enfilés sur brochettes et grillés à feu vif. Tendres à l\'intérieur, légèrement caramélisés en surface, servis avec sauce pimentée et oignons grillés.',
    similaires: ['poulet-braise','kedjenou-queue-boeuf','poulet-yassa'] },

  { id:'poulet-yassa',    nom:'Poulet Yassa',          prix:'9 000 FCFA',  cat:'Grillades',        tag:null,
    desc:'Notre Yassa est préparé avec un poulet entier mijoté dans une sauce généreuse d\'oignons caramélisés, jus de citron, moutarde et piment. Une explosion de saveurs équilibrées, légèrement acidulées, qui conquiert à coup sûr.',
    similaires: ['poulet-braise','kedjenou-poulet','brochettes-boeuf'] },

  { id:'kedjenou-poulet', nom:'Kedjenou de Poulet',    prix:'11 000 FCFA', cat:'Plats Signatures', tag:'Signature',
    desc:'Le plat emblématique du Maquis du Val. Le poulet est placé dans une canari en terre cuite hermétiquement fermée avec tomates fraîches, piment, aubergines rondes, oignons et épices. Cuit à l\'étouffée sur feu doux, il libère ses jus naturels sans jamais être ouvert pendant la cuisson.',
    similaires: ['kedjenou-queue-boeuf','poulet-braise','poulet-yassa'] },

  { id:'kedjenou-queue-boeuf',nom:'Kedjenou Queue de Bœuf',prix:'13 000 FCFA',cat:'Plats Signatures',tag:'Prestige',
    desc:'La version la plus majestueuse de notre kedjenou. La queue de bœuf est cuite à l\'étouffée pendant plusieurs heures dans la canari. La cuisson longue dégage un bouillon riche et concentré, et la viande se détache de l\'os à la fourchette.',
    similaires: ['kedjenou-poulet','brochettes-boeuf','foutou-banane-sauce-graine'] },

  { id:'foutou-banane-sauce-graine',nom:'Foutou Banane + Sauce Graine',prix:'9 000 FCFA',cat:'Plats Signatures',tag:'Légendaire',
    desc:'La combinaison sacrée de la cuisine ivoirienne. Le foutou de banane plantain est préparé à la main : les bananes mûres sont cuites puis pilées jusqu\'à obtenir une pâte lisse et élastique. Il est servi nappé de notre sauce graine maison, orangée et parfumée.',
    similaires: ['sauce-graine','kabato','kedjenou-poulet'] },

  { id:'kabato',          nom:'Kabato',                prix:'7 500 FCFA',  cat:'Plats Signatures', tag:null,
    desc:'Le Kabato est une pâte ferme préparée à base de maïs ou de manioc, laborieusement travaillée jusqu\'à obtenir une consistance homogène et dense. Plat de terroir par excellence, il est accompagné d\'une sauce riche au choix.',
    similaires: ['foutou-banane-sauce-graine','attieke-maison','sauce-graine'] },

  { id:'garba-prestige',  nom:'Garba Prestige',        prix:'8 000 FCFA',  cat:'Plats Signatures', tag:null,
    desc:'Le Garba est le plat populaire d\'Abidjan par excellence. Au Maquis du Val, nous le sublisons : attiéké artisanal fraîchement préparé, thon braisé à la perfection, sauce tomate pimentée maison, oignons et piment crus.',
    similaires: ['attieke-maison','tilapia-braise','carpe-braisee'] },

  { id:'plat-du-jour',    nom:'Plat du Jour',          prix:'Selon marché',cat:'Plats Signatures', tag:'Exclusif',
    desc:'Chaque matin, notre chef se rend au marché et sélectionne les meilleurs produits du jour. Il compose alors une création unique dans la pure tradition ivoirienne, qui n\'existe que pour ce jour-là.',
    similaires: ['kedjenou-poulet','capitaine-braise','sauce-graine'] },

  { id:'attieke-maison',  nom:'Attiéké Maison',        prix:'1 500 FCFA',  cat:'Accompagnements',  tag:null,
    desc:'Notre attiéké est préparé artisanalement à partir de manioc frais fermenté, gratté et cuit à la vapeur. Léger, légèrement acidulé et avec une texture en grains séparés, il accompagne à merveille tous nos poissons braisés et sauces.',
    similaires: ['alloco','riz-blanc','garba-prestige'] },

  { id:'alloco',          nom:'Alloco',                prix:'1 500 FCFA',  cat:'Accompagnements',  tag:'Incontournable',
    desc:'Des bananes plantains bien mûres sont épluchées, coupées en biais et plongées dans une huile chaude. Elles en ressortent dorées, légèrement croustillantes en surface et fondantes à l\'intérieur, avec une douceur naturelle incomparable.',
    similaires: ['attieke-maison','foutou-igname','poulet-braise'] },

  { id:'foutou-igname',   nom:'Foutou Igname',         prix:'2 000 FCFA',  cat:'Accompagnements',  tag:null,
    desc:'L\'igname fraîche est épluchée, bouillie puis pilée longuement dans un mortier traditionnel jusqu\'à obtenir une masse lisse, élastique et blanche. Le compagnon idéal pour les sauces fortes comme la sauce graine ou la sauce arachide.',
    similaires: ['alloco','foutou-banane-sauce-graine','sauce-graine'] },

  { id:'riz-blanc',       nom:'Riz Blanc',             prix:'1 000 FCFA',  cat:'Accompagnements',  tag:null,
    desc:'Riz long grain cuit à la vapeur, grain par grain, moelleux sans être collant. Une base neutre et rassasiante, idéale pour accompagner toutes nos sauces et grillades.',
    similaires: ['attieke-maison','foutou-igname','sauce-arachide'] },

  { id:'bissap-maison',   nom:'Bissap Maison',         prix:'1 500 FCFA',  cat:'Accompagnements',  tag:'Très apprécié',
    desc:'Infusion de fleurs d\'hibiscus séchées, sucrée juste ce qu\'il faut et servie bien fraîche. Notre Bissap est préparé quotidiennement avec des fleurs de qualité, de l\'eau fraîche et une pointe de citron.',
    similaires: ['gnamakoudji','alloco','attieke-maison'] },

  { id:'gnamakoudji',     nom:'Gnamakoudji',           prix:'1 500 FCFA',  cat:'Accompagnements',  tag:null,
    desc:'Boisson au gingembre frais artisanalement préparée : le gingembre est râpé, pressé et mélangé à de l\'eau fraîche avec du sucre. Piquante, revigorante et légèrement sucrée, parfaite pour accompagner un repas copieux.',
    similaires: ['bissap-maison','alloco','garba-prestige'] },
];

/* ════════════════════════════════════════════════════════════
   MODAL DÉTAIL PLAT
   ════════════════════════════════════════════════════════════ */
function openPlatModal(el) {
  const name = el.querySelector('.item-name')?.textContent?.trim();
  const plat = PLATS.find(p => p.nom === name);
  if (!plat) return;

  const overlay = document.getElementById('platOverlay');
  const modal   = document.getElementById('platModal');

  /* Textes */
  document.getElementById('platCategory').textContent = plat.cat;
  document.getElementById('platTagLine').textContent  = plat.tag ? `✦ ${plat.tag}` : '✦ Spécialité Maison';
  document.getElementById('platTitle').textContent    = plat.nom;
  document.getElementById('platDesc').textContent     = plat.desc;
  document.getElementById('platPrice').textContent    = plat.prix;
  document.getElementById('platCatLabel').textContent = plat.cat;

  /* Image hero — test avant injection */
  const heroDiv = document.getElementById('platHeroImg');
  heroDiv.innerHTML = `<div class="plat-hero-placeholder"><span>🍽️</span><span>Chargement…</span></div>`;

  loadImage(
    plat.id, plat.nom,
    (src) => {
      heroDiv.innerHTML = `<img class="plat-hero-img" src="${src}" alt="${plat.nom}" />`;
    },
    () => {
      heroDiv.innerHTML = `
        <div class="plat-hero-placeholder">
          <span>🍽️</span><span>Photo à venir</span>
        </div>`;
    }
  );

  /* Plats similaires */
  const grid = document.getElementById('similairesGrid');
  grid.innerHTML = '';
  plat.similaires.forEach(sid => {
    const s = PLATS.find(p => p.id === sid);
    if (!s) return;
    const src = IMAGES[s.id] || '';
    const imgHTML = src
      ? `<img src="${src}" alt="${s.nom}"
           style="width:100%;height:100%;object-fit:cover;filter:brightness(.85) saturate(1.1)"
           onerror="this.replaceWith(Object.assign(document.createElement('div'),
             {className:'item-img-placeholder',innerHTML:'<span>🍽️</span>'}))" />`
      : `<div style="width:100%;height:100%;background:#1a1005;display:flex;align-items:center;justify-content:center;font-size:1.8rem;opacity:.4">🍽️</div>`;

    grid.innerHTML += `
      <div class="sim-card" onclick="openPlatById('${s.id}')">
        <div class="sim-img-wrap">${imgHTML}</div>
        <div class="sim-body">
          <div class="sim-name">${s.nom}</div>
          <div class="sim-price">${s.prix}</div>
        </div>
      </div>`;
  });

  /* Stocker le plat + reset formulaire */
  _currentPlat = plat;
  _qty = 1;
  document.getElementById('orderPlatRecap').innerHTML = `
    <span class="recap-name">${plat.nom}</span>
    <span class="recap-price">${plat.prix}</span>`;
  updateTotal();
  const formWrap = document.getElementById('orderFormWrap');
  if (formWrap) formWrap.classList.remove('visible');

  /* Ouvrir */
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  modal.scrollTop = 0;
  overlay.scrollTop = 0;
}

function openPlatById(id) {
  const plat = PLATS.find(p => p.id === id);
  if (!plat) return;
  const fake = document.createElement('div');
  fake.innerHTML = `<div class="item-name">${plat.nom}</div>`;
  openPlatModal(fake);
}

function closePlatModal(event, force) {
  if (!force && event && event.target !== document.getElementById('platOverlay')) return;
  document.getElementById('platOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closePlatModal(null, true);
});

/* ════════════════════════════════════════════════════════════
   FORMULAIRE DE COMMANDE
   ════════════════════════════════════════════════════════════ */
let _currentPlat = null;
let _qty         = 1;

function toggleOrderForm() {
  const wrap = document.getElementById('orderFormWrap');
  const isVisible = wrap.classList.contains('visible');
  if (isVisible) {
    wrap.classList.remove('visible');
  } else {
    wrap.classList.add('visible');
    _qty = 1;
    document.getElementById('qtyVal').textContent       = 1;
    document.getElementById('orderName').value          = '';
    document.getElementById('orderPhone').value         = '';
    document.getElementById('orderNote').value          = '';
    document.querySelector('input[name="delivery"][value="sur-place"]').checked = true;
    toggleDelivery('sur-place');
    document.querySelector('input[name="payment"][value="wave"]').checked = true;
    updateTotal();
    setTimeout(() => wrap.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
  }
}

function changeQty(delta) {
  _qty = Math.max(1, Math.min(20, _qty + delta));
  document.getElementById('qtyVal').textContent = _qty;
  updateTotal();
}

function updateTotal() {
  if (!_currentPlat) return;
  const raw = _currentPlat.prix.replace(/[^\d]/g, '');
  const num = parseInt(raw, 10);
  const el  = document.getElementById('orderTotal');
  el.textContent = isNaN(num)
    ? 'À confirmer'
    : (num * _qty).toLocaleString('fr-CI') + ' FCFA';
}

function toggleDelivery(mode) {
  document.querySelectorAll('.delivery-opt-card').forEach(c => c.classList.remove('active'));
  const sel = document.querySelector(`input[name="delivery"][value="${mode}"]`);
  if (sel) sel.closest('.delivery-opt').querySelector('.delivery-opt-card').classList.add('active');
  const addrWrap = document.getElementById('deliveryAddressWrap');
  addrWrap.style.display = (mode === 'livraison') ? 'block' : 'none';
}

document.addEventListener('change', function(e) {
  if (e.target.id === 'orderCommune') {
    const fees = {
      'Cocody':      '🟢 Livraison disponible · Frais estimés : 1 000 – 1 500 FCFA',
      'Plateau':     '🟢 Livraison disponible · Frais estimés : 1 500 FCFA',
      'Marcory':     '🟢 Livraison disponible · Frais estimés : 2 000 FCFA',
      'Treichville': '🟢 Livraison disponible · Frais estimés : 2 000 FCFA',
      'Adjamé':      '🟢 Livraison disponible · Frais estimés : 2 000 FCFA',
      'Yopougon':    '🟡 Livraison possible · Frais estimés : 2 500 – 3 000 FCFA',
      'Abobo':       '🟡 Livraison selon distance · Frais à confirmer',
      'Autre':       '🔴 Hors zone habituelle — Contactez-nous pour vérifier',
    };
    document.getElementById('deliveryFeeNote').textContent = fees[e.target.value] || '';
  }
});

function submitOrder() {
  const name     = document.getElementById('orderName').value.trim();
  const phone    = document.getElementById('orderPhone').value.trim();
  const note     = document.getElementById('orderNote').value.trim();
  const delivery = document.querySelector('input[name="delivery"]:checked')?.value;
  const payment  = document.querySelector('input[name="payment"]:checked')?.value;
  const address  = document.getElementById('orderAddress')?.value.trim() || '';
  const commune  = document.getElementById('orderCommune')?.value || '';

  if (!name)  { showFieldError('orderName',  'Veuillez entrer votre nom');    return; }
  if (!phone) { showFieldError('orderPhone', 'Veuillez entrer votre numéro'); return; }
  if (delivery === 'livraison' && !address) {
    showFieldError('orderAddress', 'Veuillez entrer votre adresse'); return;
  }
  if (delivery === 'livraison' && commune === 'Autre') {
    alert('⚠️ Votre commune est hors de notre zone. Contactez-nous directement par WhatsApp.');
    return;
  }

  const rawPrice = _currentPlat?.prix.replace(/[^\d]/g, '');
  const num      = parseInt(rawPrice, 10);
  const totalStr = isNaN(num) ? _currentPlat?.prix : (num * _qty).toLocaleString('fr-CI') + ' FCFA';

  const deliveryLabel = {
    'sur-place': 'Sur place au restaurant',
    'emporter':  'À emporter',
    'livraison': 'Livraison à domicile'
  }[delivery];
  const paymentLabel = {
    'wave':         'Wave',
    'mtn-momo':     'MTN Mobile Money',
    'orange-money': 'Orange Money',
    'especes':      'Espèces à la réception'
  }[payment];

  let msg = `🍽️ *NOUVELLE COMMANDE — Le Maquis du Val*\n\n`;
  msg += `📌 *Plat :* ${_currentPlat?.nom}\n`;
  msg += `🔢 *Quantité :* ${_qty}\n`;
  msg += `💰 *Total :* ${totalStr}\n`;
  if (note) msg += `📝 *Instructions :* ${note}\n`;
  msg += `\n👤 *Client :* ${name}\n`;
  msg += `📞 *Téléphone :* ${phone}\n`;
  msg += `\n🚀 *Mode :* ${deliveryLabel}\n`;
  if (delivery === 'livraison') msg += `📍 *Adresse :* ${address}${commune ? ', ' + commune : ''}\n`;
  msg += `\n💳 *Paiement :* ${paymentLabel}\n`;
  msg += `\n_Commande passée depuis maquisduval-ci.com_`;

  window.open(`https://wa.me/2250707089633?text=${encodeURIComponent(msg)}`, '_blank');
}

function showFieldError(fieldId, message) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  field.style.borderColor = '#e05252';
  const orig = field.placeholder;
  field.placeholder = '⚠️ ' + message;
  field.focus();
  field.scrollIntoView({ behavior: 'smooth', block: 'center' });
  setTimeout(() => { field.style.borderColor = ''; field.placeholder = orig; }, 3000);
}

/* ── LANCEMENT AU CHARGEMENT DE LA PAGE ── */
window.addEventListener('DOMContentLoaded', () => {
  injectMenuImages();
});
