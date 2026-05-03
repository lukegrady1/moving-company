export type TeamMember = {
  name: string;
  role: string;
  yearsWithCompany: number;
  note: string;
  image: string;
};

export const TEAM: TeamMember[] = [
  {
    name: "Daniel Mercer",
    role: "Founder & Operations",
    yearsWithCompany: 18,
    note: "Started the company with one truck and a dolly. Now signs every quote personally.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80",
  },
  {
    name: "Rosa Aguilar",
    role: "General Manager",
    yearsWithCompany: 11,
    note: "Runs the office. Speaks Spanish, Portuguese, and 'building manager.'",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80",
  },
  {
    name: "Marcus Hill",
    role: "Crew Lead — Specialty",
    yearsWithCompany: 9,
    note: "Has moved 3,000+ pianos. Plays none of them.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
  },
  {
    name: "Elena Park",
    role: "Project Manager — Commercial",
    yearsWithCompany: 6,
    note: "Reads building lease addenda for fun. Saves clients hours of paperwork.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80",
  },
  {
    name: "Tomás Reyes",
    role: "Lead Driver — Long-Distance",
    yearsWithCompany: 8,
    note: "Million-mile safe driver. Sends a daily check-in photo from the road.",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=80",
  },
  {
    name: "Joelle Brennan",
    role: "Senior Crew Member",
    yearsWithCompany: 5,
    note: "Holds the unofficial company record for fastest 2BR pack-out.",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&q=80",
  },
];
