const test = require('node:test');
const assert = require('node:assert/strict');
const { selectChapter, geoJSON, plot } = require('./app.js');

test('the two readings preserve the sequence of Revelation 1:11', () => {
  assert.deepEqual(selectChapter('all'), [...selectChapter(2), ...selectChapter('3')]);
  assert.deepEqual(
    selectChapter('all').map((p) => p.city),
    ['Ephesus', 'Smyrna', 'Pergamum', 'Thyatira', 'Sardis', 'Philadelphia', 'Laodicea'],
  );
  assert.equal(selectChapter(3)[0].reference, 'Revelation 3:1–6');
  assert.throws(() => selectChapter(1), RangeError);
});

test('the projected pins fit with north above and east right', () => {
  const pins = selectChapter('all').map(plot);
  assert.ok(pins.flat().every((v) => v > 30 && v < 370));
  assert.ok(pins[1][1] < pins[0][1]);
  assert.ok(pins[6][0] > pins[0][0]);
});

test('GeoJSON exports the selected chapter in longitude, latitude order', () => {
  const data = geoJSON('3');
  assert.equal(data.type, 'FeatureCollection');
  assert.equal(data.features.length, 3);
  assert.equal(data.features[0].properties.order, 5);
  assert.equal(data.features[1].properties.near, 'Alaşehir');
  assert.deepEqual(data.features[2].geometry.coordinates, [29.1075, 37.83583]);
  assert.equal(geoJSON('2').features.length, 4);
  assert.equal(geoJSON('all').features.length, 7);
});
