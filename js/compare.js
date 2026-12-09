
const content = document.getElementById("compareContent");

function render(){
  const ids = Store.compare();
  const items = ids.map(id => propertyById(id)).filter(Boolean);

  if(items.length === 0){
    content.innerHTML = `
      <div class="empty-state">
        <h3 class="h-section">Nothing to compare yet</h3>
        <p class="body">Add properties from the collection to compare them side by side.</p>
        <a href="properties.html" class="btn">Browse Properties</a>
      </div>
    `;
    return;
  }

  const rows = [
    { label: "Price", get: p => `<span style="color:var(--accent); font-family:var(--serif); font-size:18px;">${formatPrice(p.price)}</span>` },
    { label: "Location", get: p => locationById(p.locationId)?.name || "" },
    { label: "Type", get: p => p.type },
    { label: "Bedrooms", get: p => p.bedrooms },
    { label: "Bathrooms", get: p => p.bathrooms },
    { label: "Area", get: p => p.area + " m&sup2;" },
    { label: "Amenities", get: p => p.features.slice(0,4).join(", ") }
  ];

  content.innerHTML = `
    <div class="compare-scroll">
      <table class="compare-table">
        <thead>
          <tr>
            <th></th>
            ${items.map(p => `
              <td class="compare-col-media">
                <img src="${p.image}" alt="${p.name}">
                <div class="h-card" style="margin-top:12px;">${p.name}</div>
                <a href="property.html?id=${p.id}" class="btn-text" style="margin-top:10px;">View<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
                <button class="compare-remove" data-remove="${p.id}">Remove</button>
              </td>
            `).join("")}
          </tr>
        </thead>
        <tbody>
          ${rows.map(row => `
            <tr>
              <th>${row.label}</th>
              ${items.map(p => `<td>${row.get(p)}</td>`).join("")}
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
    <div style="margin-top:32px;">
      <button class="filter-clear" id="clearAllCompare">Clear all</button>
    </div>
  `;

  content.querySelectorAll("[data-remove]").forEach(btn => {
    btn.addEventListener("click", () => {
      Store.removeCompare(btn.dataset.remove);
      render();
    });
  });
  document.getElementById("clearAllCompare").addEventListener("click", () => {
    Store.clearCompare();
    render();
  });
}

document.addEventListener("nova:compare-changed", render);
render();
initShared("compare");
