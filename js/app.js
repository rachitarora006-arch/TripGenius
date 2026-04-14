/* ============================================================
   TripGenius — Main Application Controller
   ============================================================
   Handles page navigation, form logic, trip generation
   orchestration, and export functionality.
   No API key required — works entirely offline.
   ============================================================ */

// --------------- State ---------------
let currentTrip = null;

// --------------- DOM Cache ---------------
const $ = (id) => document.getElementById(id);

// --------------- Navigation ---------------

/**
 * Navigate to a page by id
 * @param {string} id - Page identifier (home, plan, result)
 */
function showPage(id) {
  document.querySelectorAll('.page').forEach((p) => p.classList.remove('active'));
  $('page-' + id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --------------- Loading Overlay ---------------

function showLoading() {
  $('loading').classList.add('show');
}

function hideLoading() {
  $('loading').classList.remove('show');
}

// --------------- Error Handling ---------------

function showError(message) {
  const box = $('errBox');
  box.textContent = message;
  box.classList.add('show');
}

function hideError() {
  $('errBox').classList.remove('show');
}

// --------------- Form Validation ---------------

/**
 * Validate all required form fields
 * @returns {object|null} Validated params or null on failure
 */
function validateForm() {
  const destination = $('dest').value.trim();
  const startDate = $('s_date').value;
  const endDate = $('e_date').value;
  const budget = $('budget').value;
  const preferences = $('prefs').value.trim();
  const origin = $('origin').value.trim();

  if (!destination || !startDate || !endDate || !budget) {
    showError('Please fill all required fields.');
    return null;
  }

  if (new Date(endDate) < new Date(startDate)) {
    showError('End date cannot be before the start date.');
    return null;
  }

  const daysDiff = Math.ceil(
    (new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)
  ) + 1;

  if (daysDiff > 30) {
    showError('Trip duration cannot exceed 30 days.');
    return null;
  }

  if (Number(budget) <= 0) {
    showError('Please enter a valid budget amount.');
    return null;
  }

  return { destination, startDate, endDate, budget, preferences, origin };
}

// --------------- Generation ---------------

async function generate() {
  hideError();

  const params = validateForm();
  if (!params) return;

  const genBtn = $('genBtn');
  genBtn.disabled = true;
  showLoading();

  try {
    const trip = await generateTrip(params);
    currentTrip = trip;

    // Save to localStorage for potential later use
    try {
      localStorage.setItem(CONFIG.STORAGE_KEYS.lastTrip, JSON.stringify(trip));
    } catch (e) {
      // Storage quota exceeded — non-critical
    }

    // Render and display
    $('result').innerHTML = renderTrip(trip);
    showPage('result');
  } catch (error) {
    showError(error.message || 'Failed to generate trip. Please try again.');
  } finally {
    hideLoading();
    genBtn.disabled = false;
  }
}

// --------------- Export ---------------

function exportTrip() {
  if (!currentTrip) return;

  const trip = currentTrip;
  const currency = getSelectedCurrency();
  const sym = trip.currencySymbol || currency.symbol;
  const budget = trip.budget || {};

  let text = `TRIPGENIUS — YOUR TRAVEL PLAN\n`;
  text += `${'═'.repeat(40)}\n\n`;
  text += `📍 Destination: ${trip.destination}\n`;
  text += `📅 Dates: ${trip.dates}\n`;
  text += `⏱️ Duration: ${trip.duration}\n`;
  text += `💰 Total Budget: ${sym}${formatNumber(trip.totalBudget)}\n\n`;

  text += `BUDGET BREAKDOWN\n${'─'.repeat(30)}\n`;
  text += `  Accommodation: ${sym}${formatNumber(budget.accommodation)}\n`;
  text += `  Food & Dining: ${sym}${formatNumber(budget.food)}\n`;
  text += `  Transport:     ${sym}${formatNumber(budget.transport)}\n`;
  text += `  Activities:    ${sym}${formatNumber(budget.activities)}\n\n`;

  text += `DAY-BY-DAY ITINERARY\n${'─'.repeat(30)}\n`;
  (trip.itinerary || []).forEach((d) => {
    text += `\nDay ${d.day}${d.title ? ' — ' + d.title : ''}\n`;
    text += `  Morning:   ${d.morning}\n`;
    text += `  Afternoon: ${d.afternoon}\n`;
    text += `  Evening:   ${d.evening}\n`;
  });

  text += `\nHOTEL RECOMMENDATIONS\n${'─'.repeat(30)}\n`;
  (trip.hotels || []).forEach((h) => {
    text += `  • ${h.name} — ${h.description} (${h.priceRange})\n`;
  });

  text += `\nLOCAL FOOD SPOTS\n${'─'.repeat(30)}\n`;
  (trip.foodSpots || []).forEach((f) => {
    if (typeof f === 'string') {
      text += `  • ${f}\n`;
    } else {
      text += `  • ${f.name}${f.specialty ? ' — ' + f.specialty : ''}${f.priceRange ? ' (' + f.priceRange + ')' : ''}\n`;
    }
  });

  if (trip.travelTips) {
    text += `\nTRAVEL TIPS\n${'─'.repeat(30)}\n`;
    trip.travelTips.forEach((t) => (text += `  • ${t}\n`));
  }

  text += `\nPACKING LIST\n${'─'.repeat(30)}\n`;
  (trip.packingList || []).forEach((i) => (text += `  ☐ ${i}\n`));

  const em = trip.emergency || {};
  text += `\nEMERGENCY INFO\n${'─'.repeat(30)}\n`;
  text += `  Police:    ${em.police || 'N/A'}\n`;
  text += `  Ambulance: ${em.ambulance || 'N/A'}\n`;
  if (em.tourismHelpline) text += `  Tourism:   ${em.tourismHelpline}\n`;
  (em.hospitals || []).forEach((h) => (text += `  Hospital:  ${h}\n`));

  text += `\n${'═'.repeat(40)}\n`;
  text += `Generated by TripGenius ✈️\n`;

  // Download
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `TripGenius_${trip.destination?.replace(/[^a-zA-Z0-9]/g, '_') || 'trip'}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// --------------- Currency Selection ---------------

function onCurrencyChange() {
  const select = $('currencySelect');
  if (select) {
    saveCurrency(select.value);
    // Update the budget placeholder
    const currency = getSelectedCurrency();
    $('budget').placeholder = `e.g., ${currency.code === 'INR' ? '50000' : currency.code === 'USD' ? '2000' : '3000'}`;
  }
}

// --------------- Initialization ---------------

function init() {
  // Populate currency dropdown
  const currSelect = $('currencySelect');
  if (currSelect) {
    const saved = getSelectedCurrency();
    CONFIG.CURRENCIES.forEach((c) => {
      const opt = document.createElement('option');
      opt.value = c.code;
      opt.textContent = `${c.symbol} ${c.code}`;
      if (c.code === saved.code) opt.selected = true;
      currSelect.appendChild(opt);
    });
  }

  // Set min date to today for date inputs
  const today = new Date().toISOString().split('T')[0];
  const sDate = $('s_date');
  const eDate = $('e_date');
  if (sDate) sDate.setAttribute('min', today);
  if (eDate) eDate.setAttribute('min', today);

   // Sync end date min with start date
  if (sDate && eDate) {
    sDate.addEventListener('change', () => {
      eDate.setAttribute('min', sDate.value);
      if (eDate.value && eDate.value < sDate.value) {
        eDate.value = sDate.value;
      }
    });
  }

  // Pre-fill API key and show status
  updateApiStatus();
  const savedKey = getApiKey();
  if (savedKey) {
    const apiInput = $('apiKeyInput');
    if (apiInput) apiInput.value = savedKey;
  }
}

// --------------- API Key Management ---------------

function handleApiKeySave() {
  const input = $('apiKeyInput');
  const key = input ? input.value.trim() : '';
  if (key) {
    saveApiKey(key);
    updateApiStatus();
  } else {
    // Clear the key
    try {
      localStorage.removeItem(CONFIG.STORAGE_KEYS.apiKey);
    } catch (e) {}
    updateApiStatus();
  }
}

function updateApiStatus() {
  const status = $('apiStatus');
  if (!status) return;
  const key = getApiKey();
  if (key) {
    status.innerHTML = '<span style="color:#10b981;">✅ API Key saved — real-time AI mode active for all destinations</span>';
  } else {
    status.innerHTML = '<span style="color:var(--text-muted);">ℹ️ No key set — using offline curated data (40+ destinations)</span>';
  }
}

// Run init when DOM is ready
document.addEventListener('DOMContentLoaded', init);
