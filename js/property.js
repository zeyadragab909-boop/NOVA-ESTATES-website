
const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const p = propertyById(id) || PROPERTIES[0];
const loc = locationById(p.locationId);

document.title = `${p.name} — Nova Estates`;

const CHECK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>`;

const root = document.getElementById("propertyRoot");
root.innerHTML = `
  <section class="pd-hero">
    <img src="${p.image}" alt="${p.name}">
    <div class="pd-hero-scrim"></div>
    <div class="pd-hero-content">
      <div class="wrap">
        <div>
          <div class="eyebrow" style="color:var(--accent); margin-bottom:14px;">${p.type.toUpperCase()}</div>
          <h1 class="h-page">${p.name}</h1>
          <div class="pd-loc">${loc.name}, ${loc.country}</div>
        </div>
        <div class="pd-price">${formatPrice(p.price)}</div>
      </div>
    </div>
  </section>

  <section class="section-tight" style="padding-top:56px;">
    <div class="wrap">
      <div class="pd-meta-row reveal in">
        <div class="pd-meta-item"><span class="label-sm">BEDROOMS</span><strong>${p.bedrooms}</strong></div>
        <div class="pd-meta-item"><span class="label-sm">BATHROOMS</span><strong>${p.bathrooms}</strong></div>
        <div class="pd-meta-item"><span class="label-sm">AREA</span><strong>${p.area} m&sup2;</strong></div>
        <div class="pd-meta-item"><span class="label-sm">TYPE</span><strong>${p.type}</strong></div>
        <div class="pd-meta-item"><span class="label-sm">LOCATION</span><strong>${loc.name}</strong></div>
      </div>

      <div class="pd-grid">
        <div>
          <div class="eyebrow" style="margin-bottom:16px;">ABOUT THIS PROPERTY</div>
          <h2 class="h-section" style="margin-bottom:24px;">A residence built for how you live</h2>
          <p class="body-lg">${p.description}</p>

          <div class="eyebrow" style="margin-top:56px; margin-bottom:8px;">FEATURES</div>
          <div class="pd-features">
            ${p.features.map(f => `<div class="pd-feature">${CHECK}${f}</div>`).join("")}
          </div>
        </div>

        <aside class="pd-side">
          <div class="eyebrow" style="margin-bottom:20px;">ENQUIRE</div>
          <div class="pd-side-row"><span>Price</span><span class="serif" style="color:var(--accent); font-size:18px;">${formatPrice(p.price)}</span></div>
          <div class="pd-side-row"><span>Type</span><span>${p.type}</span></div>
          <div class="pd-side-row"><span>Location</span><span>${loc.name}</span></div>
          <div class="pd-side-row"><span>Area</span><span>${p.area} m&sup2;</span></div>
          <button class="btn" id="favBtn">Save Property</button>
          <button class="btn btn-ghost" id="compareBtn" style="margin-top:12px;">Add to Compare</button>
        </aside>
      </div>
    </div>
  </section>

  <!-- IMMERSIVE PROPERTY EXPLORER -->
  <section>
    <div class="wrap">
      <div class="section-header reveal">
        <div>
          <div class="eyebrow" style="margin-bottom:16px;">WALK THROUGH</div>
          <h2 class="h-section">Immersive property explorer</h2>
        </div>
        <p class="body">Move through the residence, room by room.</p>
      </div>
      <div class="explorer reveal" id="explorer">
        <div class="explorer-hint">DRAG TO LOOK AROUND</div>
        <div class="explorer-scrim"></div>
        <div class="explorer-label">
          <div class="eyebrow" id="explorerEyebrow">ROOM</div>
          <h3 id="explorerTitle">Living Room</h3>
        </div>
        <div class="explorer-hotspots" id="explorerHotspots"></div>
      </div>
    </div>
  </section>

  <!-- GALLERY -->
  <section class="section-tight" style="padding-top:0;">
    <div class="wrap">
      <div class="eyebrow" style="margin-bottom:24px;">GALLERY</div>
      <div class="pd-gallery">
        ${INTERIORS.map(i => `<img src="${i.image}" alt="${i.name}" loading="lazy">`).join("")}
      </div>
    </div>
  </section>

  <!-- SIMILAR PROPERTIES -->
  <section>
    <div class="wrap">
      <div class="section-header reveal">
        <div>
          <div class="eyebrow" style="margin-bottom:16px;">YOU MAY ALSO LIKE</div>
          <h2 class="h-section">Similar properties</h2>
        </div>
        <a href="properties.html" class="btn-text">View all<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
      </div>
      <div class="similar-strip stagger" id="similarGrid"></div>
    </div>
  </section>

  <!-- FINAL CTA -->
  <section class="section-tight" style="padding-bottom:0;">
    <div class="cta-band reveal">
      <img src="assets/interiors/terrace.jpg" alt="">
      <div class="cta-band-content">
        <div class="eyebrow">READY TO SEE MORE?</div>
        <h2 class="h-section">Speak with Nova Estates</h2>
        <p class="body-lg">Arrange a private viewing of ${p.name} or explore similar residences in ${loc.name}.</p>
        <a href="contact.html" class="btn">Get in Touch</a>
      </div>
    </div>
  </section>
