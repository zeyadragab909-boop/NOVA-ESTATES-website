
const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const loc = locationById(id) || LOCATIONS[0];
const properties = propertiesByLocation(loc.id);
const types = [...new Set(properties.map(p => p.type))];

document.title = `${loc.name} — Nova Estates`;

const root = document.getElementById("locationRoot");
root.innerHTML = `
  <section class="location-hero">
    <img src="${loc.image}" alt="${loc.name}">
    <div class="hero-scrim"></div>
    <div class="location-hero-content">
      <div class="eyebrow" style="color:var(--accent); margin-bottom:14px;">${loc.country.toUpperCase()}</div>
      <h1 class="h-page">${loc.name}</h1>
    </div>
  </section>

  <section>
    <div class="wrap">
      <div class="pd-grid">
        <div>
          <div class="eyebrow" style="margin-bottom:16px;">INTRODUCTION</div>
          <h2 class="h-section" style="margin-bottom:24px;">Life in ${loc.name}</h2>
          <p class="body-lg">${loc.description}</p>
        </div>
        <aside class="pd-side" style="position:static;">
          <div class="eyebrow" style="margin-bottom:20px;">AT A GLANCE</div>
          <div class="pd-side-row"><span>Country</span><span>${loc.country}</span></div>
          <div class="pd-side-row"><span>Available properties</span><span>${properties.length}</span></div>
          <div class="pd-side-row"><span>Property types</span><span>${types.join(", ") || "—"}</span></div>
          <a href="properties.html?location=${loc.id}" class="btn" style="margin-top:20px; width:100%; justify-content:center;">Explore Properties</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="section-tight">
    <div class="wrap">
      <div class="section-header reveal">
        <div>
          <div class="eyebrow" style="margin-bottom:16px;">LIFESTYLE</div>
          <h2 class="h-section">What to expect</h2>
        </div>
      </div>
      <div class="lifestyle-grid stagger">
        ${loc.lifestyle.map(item => `
          <div class="value-item reveal">
            <div class="value-num">—</div>
            <h3>${item.title}</h3>
            <p class="body">${item.text}</p>
          </div>
        `).join("")}
      </div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <div class="section-header reveal">
        <div>
          <div class="eyebrow" style="margin-bottom:16px;">AVAILABLE NOW</div>
          <h2 class="h-section">Featured properties in ${loc.name}</h2>
        </div>
        <a href="properties.html?location=${loc.id}" class="btn-text">View all<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
      </div>
      <div class="property-grid stagger" id="locPropertyGrid"></div>
    </div>
  </section>
`;

const grid = document.getElementById("locPropertyGrid");
const list = properties.length ? properties : PROPERTIES.slice(0,3);
grid.innerHTML = list.map(propertyCardHTML).join("");
bindPropertyCardEvents(grid);

initShared("locations");
