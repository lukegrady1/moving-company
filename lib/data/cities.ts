export type CityRegion = {
  region: string;
  cities: string[];
};

export const SERVICE_AREAS: CityRegion[] = [
  {
    region: "Greater Boston",
    cities: [
      "Boston",
      "Cambridge",
      "Somerville",
      "Brookline",
      "Newton",
      "Medford",
      "Arlington",
      "Watertown",
      "Belmont",
      "Allston",
      "Brighton",
      "Charlestown",
    ],
  },
  {
    region: "North Shore",
    cities: [
      "Lynn",
      "Salem",
      "Beverly",
      "Marblehead",
      "Peabody",
      "Gloucester",
      "Ipswich",
      "Newburyport",
      "Danvers",
    ],
  },
  {
    region: "South Shore",
    cities: [
      "Quincy",
      "Milton",
      "Braintree",
      "Hingham",
      "Cohasset",
      "Scituate",
      "Plymouth",
      "Duxbury",
      "Norwell",
    ],
  },
  {
    region: "MetroWest",
    cities: [
      "Waltham",
      "Wellesley",
      "Natick",
      "Framingham",
      "Sudbury",
      "Concord",
      "Lexington",
      "Weston",
      "Wayland",
    ],
  },
  {
    region: "Worcester County",
    cities: [
      "Worcester",
      "Shrewsbury",
      "Westborough",
      "Marlborough",
      "Holden",
      "Leominster",
      "Fitchburg",
    ],
  },
  {
    region: "South Coast & Cape",
    cities: [
      "Providence, RI",
      "New Bedford",
      "Fall River",
      "Falmouth",
      "Hyannis",
      "Provincetown",
    ],
  },
];

export const TOP_CITIES = [
  "Boston",
  "Cambridge",
  "Somerville",
  "Brookline",
  "Newton",
  "Quincy",
];
