# Seven Churches Atlas

Find the seven churches of Revelation on a regional map, match ancient cities with modern towns and follow the passages in order.

[Open the interactive tool](https://muratbasar.github.io/seven-churches-atlas/) · [Download the project](https://github.com/muratbasar/seven-churches-atlas/archive/refs/heads/main.zip)

## Read and map the letters

Switch between ancient names and modern places. Choose Revelation 3 to follow Sardis, Philadelphia and Laodicea, then download a GeoJSON FeatureCollection with just those three places. Coordinates are in longitude, latitude order.

The dotted line follows the order of the letters in Revelation 1:11, not a driving route. Each pin represents an approximate area, not a particular church building or visitor entrance.

The [Seven Churches overview](https://goturkiye.com/faith/the-seven-churches-of-revelation) provides regional context. Coordinates use [Wikidata structured data](https://www.wikidata.org/wiki/Wikidata:Licensing) (CC0, property P625). Item IDs travel with each exported feature.

## Run locally

Extract the archive and open `index.html` in a browser. The tool works from the local files without a build step or a network connection. It keeps inputs in the tab and uses no analytics or external scripts. Use **Print** to save a PDF.

The calculations and interface live in `app.js`. Run `node --test test.cjs` with Node.js 20 or newer to check the logic. No packages are required.

## Planning references

These related pages on **bibleturkeytours.com** are part of the publisher’s travel portfolio.

- [Biblical Turkey Tours](https://bibleturkeytours.com/) — Explore the regions associated with the New Testament.
- [Seven Churches of Revelation Tour](https://bibleturkeytours.com/tours/seven-churches/) — Compare the text’s order with a travel itinerary.
- [Christian Tours in Turkey](https://bibleturkeytours.com/tours/) — Look at longer routes that include other early Christian sites.
