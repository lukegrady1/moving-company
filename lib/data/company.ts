export const COMPANY = {
  name: "Hearth & Haul",
  shortName: "Hearth & Haul",
  tagline: "Move with steady hands.",
  founded: 2008,
  city: "Boston",
  state: "MA",
  region: "New England",
  phone: "(555) 123-4567",
  phoneHref: "tel:+15551234567",
  email: "hello@hearthandhaul.com",
  address: {
    street: "212 Carriage Lane, Suite 4",
    city: "Somerville",
    state: "MA",
    zip: "02143",
  },
  hours: {
    weekdays: "Mon–Fri · 7am – 7pm",
    saturday: "Sat · 8am – 5pm",
    sunday: "Sun · By appointment",
  },
  credentials: {
    usdot: "USDOT 3148290",
    mc: "MC 1009824",
    license: "MA Lic. #M-08812",
  },
  rating: {
    score: 4.9,
    count: 342,
  },
  stats: {
    yearsInBusiness: new Date().getFullYear() - 2008,
    movesCompleted: "12,400+",
    crewSize: 38,
    insuranceCoverage: "$2M",
  },
  social: {
    google: "https://google.com/business",
    instagram: "https://instagram.com",
  },
};

export const isOpenNow = () => {
  const now = new Date();
  const day = now.getDay(); // 0 Sun – 6 Sat
  const hour = now.getHours();
  if (day === 0) return false;
  if (day === 6) return hour >= 8 && hour < 17;
  return hour >= 7 && hour < 19;
};
