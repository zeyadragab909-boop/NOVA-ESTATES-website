
const grid = document.getElementById("locationsGrid");
grid.innerHTML = LOCATIONS.map(l => `
  <a href="location.html?id=${l.id}" class="loc-card reveal">
    <div class="loc-card-media">
      <img src="${l.image}" alt="${l.name}" loading="lazy">
    </div>
    <div class="loc-card-body">
      <h3 class="h-card">${l.name}</h3>
      <p class="body" style="margin-top:8px;">${l.description}</p>
      <div class="p-card-foot">
        <span class="label-sm">${locationPropertyCount(l.id)} PROPERTIES</span>
        <span class="p-card-view">Explore<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
      </div>
    </div>
  </a>
`).join("");

grid.querySelectorAll(".reveal").forEach((el, i) => el.style.setProperty("--i", i));

initShared("locations");
