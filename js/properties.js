
const fLocation = document.getElementById("fLocation");
const fType = document.getElementById("fType");
const fPrice = document.getElementById("fPrice");
const fBeds = document.getElementById("fBeds");
const fArea = document.getElementById("fArea");
const sortSelect = document.getElementById("sortSelect");
const grid = document.getElementById("propertyGrid");
const chipsEl = document.getElementById("filterChips");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

// Populate location filter
LOCATIONS.forEach(l => {
  const opt = document.createElement("option");
  opt.value = l.id; opt.textContent = l.name;
  fLocation.appendChild(opt);
});

// Read initial state from URL
const params = new URLSearchParams(window.location.search);
if(params.get("location")) fLocation.value = params.get("location");
if(params.get("type")) fType.value = params.get("type");
if(params.get("price")) fPrice.value = params.get("price");
if(params.get("beds")) fBeds.value = params.get("beds");

function currentFilters(){
  return {
    location: fLocation.value,
    type: fType.value,
    price: fPrice.value,
    beds: fBeds.value,
    area: fArea.value,
    sort: sortSelect.value
  };
}

function applyFilters(){
  const f = currentFilters();
  let list = PROPERTIES.filter(p => {
    if(f.location && p.locationId !== f.location) return false;
    if(f.type && p.type !== f.type) return false;
    if(f.beds && p.bedrooms < parseInt(f.beds)) return false;
    if(f.area && p.area < parseInt(f.area)) return false;
    if(f.price){
      const [min, max] = f.price.split("-").map(Number);
      if(p.price < min || p.price > max) return false;
    }
    return true;
  });

  if(f.sort === "price-asc") list.sort((a,b) => a.price - b.price);
  else if(f.sort === "price-desc") list.sort((a,b) => b.price - a.price);
  else if(f.sort === "area-desc") list.sort((a,b) => b.area - a.area);

  renderChips(f);
  resultCount.textContent = `${list.length} ${list.length === 1 ? "PROPERTY" : "PROPERTIES"} FOUND`;

  if(list.length === 0){
    grid.style.display = "none";
    emptyState.style.display = "block";
  } else {
    grid.style.display = "grid";
    emptyState.style.display = "none";
    grid.innerHTML = list.map(propertyCardHTML).join("");
    bindPropertyCardEvents(grid);
  }

  updateURL(f);
}

function renderChips(f){
  const chips = [];
  if(f.location) chips.push({ key:"location", label: locationById(f.location)?.name });
  if(f.type) chips.push({ key:"type", label: f.type });
  if(f.price){
    const labelMap = {
      "0-1000000": "Under $1M",
      "1000000-3000000": "$1M – $3M",
      "3000000-6000000": "$3M – $6M",
      "6000000-999999999": "$6M+"
    };
    chips.push({ key:"price", label: labelMap[f.price] });
  }
  if(f.beds) chips.push({ key:"beds", label: f.beds + "+ Beds" });
  if(f.area) chips.push({ key:"area", label: f.area + "m² +" });

  if(chips.length === 0){ chipsEl.innerHTML = ""; return; }
  chipsEl.innerHTML = chips.map(c => `<span class="chip">${c.label}<button data-chip="${c.key}" aria-label="Remove filter">&times;</button></span>`).join("");
  chipsEl.querySelectorAll("[data-chip]").forEach(btn => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.chip;
      if(key === "location") fLocation.value = "";
      if(key === "type") fType.value = "";
      if(key === "price") fPrice.value = "";
      if(key === "beds") fBeds.value = "";
      if(key === "area") fArea.value = "";
      applyFilters();
    });
  });
}

function updateURL(f){
  const p = new URLSearchParams();
  if(f.location) p.set("location", f.location);
  if(f.type) p.set("type", f.type);
  if(f.price) p.set("price", f.price);
  if(f.beds) p.set("beds", f.beds);
  const qs = p.toString();
  history.replaceState(null, "", qs ? "?" + qs : "properties.html");
}

[fLocation, fType, fPrice, fBeds, fArea, sortSelect].forEach(el => el.addEventListener("change", applyFilters));

document.getElementById("clearFilters").addEventListener("click", () => {
  [fLocation, fType, fPrice, fBeds, fArea].forEach(el => el.value = "");
  sortSelect.value = "default";
  applyFilters();
});
document.getElementById("emptyClear").addEventListener("click", () => document.getElementById("clearFilters").click());

initShared("properties");
applyFilters();
