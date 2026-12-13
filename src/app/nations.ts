// Which nation each location natively belongs to, keyed by place ID.
// Nations are shown in this order; locations not listed go in a final "Unaligned" section.

export interface Nation {
  name: string;
  /** Accent colour for the section heading. */
  color: string;
  /** Element medallion shown beside the heading (served from element-icons/). */
  icon?: string;
  placeIds: ReadonlySet<string>;
}

export const NATIONS: readonly Nation[] = [
  {
    name: 'Wind Nomads',
    color: '#e8c873',
    icon: 'element-icons/air.png',
    placeIds: new Set([
      '18550505111', // Eastern Monastery
      '18550663935', // Southern Monastery
      '18550744407', // Western Monastery
    ]),
  },
  {
    name: 'Aqua Tribes',
    color: '#5fa8d9',
    icon: 'element-icons/water.png',
    placeIds: new Set([
      '18550612563', // Northern Tundra
      '18550730026', // Southern Tundra
      '18550723484', // The Swamp
    ]),
  },
  {
    name: 'Rock Kingdom',
    color: '#7fb069',
    icon: 'element-icons/earth.png',
    placeIds: new Set([
      '5926199404', // Central Rift
      '18550564153', // Harbor Town
      '18550572830', // Isolated Isle
      '18550624677', // King's Peak
      '18550645987', // Southeastern Badlands
      '18550475726', // The Conqueror's City
      '18550486514', // The Desert
      '18550401548', // The Impenetrable City
    ]),
  },
  {
    name: 'Flame Nation',
    color: '#e0674a',
    icon: 'element-icons/fire.png',
    placeIds: new Set([
      '91989799959179', // Cinder Island
      '18550542189', // Imperial Mainland
      '18550601163', // Moon Island
      '18550522663', // Spark Fountain City
      '18550763694', // Whale Tail Island
    ]),
  },
];

export const UNALIGNED: Omit<Nation, 'placeIds'> = { name: 'Unaligned', color: '#9c927c' };
