
// Featured properties — one distinctive pick per location, 6 total
const featured = ["azure-villa-dubai","dune-mansion-riyadh","palm-beach-villa-north-coast","meridian-penthouse-dubai","still-water-mansion-north-coast","form-house-new-cairo"]
  .map(id => PROPERTIES.find(p => p.id === id))
  .filter(Boolean);

const grid = document.getElementById("featuredGrid");
grid.innerHTML = featured.map(propertyCardHTML).join("");
bindPropertyCardEvents(grid);

// Locations row
const locRow = document.getElementById("locRow");
locRow.innerHTML = LOCATIONS.map(l => `
  <a href="location.html?id=${l.id}" class="loc-cell">
    <img src="${l.image}" alt="${l.name}">
    <div class="loc-cell-content">
      <div class="loc-cell-name serif">${l.name}</div>
      <div class="loc-cell-count">${locationPropertyCount(l.id)} PROPERTIES</div>
    </div>
  </a>
`).join("");

// Interior strip
const strip = document.getElementById("interiorStrip");
strip.innerHTML = INTERIORS.map(i => `
  <figure>
    <img src="${i.image}" alt="${i.name}">
    <figcaption>${i.name.toUpperCase()}</figcaption>
  </figure>
`).join("");

// Hero search -> redirect to properties page with query params
document.getElementById("heroSearch").addEventListener("submit", (e) => {
  e.preventDefault();
  const params = new URLSearchParams();
  const loc = document.getElementById("sLocation").value;
  const type = document.getElementById("sType").value;
  const price = document.getElementById("sPrice").value;
  const beds = document.getElementById("sBeds").value;
  if(loc) params.set("location", loc);
  if(type) params.set("type", type);
  if(price) params.set("price", price);
  if(beds) params.set("beds", beds);
  window.location.href = "properties.html" + (params.toString() ? "?" + params.toString() : "");
});

initShared("home");
