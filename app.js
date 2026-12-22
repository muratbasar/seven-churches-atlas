'use strict';

// Representative points from Wikidata P625, rounded to five decimal places.
// Positions stand for city areas, not first-century meeting houses.
const letters = [
  [
    1,
    'Ephesus',
    'Selçuk',
    2,
    '1–7',
    37.93972,
    27.34083,
    'Q47611',
    'What do the readers keep doing well, and what have they left behind?',
  ],
  [
    2,
    'Smyrna',
    'İzmir',
    2,
    '8–11',
    38.41889,
    27.13778,
    'Q2827071',
    'Which two descriptions of wealth appear together? Compare them with the last letter.',
  ],
  [
    3,
    'Pergamum',
    'Bergama',
    2,
    '12–17',
    39.13216,
    27.18421,
    'Q69567912',
    'Who is mentioned by name? What does the reader learn about that person?',
  ],
  [
    4,
    'Thyatira',
    'Akhisar',
    2,
    '18–29',
    38.92083,
    27.84167,
    'Q1135603',
    'How do the recent deeds of this community compare with its earlier ones?',
  ],
  [
    5,
    'Sardis',
    'Sart',
    3,
    '1–6',
    38.48831,
    28.04029,
    'Q232615',
    'How does the community’s reputation compare with the warning it receives?',
  ],
  [
    6,
    'Philadelphia',
    'Alaşehir',
    3,
    '7–13',
    38.35,
    28.51667,
    'Q2085773',
    'What image describes an opportunity for people with little strength?',
  ],
  [
    7,
    'Laodicea',
    'Denizli',
    3,
    '14–22',
    37.83583,
    29.1075,
    'Q849709',
    'Which three things does the speaker offer to people who feel they have enough?',
  ],
].map(([number, city, town, chapter, verses, lat, lon, id, prompt]) => ({
  number,
  city,
  town,
  chapter,
  reference: 'Revelation ' + chapter + ':' + verses,
  lat,
  lon,
  id,
  prompt,
}));

function selectChapter(chapter) {
  if (chapter === 'all') return [...letters];
  if (!['2', '3'].includes(String(chapter))) throw new RangeError('Choose all, 2 or 3');
  return letters.filter((place) => String(place.chapter) === String(chapter));
}

// Local equirectangular projection. Keep the same extent across both chapters.
function plot(place) {
  const scale = 210;
  const x = 200 + (place.lon - 28.12) * Math.cos((38.5 * Math.PI) / 180) * scale;
  const y = 200 - (place.lat - 38.48) * scale;
  return [x, y];
}

function geoJSON(chapter) {
  return {
    type: 'FeatureCollection',
    features: selectChapter(chapter).map((place) => ({
      type: 'Feature',
      properties: {
        order: place.number,
        ancient: place.city,
        near: place.town,
        reading: place.reference,
        wikidata: place.id,
        precision: 'approximate city area',
      },
      geometry: { type: 'Point', coordinates: [place.lon, place.lat] },
    })),
  };
}

function setupAtlas() {
  const el = (key) => document.getElementById('atlas-' + key);
  const positions = ['', '', '', '', '', 'north', 'south', 'west'];
  let places;
  let selected = 0;
  function show(i) {
    if (i < 0 || i >= places.length) return;
    selected = i;
    const place = places[i];
    for (const [j, button] of el('pins').querySelectorAll('button').entries()) {
      if (j === i) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    }
    el('title').textContent = place.city;
    el('location').textContent =
      'Near ' + place.town + ' · ' + place.lat.toFixed(2) + '° N, ' + place.lon.toFixed(2) + '° E';
    el('ref').textContent = 'Letter ' + place.number + ' · ' + place.reference;
    el('question').textContent = place.prompt;
    el('prev').disabled = i === 0;
    el('next').disabled = i === places.length - 1;
  }
  function build() {
    places = selectChapter(el('chapter').value);
    el('pins').replaceChildren();
    el('print').replaceChildren();
    el('line').setAttribute('points', places.map((p) => plot(p).join(',')).join(' '));
    const modern = el('mode').value === 'modern';
    for (const [i, place] of places.entries()) {
      const [x, y] = plot(place);
      const pin = document.createElement('button');
      pin.className = positions[place.number];
      pin.type = 'button';
      pin.style.left = x / 4 + '%';
      pin.style.top = y / 4 + '%';
      const label = document.createElement('span');
      label.textContent = modern ? place.town : place.city;
      pin.append(String(place.number), label);
      pin.setAttribute(
        'aria-label',
        place.number + ' ' + label.textContent + ', ' + place.reference,
      );
      pin.addEventListener('click', () => {
        show(i);
        if (window.matchMedia('(max-width:759px)').matches) {
          el('reading').scrollIntoView({ block: 'nearest' });
        }
      });
      el('pins').append(pin);
      const row = document.createElement('li');
      row.value = place.number;
      row.textContent = [place.city, place.town, place.reference, place.prompt].join(' · ');
      el('print').append(row);
    }
    el('summary').textContent =
      'Export ' + places.length + ' places with both names, coordinates and reading references.';
    show(0);
  }
  el('mode').addEventListener('change', () => {
    const index = selected;
    build();
    show(index);
  });
  el('chapter').addEventListener('change', build);
  el('prev').addEventListener('click', () => show(selected - 1));
  el('next').addEventListener('click', () => show(selected + 1));
  el('export').addEventListener('click', () => {
    const chapter = el('chapter').value;
    const blob = new Blob([JSON.stringify(geoJSON(chapter), null, 2)], {
      type: 'application/geo+json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'revelation-' + chapter + '.geojson';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  build();
}

if (typeof module !== 'undefined') module.exports = { selectChapter, geoJSON, plot };
if (typeof document !== 'undefined') setupAtlas();

if (typeof document !== 'undefined') {
  document.getElementById('print-plan').addEventListener('click', () => window.print());
}
