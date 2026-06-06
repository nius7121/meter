const form = document.querySelector('#route-form');
const startInput = document.querySelector('#start-input');
const endInput = document.querySelector('#end-input');
const output = document.querySelector('#output');
const status = document.querySelector('#status');
const mapLinkContainer = document.querySelector('#map-link-container');
const mapLink = document.querySelector('#map-link');

const NOMINATIM_BASE = 'https://nominatim.openstreetmap.org/search';

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const startPlace = startInput.value.trim();
  const endPlace = endInput.value.trim();

  if (!startPlace || !endPlace) {
    showError('출발지와 도착지를 모두 입력해 주세요.');
    return;
  }

  setStatus('검색 중입니다...');
  mapLinkContainer.hidden = true;

  try {
    const [startData, endData] = await Promise.all([
      geocodePlace(startPlace),
      geocodePlace(endPlace),
    ]);

    if (!startData || !endData) {
      showError('출발지 또는 도착지를 찾을 수 없습니다. 실제 명칭을 입력해 주세요.');
      return;
    }

    const distanceKm = calculateDistance(
      parseFloat(startData.lat),
      parseFloat(startData.lon),
      parseFloat(endData.lat),
      parseFloat(endData.lon)
    );

    showResult(startData.display_name, endData.display_name, distanceKm);
    updateMapLink(startData, endData);
  } catch (error) {
    showError('검색 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    console.error(error);
  }
});

async function geocodePlace(query) {
  const url = `${NOMINATIM_BASE}?format=json&limit=1&addressdetails=1&accept-language=ko&q=${encodeURIComponent(query)}`;
  const response = await fetch(url, {
    headers: {
      'Accept': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Nominatim 요청 실패: ${response.status}`);
  }

  const results = await response.json();
  return results[0] || null;
}

function calculateDistance(lat1, lon1, lat2, lon2) {
  const toRad = (value) => (value * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function showResult(startName, endName, distanceKm) {
  output.innerHTML = `
    <p class="result-title">검색 결과</p>
    <p class="result"><strong>출발지:</strong> ${escapeHtml(startName)}</p>
    <p class="result"><strong>도착지:</strong> ${escapeHtml(endName)}</p>
    <p class="result-value">총 거리: <strong>${distanceKm.toFixed(2)} km</strong></p>
  `;
  mapLinkContainer.hidden = false;
}

function updateMapLink(startData, endData) {
  const from = `${startData.lat},${startData.lon}`;
  const to = `${endData.lat},${endData.lon}`;
  mapLink.href = `https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${from};${to}`;
}

function showError(message) {
  output.innerHTML = `<p class="status error">${escapeHtml(message)}</p>`;
  mapLinkContainer.hidden = true;
}

function setStatus(message) {
  output.innerHTML = `<p class="status">${escapeHtml(message)}</p>`;
}

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
