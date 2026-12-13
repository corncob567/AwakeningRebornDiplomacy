// Background thumbnail for each location card, keyed by place ID.
// The files live in src/images/place-thumbs/ and are served at place-thumbs/<file>.
// File names are case-sensitive once deployed, so they must match exactly.
// Images are 640px-wide JPGs; full-size originals are kept (untracked) in originals/place-thumbs/.
// Places without an entry get a plain card.

const PLACE_THUMBS: Readonly<Record<string, string>> = {
  '5926199404': 'CentralRift.jpg',
  '91989799959179': 'CinderIsland.jpg',
  '18550505111': 'EasternMonastery.jpg',
  '18550564153': 'HarborTown.jpg',
  '18550542189': 'ImperialMainland.jpg',
  '18550572830': 'IsolatedIsle.jpg',
  '18550624677': 'KingsPeak.jpg',
  '18550612563': 'NorthernTundra.jpg',
  '18550645987': 'SoutheasternBadlands.jpg',
  '18550663935': 'SouthernMonastery.jpg',
  '18550730026': 'SouthernTundra.jpg',
  '18550522663': 'SparkFountainCity.jpg',
  '18550475726': 'ConquerorsCity.jpg', // The Conqueror's City
  '18550486514': 'Desert.jpg', // The Desert
  '18550401548': 'ImpenetrableCity.jpg', // The Impenetrable City
  '18550587132': 'Library.jpg', // The Library
  '18550723484': 'Swamp.jpg', // The Swamp
  '18550744407': 'WesternMonastery.jpg',
  '18550763694': 'WhaleTail.jpg', // Whale Tail Island
};

/** URL of a place's thumbnail, or undefined when it has none. */
export function placeThumb(placeId: string): string | undefined {
  const file = PLACE_THUMBS[placeId];
  return file && `place-thumbs/${file}`;
}
