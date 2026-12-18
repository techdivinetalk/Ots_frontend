export type ApiService = {
  title: string;
  slug: string;
  short_description: string;
  description: string;
  tags: string[];
};

export type ApiTool = { label: string; name: string; description: string };

export type ApiPerson = {
  name: string;
  position: string;
  photo: string | null;
  linkedin_url: string | null;
  bio: string | null;
  experience_years: number | null;
};

export type ApiTeam = { founder: ApiPerson | null; members: ApiPerson[] };

export const fallbackClientNames = [
  "Toshiba",
  "Carrier",
  "Emami",
  "Zomato",
  "Linen Club",
  "K-Fintech",
  "MG Motors",
  "Apar Industries",
  "Cinépolis",
  "Purple",
  "KL Nirmal",
  "SS Mobile",
  "PhysicsWallah",
  "Mamaearth",
  "Varni",
  "Sensodent K",
];

export const fallbackServices: ApiService[] = [
  {
    title: "ATL / OTT",
    slug: "atl-ott",
    short_description: "Television, print, radio and OTT planned around reach, frequency and audience attention.",
    description: "Campaign formats include FCT and non-FCT, sponsorships, in-show integrations and placements across channels and genres.",
    tags: ["TV FCT / Non-FCT", "Aston & L-Band", "OTT", "Sponsorships", "In-show integration", "Print", "Radio"],
  },
  {
    title: "BTL Activations",
    slug: "btl-activations",
    short_description: "Experiential, mall, RWA, school and college activations, on-ground events, rural campaigns and trade marketing.",
    description: "Brand experiences designed around participation, approved locations, field teams and measurable campaign outcomes.",
    tags: ["Mall activations", "Sampling", "Society & RWA", "College activations", "Rural activations", "Roadshows", "Events"],
  },
  {
    title: "OOH",
    slug: "ooh",
    short_description: "Billboards, transit and ambient media placed where attention is focused and valuable.",
    description: "Out-of-home formats planned around location, audience movement, visibility and campaign reach.",
    tags: ["Billboards", "Transit", "Ambient media"],
  },
  {
    title: "Visual Merchandising",
    slug: "visual-merchandising",
    short_description: "Storefront and in-store branding that makes the last metres before purchase work harder.",
    description: "Consistent retail visibility from storefront to point of sale.",
    tags: ["Storefront branding", "In-store visibility", "Point of sale"],
  },
  {
    title: "Digital",
    slug: "digital",
    short_description: "Performance, brand and hyper-local campaigns planned to work with the wider media mix.",
    description: "Digital formats coordinated with ATL, OOH and BTL activity around the campaign objective.",
    tags: ["Digital performance", "Brand campaigns", "Hyper-local targeting"],
  },
];

export const fallbackHomeServices = [
  {
    number: "01",
    title: "BTL activations",
    detail: "Experiential, mall, RWA, school and college activations, on-ground events, MICE, rural yatras and trade marketing.",
    href: "/btl-activations/",
  },
  {
    number: "02",
    title: "ATL / OTT",
    detail: "Television, print, radio and OTT planned around real reach, frequency and meaningful audience attention.",
    href: "/services/",
  },
  {
    number: "03",
    title: "Out of home",
    detail: "Billboards, transit and ambient media placed where attention is unavoidable.",
    href: "/services/",
  },
  {
    number: "04",
    title: "Retail & digital",
    detail: "In-store visibility and digital campaigns that work with the wider media mix.",
    href: "/services/",
  },
];

export const fallbackTools: ApiTool[] = [
  { label: "Measure", name: "BARC Data", description: "Television audience measurement for media planning." },
  { label: "Readership", name: "IRS Data", description: "Readership data to help guide campaign investment." },
  { label: "Ad-tech", name: "DOOHIT", description: "Ad-tech for out-of-home and digital out-of-home campaigns." },
  { label: "Plan", name: "Roadstar", description: "Out-of-home reach and frequency planning." },
  { label: "Verify", name: "Valudate", description: "Independent campaign monitoring and delivery checks." },
  { label: "Track", name: "Time Monitoring", description: "Out-of-home advertising and competitive intelligence." },
];

export const fallbackTeam: ApiTeam = {
  founder: {
    name: "James Varghese",
    position: "Founder & CEO",
    photo: "/james-varghese.jpg",
    linkedin_url: "https://www.linkedin.com/in/james-varghese-60b802b",
    bio: null,
    experience_years: 33,
  },
  members: [
    { name: "Sushma Jhaveri", position: "Media Strategy", photo: "/sushma-jhaveri.jpg", linkedin_url: "https://www.linkedin.com/in/sushma-jhaveri-59303b5", bio: null, experience_years: null },
    { name: "Shweta Dudeja", position: "Business Head · North", photo: "/shweta-dudeja.jpg", linkedin_url: "https://www.linkedin.com/in/shweta-dudeja-44361aba", bio: null, experience_years: null },
    { name: "Mario Gabriel", position: "Business Head · South & West", photo: "/mario-gabriel.jpg", linkedin_url: "https://www.linkedin.com/in/mario-gabriel-4aa3ba7", bio: null, experience_years: null },
    { name: "Simran Bharti", position: "Business Head · East", photo: "/simran-bharti.jpg", linkedin_url: "https://www.linkedin.com/in/simran-bharti-0b150536", bio: null, experience_years: null },
    { name: "Austin Varghese", position: "Events & Activations", photo: "/austin-varghese.jpg", linkedin_url: "https://www.linkedin.com/in/austin-j-varghese-00bb95257", bio: null, experience_years: null },
    { name: "Nibin B", position: "Media Services", photo: "/nibin-b.jpg", linkedin_url: "https://www.linkedin.com/in/nibin-b-3b5274367", bio: null, experience_years: null },
    { name: "Paras Shah", position: "Director · Finance", photo: "/paras-shah.jpg", linkedin_url: "https://www.linkedin.com/in/paras-shah-divine", bio: null, experience_years: null },
  ],
};
