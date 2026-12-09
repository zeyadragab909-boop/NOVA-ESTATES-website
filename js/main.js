
/* ==========================================================================
   STATE — favorites & compare (localStorage)
   ========================================================================== */
const FAV_KEY = "nova_favorites";
const CMP_KEY = "nova_compare";

const Store = {
  favorites(){ return JSON.parse(localStorage.getItem(FAV_KEY) || "[]"); },
  compare(){ return JSON.parse(localStorage.getItem(CMP_KEY) || "[]"); },
  isFavorite(id){ return this.favorites().includes(id); },
  isCompared(id){ return this.compare().includes(id); },
  toggleFavorite(id){
    let list = this.favorites();
    if(list.includes(id)) list = list.filter(x => x !== id);
    else list.push(id);
    localStorage.setItem(FAV_KEY, JSON.stringify(list));
    document.dispatchEvent(new CustomEvent("nova:favorites-changed"));
    return list.includes(id);
  },
  toggleCompare(id){
    let list = this.compare();
    if(list.includes(id)){
      list = list.filter(x => x !== id);
    } else {
      if(list.length >= 4) list.shift();
      list.push(id);
    }
    localStorage.setItem(CMP_KEY, JSON.stringify(list));
    document.dispatchEvent(new CustomEvent("nova:compare-changed"));
    return list.includes(id);
  },
  removeCompare(id){
    let list = this.compare().filter(x => x !== id);
    localStorage.setItem(CMP_KEY, JSON.stringify(list));
    document.dispatchEvent(new CustomEvent("nova:compare-changed"));
  },
  clearCompare(){
    localStorage.setItem(CMP_KEY, "[]");
    document.dispatchEvent(new CustomEvent("nova:compare-changed"));
  }
};

/* ==========================================================================
   ICONS
   ========================================================================== */
const ICONS = {
  heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 20.5s-7.5-4.6-10-9.3C.5 8 2 4.5 5.5 4c2-.3 3.8.7 5 2.4C11.7 4.7 13.5 3.7 15.5 4c3.5.5 5 4 3.5 7.2-2.5 4.7-10 9.3-10 9.3z"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>`
};

/* ==========================================================================
   NAVBAR
   ========================================================================== */
const NAV_LINKS = [
  { href: "index.html", label: "Home", key: "home" },
  { href: "properties.html", label: "Properties", key: "properties" },
  { href: "locations.html", label: "Locations", key: "locations" },
  { href: "compare.html", label: "Compare", key: "compare" },
  { href: "match.html", label: "Find Your Match", key: "match" }
];

function renderNavbar(activeKey, logoPath){
  const root = document.getElementById("navbar-root");
  if(!root) return;

  root.innerHTML = `
    <nav class="nav" id="nav">
      <div class="wrap">
        <a href="index.html" class="nav-logo"><img src="${logoPath}" alt="Nova Estates"></a>
        <ul class="nav-links">
          ${NAV_LINKS.map(l => `<li><a href="${l.href}" class="${l.key===activeKey?'active':''}">${l.label}</a></li>`).join("")}
        </ul>
        <div class="nav-right">
          <button class="nav-icon-btn" id="navSearchBtn" aria-label="Search">${ICONS.search}</button>
          <a href="compare.html" class="nav-icon-btn nav-compare-indicator" aria-label="Compare">
            ${ICONS.check}
            <span class="nav-badge" id="compareBadge" style="display:none;">0</span>
          </a>
          <a href="contact.html" class="btn btn-ghost nav-cta">Get in Touch</a>
          <button class="nav-burger" id="burgerBtn" aria-label="Menu"><span></span><span></span><span></span></button>
        </div>
      </div>
    </nav>
    <div class="mobile-drawer" id="mobileDrawer">
      <div class="mobile-drawer-top">
        <img src="${logoPath}" alt="Nova Estates">
        <button class="mobile-drawer-close" id="drawerCloseBtn" aria-label="Close menu">&times;</button>
      </div>
      <nav class="mobile-drawer-links">
        ${NAV_LINKS.map(l => `<a href="${l.href}">${l.label}</a>`).join("")}
      </nav>
      <div class="mobile-drawer-footer">
        <a href="contact.html" class="btn">Get in Touch</a>
      </div>
    </div>
  `;

  const nav = document.getElementById("nav");
  const onScroll = () => {
    if(window.scrollY > 40) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  };
  window.addEventListener("scroll", onScroll, { passive:true });
  onScroll();

  const drawer = document.getElementById("mobileDrawer");
  document.getElementById("burgerBtn").addEventListener("click", () => drawer.classList.add("open"));
  document.getElementById("drawerCloseBtn").addEventListener("click", () => drawer.classList.remove("open"));
  drawer.querySelectorAll("a").forEach(a => a.addEventListener("click", () => drawer.classList.remove("open")));

  document.getElementById("navSearchBtn").addEventListener("click", () => {
    window.location.href = "properties.html";
  });

  updateCompareBadge();
  document.addEventListener("nova:compare-changed", updateCompareBadge);
}

