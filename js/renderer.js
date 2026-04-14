/* ============================================================
   TripGenius — Result Renderer
   ============================================================
   Builds the HTML for displaying generated trip results.
   ============================================================ */

/**
 * Render the complete trip result
 * @param {object} trip - Parsed trip data from the AI
 * @returns {string} HTML string
 */
function renderTrip(trip) {
  const currency = getSelectedCurrency();
  const sym = trip.currencySymbol || currency.symbol;
  const total = trip.totalBudget || 1;
  const budget = trip.budget || {};

  let html = '';

  // Back button
  html += `
    <button class="back-btn" onclick="showPage('plan')">
      ${ICONS.chevronLeft} Plan Another Trip
    </button>`;

  // Trip Header
  html += renderTripHeader(trip, sym, total);

  // Budget Breakdown
  html += renderBudgetBreakdown(budget, sym, total);

  // Day-by-Day Itinerary
  html += renderItinerary(trip.itinerary);

  // Hotel Recommendations
  html += renderHotels(trip.hotels);

  // Local Food Spots
  html += renderFoodSpots(trip.foodSpots);

  // Travel Tips
  if (trip.travelTips && trip.travelTips.length > 0) {
    html += renderTravelTips(trip.travelTips);
  }

  // Packing List
  html += renderPackingList(trip.packingList);

  // Emergency Information
  html += renderEmergency(trip.emergency);

  // Export button
  html += `
    <div style="margin-top:24px;">
      <button class="btn btn-secondary" onclick="exportTrip()">
        ${ICONS.download} Save as Text
      </button>
    </div>`;

  return html;
}

/* ---- Section Renderers ---- */

function renderTripHeader(trip, sym, total) {
  return `
    <div class="trip-header">
      <h2>📍 ${escapeHtml(trip.destination)}</h2>
      <p>${escapeHtml(trip.dates)}</p>
      <div class="badges">
        <div class="badge">${ICONS.calendar} ${escapeHtml(trip.duration)}</div>
        <div class="badge">${ICONS.dollar} ${sym}${formatNumber(total)} budget</div>
      </div>
    </div>`;
}

function renderBudgetBreakdown(budget, sym, total) {
  const categories = [
    ['Accommodation', budget.accommodation],
    ['Food & Dining', budget.food],
    ['Transport', budget.transport],
    ['Activities', budget.activities],
  ];

  let rows = '';
  categories.forEach(([name, value]) => {
    const pct = calcPercent(value, total);
    rows += `
      <div class="budget-row">
        <div class="budget-label">
          <span>${name}</span>
          <span>${sym}${formatNumber(value)}</span>
        </div>
        <div class="budget-bar-bg">
          <div class="budget-bar" style="width:${pct}%"></div>
        </div>
      </div>`;
  });

  return `
    <div class="sec-title">${ICONS.dollarLg} Budget Breakdown</div>
    <div class="budget-card">${rows}</div>`;
}

function renderItinerary(itinerary) {
  if (!itinerary || itinerary.length === 0) return '';

  let cards = '';
  itinerary.forEach((day, index) => {
    const title = day.title ? ` — ${escapeHtml(day.title)}` : '';
    cards += `
      <div class="day-card" style="animation-delay:${index * 80}ms">
        <div class="day-title">
          <span class="day-number">${day.day}</span>
          Day ${day.day}${title}
        </div>
        <div class="time-block">
          <div class="time-label">☀️ Morning</div>
          <div class="time-desc">${escapeHtml(day.morning)}</div>
        </div>
        <div class="time-block">
          <div class="time-label">🌤️ Afternoon</div>
          <div class="time-desc">${escapeHtml(day.afternoon)}</div>
        </div>
        <div class="time-block">
          <div class="time-label">🌙 Evening</div>
          <div class="time-desc">${escapeHtml(day.evening)}</div>
        </div>
      </div>`;
  });

  return `
    <div class="sec-title">${ICONS.calendarLg} Day-by-Day Itinerary</div>
    ${cards}`;
}

function renderHotels(hotels) {
  if (!hotels || hotels.length === 0) return '';

  let cards = '';
  hotels.forEach((h) => {
    cards += `
      <div class="info-card">
        <h3>🏨 ${escapeHtml(h.name)}</h3>
        <p>${escapeHtml(h.description)}</p>
        <div class="price-tag">${escapeHtml(h.priceRange || '')}</div>
      </div>`;
  });

  return `
    <div class="sec-title">${ICONS.hotel} Hotel Recommendations</div>
    ${cards}`;
}

function renderFoodSpots(foodSpots) {
  if (!foodSpots || foodSpots.length === 0) return '';

  let cards = '';
  foodSpots.forEach((f) => {
    if (typeof f === 'string') {
      // Simple string format
      cards += `
        <div class="info-card">
          <h3>🍽️ ${escapeHtml(f)}</h3>
        </div>`;
    } else {
      // Object format with name, specialty, priceRange
      cards += `
        <div class="info-card">
          <h3>🍽️ ${escapeHtml(f.name)}</h3>
          ${f.specialty ? `<p>${escapeHtml(f.specialty)}</p>` : ''}
          ${f.priceRange ? `<div class="price-tag">${escapeHtml(f.priceRange)}</div>` : ''}
        </div>`;
    }
  });

  return `
    <div class="sec-title">${ICONS.coffee} Local Food Spots</div>
    ${cards}`;
}

function renderTravelTips(tips) {
  let items = '';
  tips.forEach((tip) => {
    items += `
      <div class="pack-item">
        <span class="pack-dot"></span>
        <span>${escapeHtml(tip)}</span>
      </div>`;
  });

  return `
    <div class="sec-title">${ICONS.lightbulb} Travel Tips</div>
    <div class="packing-card">${items}</div>`;
}

function renderPackingList(packingList) {
  if (!packingList || packingList.length === 0) return '';

  let items = '';
  packingList.forEach((item) => {
    items += `
      <div class="pack-item">
        <span class="pack-dot"></span>
        <span>${escapeHtml(item)}</span>
      </div>`;
  });

  return `
    <div class="sec-title">${ICONS.bag} Packing List</div>
    <div class="packing-card">${items}</div>`;
}

function renderEmergency(emergency) {
  if (!emergency) return '';

  const em = emergency;
  let hospitalsList = '';
  (em.hospitals || []).forEach((h) => {
    hospitalsList += `<div class="emergency-sub">• ${escapeHtml(h)}</div>`;
  });

  return `
    <div class="sec-title">${ICONS.alertCircle} Emergency Information</div>
    <div class="emergency-card">
      <div class="emergency-row"><strong>🚔 Police:</strong> ${escapeHtml(em.police || 'N/A')}</div>
      <div class="emergency-row"><strong>🚑 Ambulance:</strong> ${escapeHtml(em.ambulance || 'N/A')}</div>
      ${em.tourismHelpline ? `<div class="emergency-row"><strong>📞 Tourism Helpline:</strong> ${escapeHtml(em.tourismHelpline)}</div>` : ''}
      <div class="emergency-row"><strong>🏥 Hospitals:</strong>${hospitalsList}</div>
    </div>`;
}

/* ---- Utilities ---- */

/**
 * Escape HTML entities to prevent XSS
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = String(str);
  return div.innerHTML;
}