`;

initShared("properties");

// Favorite / Compare buttons
const favBtn = document.getElementById("favBtn");
const compareBtn = document.getElementById("compareBtn");
function syncButtons(){
  favBtn.textContent = Store.isFavorite(p.id) ? "Saved ✓" : "Save Property";
  compareBtn.textContent = Store.isCompared(p.id) ? "Added to Compare" : "Add to Compare";
}
syncButtons();
favBtn.addEventListener("click", () => { Store.toggleFavorite(p.id); syncButtons(); });
compareBtn.addEventListener("click", () => { Store.toggleCompare(p.id); syncButtons(); });

// Similar properties (same location, excluding current)
const similar = PROPERTIES.filter(x => x.locationId === p.locationId && x.id !== p.id).slice(0, 3);
const fallback = PROPERTIES.filter(x => x.id !== p.id).slice(0, 3);
const similarList = similar.length ? similar : fallback;
const similarGrid = document.getElementById("similarGrid");
similarGrid.innerHTML = similarList.map(propertyCardHTML).join("");
bindPropertyCardEvents(similarGrid);

/* ==========================================================================
   IMMERSIVE PROPERTY EXPLORER
   ========================================================================== */
const explorer = document.getElementById("explorer");
const hotspotsEl = document.getElementById("explorerHotspots");
const titleEl = document.getElementById("explorerTitle");
const eyebrowEl = document.getElementById("explorerEyebrow");

let activeIndex = 0;
let layers = [];

INTERIORS.forEach((room, i) => {
  const layer = document.createElement("div");
  layer.className = "explorer-scene explorer-fade" + (i === 0 ? " active" : "");
  layer.innerHTML = `<img src="${room.image}" alt="${room.name}">`;
  explorer.insertBefore(layer, explorer.firstChild);
  layers.push(layer);
});

hotspotsEl.innerHTML = INTERIORS.map((room, i) =>
  `<button class="explorer-hotspot ${i===0?'active':''}" data-index="${i}">${room.name.toUpperCase()}</button>`
).join("");

function goToRoom(index){
  if(index === activeIndex) return;
  layers[activeIndex].classList.remove("active");
  layers[index].classList.add("active");
  hotspotsEl.querySelectorAll(".explorer-hotspot").forEach((b,i) => b.classList.toggle("active", i === index));
  titleEl.textContent = INTERIORS[index].name;
  eyebrowEl.textContent = "ROOM " + (index + 1) + " OF " + INTERIORS.length;
  activeIndex = index;
}

hotspotsEl.querySelectorAll(".explorer-hotspot").forEach(btn => {
  btn.addEventListener("click", () => goToRoom(parseInt(btn.dataset.index)));
});
eyebrowEl.textContent = "ROOM 1 OF " + INTERIORS.length;

// Subtle parallax on mouse move / drag-to-look
let isDragging = false;
let startX = 0;

function applyParallax(offsetX){
  const img = layers[activeIndex].querySelector("img");
  const max = 18;
  const shift = Math.max(-max, Math.min(max, offsetX));
  img.style.transform = `scale(1.14) translateX(${shift}px)`;
}

explorer.addEventListener("mousemove", (e) => {
  if(isDragging) return;
  const rect = explorer.getBoundingClientRect();
  const relX = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1..1
  explorer.classList.add("parallax-active");
  applyParallax(relX * -14);
});
explorer.addEventListener("mouseleave", () => {
  explorer.classList.remove("parallax-active");
  const img = layers[activeIndex].querySelector("img");
  img.style.transform = "";
});

explorer.addEventListener("pointerdown", (e) => {
  isDragging = true;
  startX = e.clientX;
  explorer.classList.add("parallax-active");
});
window.addEventListener("pointermove", (e) => {
  if(!isDragging) return;
  const delta = e.clientX - startX;
  applyParallax(delta * 0.15);
});
window.addEventListener("pointerup", () => {
  if(!isDragging) return;
  isDragging = false;
  const img = layers[activeIndex].querySelector("img");
  img.style.transition = "transform .5s ease";
  img.style.transform = "";
  setTimeout(() => { img.style.transition = ""; }, 500);
});