function updateCompareBadge(){
  const badge = document.getElementById("compareBadge");
  if(!badge) return;
  const n = Store.compare().length;
  badge.style.display = n > 0 ? "flex" : "none";
  badge.textContent = n;
}

/* ==========================================================================
   FOOTER
   ========================================================================== */
function renderFooter(logoPath){
  const root = document.getElementById("footer-root");
  if(!root) return;
  root.innerHTML = `
    <footer>
      <div class="wrap">
        <div class="footer-top">
          <div class="footer-brand">
            <img src="${logoPath}" alt="Nova Estates">
            <p class="body">Exceptional properties, curated locations, and an intelligent way to find where you belong.</p>
          </div>
          <div class="footer-cols">
            <div class="footer-col">
              <h4>Navigate</h4>
              <a href="index.html">Home</a>
              <a href="properties.html">Properties</a>
              <a href="locations.html">Locations</a>
              <a href="compare.html">Compare</a>
              <a href="match.html">Find Your Match</a>
            </div>
            <div class="footer-col">
              <h4>Contact</h4>
              <p>hello@novaestates.com</p>
              <p>+20 2 1234 5678</p>
              <p>By appointment only</p>
            </div>
            <div class="footer-col">
              <h4>Follow</h4>
              <a href="#">Instagram</a>
              <a href="#">LinkedIn</a>
              <a href="#">Pinterest</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>&copy; ${new Date().getFullYear()} Nova Estates. All rights reserved.</span>
          <span class="footer-credit">Designed &amp; Developed by Zeyad Ragab</span>
        </div>
      </div>
    </footer>
  `;
}

/* ==========================================================================
   REVEAL ON SCROLL (auto-detects dynamically injected content)
   ========================================================================== */
let _revealIO = null;

function _observeRevealEls(els){
  els.forEach((el, i) => {
    el.style.setProperty("--i", i % 10);
    _revealIO.observe(el);
  });
}

function initReveal(){
  if(!("IntersectionObserver" in window)){
    document.querySelectorAll(".reveal:not(.in)").forEach(el => el.classList.add("in"));
    return;
  }
  _revealIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("in");
        _revealIO.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  _observeRevealEls(Array.from(document.querySelectorAll(".reveal:not(.in)")));

  // Watch for content injected later by page scripts (property grids, quiz steps, etc.)
  const mo = new MutationObserver((mutations) => {
    mutations.forEach(m => {
      const found = [];
      m.addedNodes.forEach(node => {
        if(node.nodeType !== 1) return;
        if(node.classList && node.classList.contains("reveal") && !node.classList.contains("in")) found.push(node);
        if(node.querySelectorAll) node.querySelectorAll(".reveal:not(.in)").forEach(el => found.push(el));
      });
      if(found.length) _observeRevealEls(found);
    });
  });
  mo.observe(document.body, { childList: true, subtree: true });
}

/* ==========================================================================
   PAGE TRANSITIONS (fade between pages on internal navigation)
   ========================================================================== */
function initPageTransitions(){
  let overlay = document.getElementById("routeFade");
  if(!overlay){
    overlay = document.createElement("div");
    overlay.className = "route-fade";
    overlay.id = "routeFade";
    document.body.appendChild(overlay);
  }

  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if(!a) return;
    const href = a.getAttribute("href");
    if(!href || href.startsWith("#") || href.startsWith("http") || href.startsWith("mailto:") || a.target === "_blank") return;
    if(!href.endsWith(".html") && !href.includes(".html?")) return;
    e.preventDefault();
    overlay.classList.add("out");
    setTimeout(() => { window.location.href = href; }, 420);
  });
}

/* ==========================================================================
   PAGE ENTER ANIMATION
   ========================================================================== */
function initPageEnter(){
  document.body.classList.add("page-enter");
}

/* ==========================================================================
   PROPERTY CARD
   ========================================================================== */
function propertyCardHTML(p){
  const loc = locationById(p.locationId);
  const isFav = Store.isFavorite(p.id);
  const isCmp = Store.isCompared(p.id);
  return `
  <article class="p-card reveal" data-id="${p.id}">
    <a href="property.html?id=${p.id}" class="p-card-media-link">
      <div class="p-card-media">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <span class="p-card-tag">${p.type}</span>
        <button class="p-card-fav ${isFav?'active':''}" data-fav="${p.id}" aria-label="Save property">${ICONS.heart}</button>
      </div>
    </a>
    <div class="p-card-body">
      <div class="p-card-top">
        <div>
          <h3 class="h-card">${p.name}</h3>
          <div class="p-card-loc">${loc ? loc.name + ", " + loc.country : ""}</div>
        </div>
        <div class="p-card-price">${formatPrice(p.price)}</div>
      </div>
      <div class="p-card-meta">
        <span>${p.bedrooms} Bed</span>
        <span>${p.bathrooms} Bath</span>
        <span>${p.area} m&sup2;</span>
      </div>
      <div class="p-card-foot">
        <a href="property.html?id=${p.id}" class="p-card-view">View Property ${ICONS.arrow}</a>
        <button class="p-card-compare ${isCmp?'active':''}" data-compare="${p.id}">${isCmp ? "Added" : "Compare"}</button>
      </div>
    </div>
  </article>`;
}

function bindPropertyCardEvents(container){
  container.querySelectorAll("[data-fav]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault(); e.stopPropagation();
      const id = btn.dataset.fav;
      const active = Store.toggleFavorite(id);
      btn.classList.toggle("active", active);
    });
  });
  container.querySelectorAll("[data-compare]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault(); e.stopPropagation();
      const id = btn.dataset.compare;
      const active = Store.toggleCompare(id);
      btn.classList.toggle("active", active);
      btn.textContent = active ? "Added" : "Compare";
      renderCompareBar();
    });
  });
}

/* ==========================================================================
   COMPARE BAR (floating, global)
   ========================================================================== */

function renderCompareBar(){
  let bar = document.getElementById("compareBar");
  const ids = Store.compare();
  if(!bar){
    bar = document.createElement("div");
    bar.className = "compare-bar";
    bar.id = "compareBar";
    document.body.appendChild(bar);
  }
  if(ids.length === 0){
    bar.classList.remove("show");
    bar.innerHTML = "";
    return;
  }
  const items = ids.map(id => propertyById(id)).filter(Boolean);
  bar.innerHTML = `
    <div class="wrap">
      <div class="compare-bar-items">
        <span class="label-sm">Comparing (${items.length}/4)</span>
        ${items.map(p => `
          <div class="compare-thumb">
            <img src="${p.image}" alt="${p.name}">
            <button data-remove-compare="${p.id}" aria-label="Remove">&times;</button>
          </div>`).join("")}
      </div>
      <a href="compare.html" class="btn">Compare Now</a>
    </div>
  `;
  bar.classList.add("show");
  bar.querySelectorAll("[data-remove-compare]").forEach(btn => {
    btn.addEventListener("click", () => {
      Store.removeCompare(btn.dataset.removeCompare);
      renderCompareBar();
      document.querySelectorAll(`[data-compare="${btn.dataset.removeCompare}"]`).forEach(b => {
        b.classList.remove("active"); b.textContent = "Compare";
      });
    });
  });
}

document.addEventListener("nova:compare-changed", renderCompareBar);

/* ==========================================================================
   INIT SHARED (call on every page)
   ========================================================================== */
function initShared(activeKey){
  const logo = "assets/branding/nova-estates-logo.png";
  renderNavbar(activeKey, logo);
  renderFooter(logo);
  initReveal();
  initPageEnter();
  initPageTransitions();
  renderCompareBar();
}
