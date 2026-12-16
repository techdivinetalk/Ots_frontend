export type ContentCard = {
  title: string;
  copy: string;
  href?: string;
  label?: string;
};

export type ContentSection = {
  eyebrow?: string;
  title: string;
  copy: string;
  items?: string[];
  cards?: ContentCard[];
};

export type SitePage = {
  path: string;
  title: string;
  eyebrow: string;
  description: string;
  keyword: string;
  indexable?: boolean;
  introNote?: string;
  faqs?: { question: string; answer: string }[];
  stats?: { value: string; label: string }[];
  sections: ContentSection[];
};

export const sitePages: SitePage[] = [
  {
    path: "about",
    title: "A legacy of brand-building. The agility of day one.",
    eyebrow: "About OTS",
    description:
      "OTS Communications is an integrated media agency bringing traditional, on-ground and digital thinking together to help brands earn attention.",
    keyword: "OTS Communications",
    stats: [
      { value: "193 YRS", label: "collective experience & team effort" },
      { value: "ONE TEAM", label: "from strategy through execution" },
      { value: "INDIA", label: "built around real-world audiences" },
    ],
    sections: [
      {
        eyebrow: "Our point of view",
        title: "Attention is earned in the real world.",
        copy:
          "In a market that gives less attention every year, we look for the places, moments and media that matter. OTS combines time-tested expertise with new-age thinking to build plans for today's evolving marketing ecosystem.",
      },
      {
        eyebrow: "How we work",
        title: "One accountable team. Every moving part.",
        copy:
          "We act as a strategic partner, taking ideas from the first conversation to on-ground execution and measurement. Our work spans traditional media, out-of-home, BTL activations, retail and digital.",
        items: [
          "Start with the business brief and the audience that matters.",
          "Build a connected plan across channels, places and moments.",
          "Deliver with a hands-on team and dependable partners.",
          "Measure what ran and learn what to do next.",
        ],
      },
      {
        eyebrow: "The people behind the plan",
        title: "Experience with a day-one mindset.",
        copy:
          "OTS Communications (I) Pvt Ltd is led by Founder & CEO James Varghese. Our team brings media experience, operational rigour and a practical understanding of how brands reach people across India.",
      },
      {
        eyebrow: "Clients & recognition",
        title: "A portfolio built on real partnerships.",
        copy:
          "The Portfolio page lists client names currently shown on the OTS website. Verified awards, dates and campaign-specific permissions can be added when OTS supplies and approves those details.",
        cards: [
          { title: "Client partnerships", copy: "Explore brands OTS has partnered with.", href: "/portfolio/" },
          { title: "Campaign stories", copy: "Case studies require approved briefs, results, media and client permission.", href: "/portfolio/" },
        ],
      },
    ],
  },
  {
    path: "services",
    title: "One connected media plan. Made to move people.",
    eyebrow: "The index",
    description:
      "Explore OTS integrated marketing services across BTL activations, ATL and OTT, out-of-home, visual merchandising and digital.",
    keyword: "integrated marketing agency Mumbai",
    sections: [
      {
        eyebrow: "01 / Reach",
        title: "ATL / OTT",
        copy:
          "Television, print, radio and OTT planned around real reach and frequency — from FCT and non-FCT to sponsorships and in-show integrations across 60+ channels and genres.",
        items: ["TV FCT / Non-FCT", "Aston & L-band", "OTT", "Sponsorships", "In-show integration", "Print & radio"],
      },
      {
        eyebrow: "02 / Participation",
        title: "BTL activations",
        copy:
          "Experiential at scale that earns participation, not just a glance. Mall, RWA, school and college activations, on-ground events, MICE, rural yatras, melas, haat activities and trade marketing.",
        cards: [
          { title: "Mall activations", copy: "Make the mall a memorable brand touchpoint.", href: "/btl-activations/mall-activations/" },
          { title: "Sampling campaigns", copy: "Put products in the hands of the right people.", href: "/btl-activations/sampling/" },
          { title: "Society & RWA", copy: "Build useful conversations where communities live.", href: "/btl-activations/society-activations/" },
        ],
      },
      {
        eyebrow: "03 / Presence",
        title: "Out of home",
        copy:
          "Billboards, transit media and ambient formats placed where attention is unavoidable — on the street, in transit and at destinations.",
        items: ["Billboards", "Metro, bus, cab & train", "Airport, mall & multiplex ambient media"],
      },
      {
        eyebrow: "04 / At the shelf",
        title: "Visual merchandising",
        copy:
          "Storefront and in-store branding that turns the last few metres before purchase into working media — with a consistent identity from the street to the shelf.",
        items: ["Storefront branding", "In-store visibility", "Point of sale"],
      },
      {
        eyebrow: "05 / In the feed",
        title: "Digital",
        copy:
          "Performance, brand and hyper-local targeting planned to work with the rest of the media mix, not against it.",
        items: ["Digital performance", "Brand campaigns", "Hyper-local targeting"],
      },
      {
        eyebrow: "The machinery",
        title: "Real tools behind every plan.",
        copy:
          "Proprietary tools help ground the plan in data, verify delivery independently and track the competitive environment.",
        cards: [
          { title: "BARC Data", label: "Measure", copy: "Television audience measurement." },
          { title: "IRS Data", label: "Readership", copy: "Census-level readership statistics." },
          { title: "DOOHIT", label: "Ad-tech", copy: "AI ad-tech for OOH and DOOH." },
          { title: "Roadstar", label: "Plan", copy: "OOH reach and frequency planning." },
          { title: "Valudate", label: "Verify", copy: "Independent campaign monitoring." },
          { title: "Time Monitoring", label: "Track", copy: "OOH Adex and competitive intelligence." },
        ],
      },
    ],
  },
  {
    path: "deliverables",
    title: "From first brief to real-world delivery.",
    eyebrow: "What we deliver",
    description:
      "A connected set of media and activation deliverables, built around clear briefs, dependable execution and measurable outcomes.",
    keyword: "BTL activation deliverables",
    sections: [
      {
        eyebrow: "Maximum visibility. Measurable impact.",
        title: "Put your brand in the right places.",
        copy:
          "With OTS Communications, your brand can build high frequency and wide reach — helping your message land in the right places and at the right time. Plans are shaped around the brief, audience and available inventory.",
        items: ["Brief understanding and audience planning", "Channel, format and location recommendations", "Media planning across ATL, OOH, BTL, retail and digital", "Creative and activation format coordination"],
      },
      {
        eyebrow: "Not just billboards",
        title: "Every street. Every screen.",
        copy:
          "Billboards, transit ads, high-footfall zones, mall branding, petrol pumps and everyday touchpoints can bring a brand into the places its audience moves through. BTL campaigns add participation and direct brand experiences.",
        cards: [
          { title: "Mall activations", copy: "Venue-led brand experiences and promotions.", href: "/btl-activations/mall-activations/" },
          { title: "Retail & in-store", copy: "Promoters, merchandising and point-of-sale visibility.", href: "/btl-activations/retail-in-store/" },
          { title: "Roadshows", copy: "Mobile campaigns built around approved routes.", href: "/btl-activations/roadshows/" },
          { title: "Sampling", copy: "Product trial at stores, events and neighbourhoods.", href: "/btl-activations/sampling/" },
        ],
      },
      {
        eyebrow: "Transparent tracking & reporting",
        title: "Proof, reporting and campaign learnings.",
        copy:
          "Monitoring and reporting are planned for the campaign. The exact measures and evidence are agreed in advance and may include competitive tracking, work-completion reports, real-time updates and campaign impact measurement.",
        items: ["Competitive tracking reports", "Work completion reports", "On-time performance updates", "Campaign impact measurement", "Field observations and next-step recommendations"],
      },
    ],
  },
  {
    path: "portfolio",
    title: "Good work is better when it travels.",
    eyebrow: "The portfolio",
    description:
      "A selection of brands OTS Communications has partnered with across integrated media and activation work.",
    keyword: "BTL activation case studies",
    introNote:
      "Client names are listed for portfolio context. The first three BTL case studies need OTS-approved briefs, locations, photos or video, results and client permission before they can be published. No campaign results are invented here.",
    sections: [
      {
        eyebrow: "Brands we've partnered",
        title: "Good company, good work.",
        copy:
          "Our work spans categories and audiences. We bring a practical media perspective to every brief, from brand visibility to on-ground consumer engagement.",
        cards: [
          { title: "Toshiba", copy: "Client brand" },
          { title: "Carrier", copy: "Client brand" },
          { title: "Emami", copy: "Client brand" },
          { title: "Zomato", copy: "Client brand" },
          { title: "Linen Club", copy: "Client brand" },
          { title: "K-Fintech", copy: "Client brand" },
          { title: "MG Motors", copy: "Client brand" },
          { title: "Apar Industries", copy: "Client brand" },
          { title: "Cinépolis", copy: "Client brand" },
          { title: "Purple", copy: "Client brand" },
          { title: "KL Nirmal", copy: "Client brand" },
          { title: "SS Mobile", copy: "Client brand" },
          { title: "PhysicsWallah", copy: "Client brand" },
          { title: "Mamaearth", copy: "Client brand" },
          { title: "Varni", copy: "Client brand" },
          { title: "Sensodent K", copy: "Client brand" },
        ],
      },
    ],
  },
  {
    path: "contact",
    title: "Brief us on your brand.",
    eyebrow: "Start a conversation",
    description:
      "Tell OTS Communications what you want your audience to see. Share a few details and start a conversation with our team.",
    keyword: "BTL agency contact Mumbai",
    sections: [
      {
        eyebrow: "Reach us directly",
        title: "The right conversation starts with a brief.",
        copy:
          "Tell us what you are planning, where you want to reach people and when you need to be in market. We usually reply within one business day.",
      },
    ],
  },
  {
    path: "elementor-page-74",
    title: "OTS",
    eyebrow: "Existing page",
    description: "OTS Communications.",
    keyword: "OTS Communications",
    indexable: false,
    introNote:
      "The existing URL is retained. The live page currently contains only the OTS copyright and powered-by footer; confirm the final page content before indexing.",
    sections: [
      {
        title: "OTS © 2025",
        copy: "Powered by OTS.",
      },
    ],
  },
  {
    path: "btl-activations",
    title: "BTL activation agency in Mumbai.",
    eyebrow: "Built for participation",
    description:
      "OTS plans and delivers below-the-line brand activations across malls, retail, societies, campuses, rural markets and events.",
    keyword: "BTL agency in Mumbai",
    stats: [
      { value: "193 YRS", label: "collective experience & team effort" },
      { value: "END-TO-END", label: "planning through execution" },
      { value: "MEASURABLE", label: "activity shaped around your objective" },
    ],
    sections: [
      {
        eyebrow: "What BTL means",
        title: "Make the brand part of the moment.",
        copy:
          "Below-the-line (BTL) marketing uses direct, targeted experiences to help people engage with a brand. That can mean sampling, a mall experience, a retail promotion, a society activation or a roadshow that takes the brand to its audience.",
      },
      {
        eyebrow: "Activation formats",
        title: "One brief. Many ways to show up.",
        copy:
          "We shape the format to the audience, location and purpose. Explore the activation types below to find a starting point for your brief.",
        cards: [
          { title: "Mall activations", copy: "Brand experiences, kiosks and promotions in high-footfall destinations.", href: "/btl-activations/mall-activations/" },
          { title: "Sampling campaigns", copy: "Product trials at events, stores and selected neighbourhoods.", href: "/btl-activations/sampling/" },
          { title: "Retail & in-store", copy: "Promoters, merchandising and point-of-sale visibility.", href: "/btl-activations/retail-in-store/" },
          { title: "Society & RWA", copy: "Local experiences designed for residential communities.", href: "/btl-activations/society-activations/" },
          { title: "College activations", copy: "Campus formats, youth engagement and college fests.", href: "/btl-activations/college-activations/" },
          { title: "Rural activations", copy: "Local-language outreach, haats and mobile campaigns.", href: "/btl-activations/rural-activations/" },
          { title: "Roadshows & vans", copy: "Take the campaign on the move with route-led experiences.", href: "/btl-activations/roadshows/" },
          { title: "Launches & events", copy: "Bring a product launch or dealer meet to life.", href: "/btl-activations/launches-events/" },
          { title: "Industries", copy: "Explore campaign ideas for FMCG, auto, BFSI, telecom, real estate and D2C.", href: "/industries/" },
        ],
      },
      {
        eyebrow: "A practical process",
        title: "From first idea to field report.",
        copy:
          "We bring the moving pieces together around a brief. The scope, permissions, timings and measurement plan are agreed for each campaign before execution.",
        items: ["Understand audience, objectives and geography", "Recommend an activation format and execution plan", "Coordinate locations, teams, logistics and permissions", "Deliver the activation and share agreed reporting"],
      },
    ],
    faqs: [
      { question: "What is a BTL activation?", answer: "A below-the-line activation is a targeted, direct brand experience that encourages a defined audience to participate, try a product or take another agreed action." },
      { question: "What does a BTL activation cost?", answer: "Cost depends on the format, location, campaign duration, production, staffing and permissions. OTS can scope a plan after reviewing the brief and geography." },
      { question: "How is an on-ground campaign measured?", answer: "Measures are agreed against the campaign objective and can include participation, product trials, leads, visits or documented field activity." },
      { question: "Which cities can OTS serve?", answer: "Mumbai is the primary location in this proposal. Availability in Pune, Delhi NCR and Bengaluru needs confirmation with OTS before those locations are promoted." },
      { question: "How do I choose a BTL agency in Mumbai?", answer: "Compare relevant format experience, location planning, permission handling, field-team supervision and reporting. Share your brief with OTS to discuss fit and availability; no agency can guarantee rankings or campaign outcomes." },
    ],
  },
  {
    path: "btl-activations/mall-activations",
    title: "Mall activations that make people stop.",
    eyebrow: "Mall activations",
    description:
      "Create memorable brand experiences in shopping malls with activation formats planned around footfall, audience and venue permissions.",
    keyword: "mall activation agency Mumbai",
    sections: [
      {
        eyebrow: "A high-attention setting",
        title: "Make the visit part of your story.",
        copy:
          "Mall activations give brands a chance to meet people while they are already exploring, shopping and spending time together. The right format invites participation without getting in the way.",
      },
      {
        eyebrow: "Formats to consider",
        title: "Build a space people want to enter.",
        copy:
          "The idea and production are shaped to fit the venue, campaign and audience. Final placements are subject to mall availability and approval.",
        items: ["Interactive brand zones and experience kiosks", "Product demonstrations and sampling", "Promotions, contests and lead capture", "Seasonal, family and launch experiences"],
      },
      {
        eyebrow: "How the work comes together",
        title: "Venue-ready from day one.",
        copy:
          "We align the campaign idea with venue requirements, then coordinate the practical details needed for a smooth on-ground experience.",
        items: ["Venue shortlisting and availability checks", "Concept, layout and production coordination", "Permissions, safety and operating hours", "Staffing, daily checks and campaign wrap-up"],
      },
    ],
  },
  {
    path: "btl-activations/sampling",
    title: "Product sampling that puts trial in reach.",
    eyebrow: "Sampling campaigns",
    description:
      "Plan product sampling across stores, events and neighbourhoods with trained teams, defined audiences and clear reporting.",
    keyword: "product sampling agency India",
    sections: [
      {
        eyebrow: "Let people experience it",
        title: "A first-hand introduction to your product.",
        copy:
          "Sampling can help a new product earn attention and make trial easier. We plan where and how a sample reaches people, based on the product, audience and campaign objective.",
      },
      {
        eyebrow: "Where sampling can happen",
        title: "Meet people in the right context.",
        copy:
          "Choose the context that best fits your product and audience. Each location is subject to availability, local rules and permissions.",
        items: ["In-store and retail sampling", "Events and public-facing experiences", "Residential and neighbourhood outreach", "Focused campaigns for selected audience groups"],
      },
      {
        eyebrow: "Delivery & reporting",
        title: "Account for every interaction.",
        copy:
          "A strong plan defines product handling, team training and the way activity is recorded before the campaign begins.",
        items: ["Sampling quantities and distribution plan", "Promoter briefing and product handling", "Daily activity tracking", "Campaign summary and field observations"],
      },
    ],
  },
  {
    path: "btl-activations/retail-in-store",
    title: "Retail and in-store promotions that move the last few metres.",
    eyebrow: "Retail & in-store promotions",
    description:
      "Improve brand visibility at the point of choice with promoter deployment, merchandising, point-of-sale displays and in-store promotions.",
    keyword: "in-store promotion agency",
    sections: [
      {
        eyebrow: "At the point of choice",
        title: "Turn shelf attention into brand preference.",
        copy:
          "Retail is where consideration becomes a decision. A well-executed in-store programme makes the brand easier to notice, understand and choose.",
      },
      {
        eyebrow: "Retail formats",
        title: "Visibility that works from entrance to shelf.",
        copy:
          "Each programme is tailored to the store format, brand guidelines and retailer requirements.",
        items: ["Promoter and product-demonstration teams", "Merchandising and shelf visibility", "Point-of-sale displays and brand assets", "Retail promotions and sampling"],
      },
      {
        eyebrow: "Field execution",
        title: "Consistent across every store.",
        copy:
          "Briefing, deployment and field checks help keep execution aligned across locations. Reporting can include agreed activity updates and visibility observations.",
        items: ["Store list and route planning", "Team briefing and deployment coordination", "Visibility and activity checks", "Consolidated campaign reporting"],
      },
    ],
  },
  {
    path: "btl-activations/society-activations",
    title: "Society activations built around local communities.",
    eyebrow: "Society & RWA activations",
    description:
      "Connect with residents through thoughtful residential society and RWA brand experiences, planned with community and permission requirements in mind.",
    keyword: "society activation agency Mumbai",
    sections: [
      {
        eyebrow: "Close to home",
        title: "Bring a useful brand moment to the neighbourhood.",
        copy:
          "Residential communities can be a meaningful setting for brands to meet families and local audiences. A good society activation respects the space and gives residents a reason to take part.",
      },
      {
        eyebrow: "Formats",
        title: "Designed for the way communities gather.",
        copy:
          "The experience can be adapted to a festival, weekend or campaign moment, subject to the community's rules and approvals.",
        items: ["Resident engagement and experience zones", "Product demonstrations and sampling", "Festival and family activities", "Branding in approved common areas"],
      },
      {
        eyebrow: "Planning responsibly",
        title: "Community-first, permission-led.",
        copy:
          "We coordinate with the relevant society or RWA representatives on timing, location, operating requirements and the resident experience before a campaign is confirmed.",
        items: ["Society outreach and approval coordination", "Location, access and activity planning", "On-site team briefing and supervision", "Activity recap and campaign learnings"],
      },
    ],
  },
  {
    path: "btl-activations/college-activations",
    title: "College activations for a generation that participates.",
    eyebrow: "College activations",
    description:
      "Reach campus audiences with relevant brand experiences, college fest partnerships and youth-focused sampling and engagement.",
    keyword: "college activation agency",
    sections: [
      {
        eyebrow: "Earn student attention",
        title: "Show up with something worth joining.",
        copy:
          "Campus audiences respond to experiences that feel relevant, social and easy to participate in. Start with the student and build the activation around their campus life.",
      },
      {
        eyebrow: "Campus formats",
        title: "From a fest moment to a campus tour.",
        copy:
          "The format, timing and scale are planned around the institution's calendar, audience and permissions.",
        items: ["College fest and event partnerships", "Interactive campus experience zones", "Product sampling and demonstrations", "Student engagement and opt-in lead capture"],
      },
      {
        eyebrow: "Responsible execution",
        title: "Respect the campus. Make the moment count.",
        copy:
          "We coordinate with organisers and campus authorities so the activity, brand presence and student participation align with the venue rules.",
        items: ["Campus and event shortlisting", "Organiser outreach and permission coordination", "Team briefing and event-day supervision", "Post-activation summary"],
      },
    ],
  },
  {
    path: "btl-activations/rural-activations",
    title: "Rural activations that travel further.",
    eyebrow: "Rural activations",
    description:
      "Take your brand closer to rural audiences through haat activities, mobile van campaigns and locally adapted on-ground experiences.",
    keyword: "rural activation agency India",
    sections: [
      {
        eyebrow: "Closer to the audience",
        title: "Local context makes the difference.",
        copy:
          "Rural campaigns work best when the message, language and format fit the place. We help plan outreach that takes local calendars, routes and audience habits into account.",
      },
      {
        eyebrow: "Rural formats",
        title: "A campaign that can move with the market.",
        copy:
          "Select formats around the campaign objective, locations and operating conditions.",
        items: ["Haat and mela activations", "Mobile van and route-led outreach", "Product sampling and demonstrations", "Local-language engagement and announcements"],
      },
      {
        eyebrow: "On-ground coordination",
        title: "Plan the route. Prepare the team.",
        copy:
          "We coordinate the campaign route, local arrangements, field team and activity reporting with the agreed brief and geography.",
        items: ["Geography and route planning", "Local coordination and permissions", "Team, vehicle and production coordination", "Daily updates and campaign wrap-up"],
      },
    ],
  },
  {
    path: "btl-activations/roadshows",
    title: "Roadshows and van campaigns that take the brand on the move.",
    eyebrow: "Roadshows & van campaigns",
    description:
      "Plan mobile brand experiences with routes, canter or van formats, local coordination and on-ground engagement.",
    keyword: "roadshow agency Mumbai",
    sections: [
      {
        eyebrow: "A moving experience",
        title: "Bring the campaign to the audience.",
        copy:
          "Roadshows can take a product story through multiple neighbourhoods, markets or cities. A clear route and engaging stop format help each interaction feel intentional.",
      },
      {
        eyebrow: "Campaign formats",
        title: "Build a route around the brief.",
        copy:
          "From a branded van to an event-ready canter, the format is selected for the audience, route and campaign requirements.",
        items: ["Branded van and mobile display", "Canter and mobile experience units", "Product demonstrations and sampling stops", "City, market and rural route campaigns"],
      },
      {
        eyebrow: "Route to report",
        title: "Every stop has a purpose.",
        copy:
          "We coordinate the route and operating plan in advance, with local permissions and event-day execution checks built into the schedule.",
        items: ["Route, venue and stop planning", "Vehicle branding and production coordination", "Permissions and local logistics", "Daily route updates and activity reporting"],
      },
    ],
  },
  {
    path: "btl-activations/launches-events",
    title: "Product launches and events people remember.",
    eyebrow: "Product launches & events",
    description:
      "Create a distinctive launch or brand event with experience design, production coordination and considered guest engagement.",
    keyword: "product launch event agency Mumbai",
    sections: [
      {
        eyebrow: "Make the first moment matter",
        title: "Give a new idea a room of its own.",
        copy:
          "A launch or event is a chance to make a product story tangible. We bring the audience, venue, programme and brand experience together around a clear event objective.",
      },
      {
        eyebrow: "Event formats",
        title: "Built for the audience in the room.",
        copy:
          "From a focused product reveal to a dealer meet, the event plan is shaped around the people attending and the action you want them to take.",
        items: ["Product and brand launches", "Dealer and partner meets", "Experiential brand events", "Media, customer and stakeholder gatherings"],
      },
      {
        eyebrow: "Event planning",
        title: "Details, rehearsed and ready.",
        copy:
          "A coordinated plan aligns the run of show, venue, production, brand touchpoints and the people delivering them.",
        items: ["Event concept and programme coordination", "Venue, production and branding", "Guest journey and registration planning", "Show calling and post-event recap"],
      },
    ],
  },
  {
    path: "btl-activations/pune",
    title: "BTL activations in Pune — campaign area to confirm.",
    eyebrow: "Pune / Mumbai region",
    description:
      "A prepared city page for BTL activation planning in Pune. OTS service availability in Pune must be confirmed before this page is made public or indexed.",
    keyword: "BTL agency Pune",
    indexable: false,
    introNote:
      "Draft city page from the proposal roadmap. OTS must confirm service coverage, local execution capacity and target priority before publication; this page is set to noindex.",
    sections: [
      {
        eyebrow: "City page / draft",
        title: "Plan the right activation for Pune.",
        copy:
          "BTL activation planning in Pune can include mall experiences, product sampling, retail promotions, society programmes and roadshows. The appropriate format depends on the target audience, locations, permissions and the campaign brief.",
        items: ["Confirm the audience, objective and geography.", "Shortlist suitable venues or neighbourhoods.", "Check local availability, permissions and execution requirements.", "Agree the measurement and reporting plan before launch."],
      },
      {
        eyebrow: "Availability",
        title: "Coverage is confirmed brief by brief.",
        copy:
          "This draft does not claim that OTS has a Pune office, permanent team or confirmed venue network. Availability and local delivery partners must be verified by OTS before a campaign is accepted.",
      },
    ],
  },
  {
    path: "btl-activations/delhi-ncr",
    title: "BTL activations in Delhi NCR — campaign area to confirm.",
    eyebrow: "Delhi NCR / planned city page",
    description:
      "A prepared city page for BTL activation planning in Delhi NCR. OTS service availability in this region must be confirmed before publication or indexing.",
    keyword: "BTL activation Delhi NCR",
    indexable: false,
    introNote:
      "Draft city page from the proposal roadmap. OTS must confirm service coverage, local execution capacity and target priority before publication; this page is set to noindex.",
    sections: [
      {
        eyebrow: "City page / draft",
        title: "Build a Delhi NCR activation around your audience.",
        copy:
          "A campaign across Delhi NCR may need different formats and logistics for malls, retail, residential communities, campuses and mobile routes. Start with the people you want to reach, then plan the geography and experience around them.",
        items: ["Define target audiences and priority areas.", "Compare mall, retail, society, campus and roadshow formats.", "Verify permissions, travel and local operations.", "Set campaign measures before field execution."],
      },
      {
        eyebrow: "Availability",
        title: "Confirm the operating area before launch.",
        copy:
          "This is a prepared SEO content draft, not a claim of an OTS Delhi NCR office or confirmed local network. OTS must confirm coverage and capacity before the page is published as a live service offer.",
      },
    ],
  },
  {
    path: "btl-activations/bengaluru",
    title: "BTL activations in Bengaluru — campaign area to confirm.",
    eyebrow: "Bengaluru / planned city page",
    description:
      "A prepared city page for BTL activation planning in Bengaluru. OTS service availability in Bengaluru must be confirmed before publication or indexing.",
    keyword: "BTL agency Bengaluru Bangalore",
    indexable: false,
    introNote:
      "Draft city page from the proposal roadmap. OTS must confirm service coverage, local execution capacity and target priority before publication; this page is set to noindex.",
    sections: [
      {
        eyebrow: "City page / draft",
        title: "Make a Bengaluru brand experience feel local.",
        copy:
          "BTL activity in Bengaluru can be planned around retail, mall, campus, residential or event audiences. The right locations and formats depend on campaign goals, timing and confirmed operating coverage.",
        items: ["Choose the audience and campaign action.", "Match the activation format to the location.", "Confirm local permissions and team availability.", "Track participation and agreed campaign outcomes."],
      },
      {
        eyebrow: "Availability",
        title: "Service coverage requires OTS confirmation.",
        copy:
          "This prepared page does not claim a Bengaluru office, permanent field team or confirmed local capacity. OTS must verify coverage before accepting work or enabling indexing.",
      },
    ],
  },
  {
    path: "industries",
    title: "Media and activations made for your industry.",
    eyebrow: "Industries we activate for",
    description:
      "Explore how OTS can help FMCG, automotive, BFSI, telecom, real estate and D2C brands reach people through integrated media and BTL activations.",
    keyword: "FMCG activation agency",
    sections: [
      {
        eyebrow: "FMCG",
        title: "Make trial and discovery easier.",
        copy:
          "Sampling, retail promotions and local experiences can put an FMCG product in context and help people discover what makes it different.",
        items: ["Product sampling and demonstrations", "Retail visibility and promoter programmes", "Society, mall and event experiences"],
      },
      {
        eyebrow: "Automotive",
        title: "Take the showroom experience beyond the showroom.",
        copy:
          "Connect vehicle launches and dealer activity to local audiences with display experiences, roadshows and community touchpoints.",
        items: ["Showroom and dealer activations", "Roadshows and mobile displays", "Launch events and local outreach"],
      },
      {
        eyebrow: "BFSI",
        title: "Make financial services easier to understand.",
        copy:
          "A clear, permission-led consumer experience can help people understand a financial product, ask questions and choose whether to take the next step. Any data capture should follow the brand's approved process.",
        items: ["Consumer engagement activations", "Retail and promoter support", "Local awareness and lead generation"],
      },
      {
        eyebrow: "Telecom",
        title: "Put service benefits into a real-world context.",
        copy:
          "Retail engagement and local campaigns can help audiences discover service options, understand key benefits and find a clear route to follow up.",
        items: ["Retail and promoter programmes", "Local awareness and product demonstrations", "Audience interaction and approved lead capture"],
      },
      {
        eyebrow: "Real estate",
        title: "Bring a project closer to its audience.",
        copy:
          "A site experience, neighbourhood roadshow or mall presence can introduce a real-estate project to people who are exploring relevant locations and communities.",
        items: ["Site and project activations", "Mall and society experiences", "Roadshows and local outreach"],
      },
      {
        eyebrow: "D2C",
        title: "Meet people where the decision happens.",
        copy:
          "For direct-to-consumer brands, sampling, retail and experiential activity can connect online discovery with a first-hand product interaction.",
        items: ["Product sampling and demonstrations", "Mall, society and event experiences", "Retail presence and product launches"],
      },
    ],
  },
  {
    path: "privacy-terms",
    title: "Privacy policy & terms of use.",
    eyebrow: "The essentials",
    description:
      "Read the privacy information and terms for this OTS Communications website.",
    keyword: "OTS Communications privacy policy",
    sections: [
      {
        eyebrow: "Privacy policy",
        title: "Your information, handled with care.",
        copy:
          "This preview is a static company website. Its enquiry form opens a message in your email application; it does not submit form data to a website database. Information you choose to email OTS may be used to respond to your enquiry. Do not include sensitive personal information in a general enquiry.",
        items: ["The current static form does not store submissions on this website.", "Emails are sent only after you review and send the draft from your email application.", "You may contact james@otscommunications.com to ask about information you have emailed.", "OTS should approve a final privacy policy before adding analytics, tracking or a hosted enquiry service."],
      },
      {
        eyebrow: "Terms of use",
        title: "Using this website.",
        copy:
          "Website content is provided for general information about OTS Communications and its services. Campaign scope, availability, pricing, permissions and timelines are confirmed separately in writing for each engagement.",
        items: ["Do not copy or reuse site content without permission.", "Service examples are indicative and depend on location, approvals and campaign scope.", "External websites are provided for convenience; OTS does not control their content.", "These terms should be reviewed by OTS before publication."],
      },
    ],
  },
  {
    path: "insights",
    title: "Ideas for brands that want to be remembered.",
    eyebrow: "Insights",
    description:
      "Guides and practical ideas on BTL activations, media planning, customer engagement and campaign measurement.",
    keyword: "BTL guides and FAQs",
    introNote:
      "These answer-first guides are static starter content. OTS should review and approve each article before publishing; monthly updates can be added as part of the content programme.",
    sections: [
      {
        eyebrow: "BTL field guides",
        title: "Straight answers for better brand experiences.",
        copy:
          "Practical, answer-first guides to BTL activation, media planning, campaign measurement and writing a useful activation brief.",
        cards: [
          { title: "What is a BTL activation?", copy: "A quick guide to formats, objectives and how to plan an on-ground brand experience.", href: "/insights/what-is-btl-activation/" },
          { title: "BTL vs ATL: what is the difference?", copy: "How broad-reach media and direct brand experiences can work together.", href: "/insights/btl-vs-atl/" },
          { title: "How do you measure BTL campaign ROI?", copy: "Set campaign outcomes and reporting measures before execution starts.", href: "/insights/measuring-btl-activation/" },
          { title: "How to write a BTL activation brief", copy: "The audience, objective, geography and practical details an agency needs.", href: "/insights/btl-activation-brief/" },
        ],
      },
    ],
  },
  {
    path: "insights/what-is-btl-activation",
    title: "What is a BTL activation? A practical guide for brands.",
    eyebrow: "BTL field guide / 01",
    description:
      "A BTL activation is a targeted brand experience that encourages a defined audience to participate, try a product or take an agreed action.",
    keyword: "what is BTL activation",
    sections: [
      {
        eyebrow: "The short answer",
        title: "BTL turns a brand message into a direct experience.",
        copy:
          "Below-the-line (BTL) marketing uses focused, interactive experiences to connect a brand with a specific audience. Examples include sampling, mall activations, in-store promotions, campus events, society programmes and roadshows.",
      },
      {
        eyebrow: "Choosing a format",
        title: "Start with the audience and the action.",
        copy:
          "The format should fit the product, audience, location and campaign objective. Sampling can encourage trial; a mall experience can invite participation; retail programmes can support visibility near the point of choice.",
        items: ["Define one primary audience and objective.", "Select a context where participation feels relevant.", "Check venue access, permissions, staffing and product logistics."],
      },
      {
        eyebrow: "Measurement",
        title: "Decide what success means before launch.",
        copy:
          "Depending on the campaign, teams may track qualified interactions, samples distributed, event participation, opt-in leads, store activity or another agreed measure. The method should be practical, consistent and appropriate to the objective.",
      },
    ],
  },
  {
    path: "insights/btl-vs-atl",
    title: "BTL vs ATL marketing: what is the difference?",
    eyebrow: "BTL field guide / 02",
    description:
      "ATL media builds broad awareness; BTL marketing creates more direct, targeted brand experiences. The right mix depends on the audience and campaign goal.",
    keyword: "BTL vs ATL",
    sections: [
      {
        eyebrow: "The short answer",
        title: "ATL reaches broadly. BTL invites a closer interaction.",
        copy:
          "Above-the-line (ATL) media typically uses channels such as television, print, radio and OTT to reach broad audiences. Below-the-line (BTL) activity is more targeted and experiential, bringing people into direct contact with a brand, product or service.",
      },
      {
        eyebrow: "How to choose",
        title: "Choose by the job the campaign needs to do.",
        copy:
          "Use broad-reach media when awareness at scale is the priority. Use BTL when the campaign needs trial, participation, local engagement or a direct conversation. Many integrated plans use both, with a consistent message across channels.",
        items: ["Awareness at scale: consider ATL and OOH reach.", "Product trial or interaction: consider sampling and activations.", "Retail action: connect media to in-store visibility and promoters."],
      },
      {
        eyebrow: "Plan the mix",
        title: "Make each channel support the next.",
        copy:
          "A connected media plan sets the role of each channel, aligns timing and creative, and agrees how the campaign will be evaluated. There is no single mix that is right for every brand.",
      },
    ],
  },
  {
    path: "insights/measuring-btl-activation",
    title: "How to measure BTL activation ROI.",
    eyebrow: "BTL field guide / 03",
    description:
      "Measure BTL campaign ROI by defining the desired outcome first, choosing trackable indicators and comparing campaign results with the agreed objective and cost.",
    keyword: "how to measure BTL ROI",
    sections: [
      {
        eyebrow: "The short answer",
        title: "Define the outcome before counting activity.",
        copy:
          "BTL campaign ROI is assessed by comparing the value of the outcomes achieved with the campaign investment. First agree what value means for the campaign — such as qualified leads, product trials, store visits or sales — then choose a credible way to track it.",
      },
      {
        eyebrow: "Choose campaign measures",
        title: "Track the action the activation was built to create.",
        copy:
          "A brand awareness event and a lead-generation roadshow need different measures. Use a short set of indicators that field teams can record consistently and that stakeholders can interpret.",
        items: ["Sampling: quantity distributed and eligible interactions.", "Lead generation: consented, qualified leads and follow-up outcomes.", "Retail: store coverage, display compliance or agreed sales indicators.", "Events: attendance, participation and post-event actions."],
      },
      {
        eyebrow: "Report responsibly",
        title: "Separate verified results from estimates.",
        copy:
          "Agree data sources, counting rules and reporting frequency before launch. Label estimates clearly, document exceptions and use field observations to explain what the numbers do and do not show.",
      },
    ],
  },
  {
    path: "insights/btl-activation-brief",
    title: "How to write a BTL activation brief.",
    eyebrow: "BTL field guide / 04",
    description:
      "A useful BTL activation brief states the objective, audience, product, geography, timing, budget range, approvals and how success will be measured.",
    keyword: "BTL activation brief",
    sections: [
      {
        eyebrow: "The short answer",
        title: "Give the agency enough context to plan the right experience.",
        copy:
          "A strong BTL brief explains what the brand wants to achieve, who it wants to reach, where and when the activation should run, and what constraints the team must work within.",
      },
      {
        eyebrow: "What to include",
        title: "The details that make a plan practical.",
        copy:
          "Include the information below where it is available. If a detail is not decided, mark it as open rather than guessing.",
        items: ["Campaign objective, audience and key message.", "Product details, brand guidelines and creative references.", "Target cities, venues, dates and expected scale.", "Budget range, approvals, permissions and operational constraints.", "Success measures, reporting needs and client permissions for case studies."],
      },
      {
        eyebrow: "Before launch",
        title: "Agree the plan, measures and responsibilities.",
        copy:
          "Confirm the format, locations, deliverables, costs, approvals, data handling and reporting in writing before execution. This gives the brand and activation team a shared definition of the work.",
      },
    ],
  },
];

const pageFaqs: Record<string, { question: string; answer: string }[]> = {
  about: [
    { question: "What does OTS Communications do?", answer: "OTS Communications is an integrated media agency working across ATL and OTT, out-of-home, BTL activations, visual merchandising and digital." },
    { question: "Who leads OTS Communications?", answer: "The current OTS website identifies James Varghese as Founder & CEO." },
  ],
  services: [
    { question: "What services does OTS Communications offer?", answer: "OTS lists ATL and OTT, BTL activations, out-of-home, visual merchandising and digital services." },
    { question: "Can OTS combine media and BTL activations?", answer: "Yes. OTS plans integrated media and activation work around the campaign objective, audience, geography and confirmed scope." },
    { question: "What BTL activation formats are available?", answer: "The listed formats include mall activations, sampling, retail and in-store promotions, society and RWA activities, college activations, rural campaigns, roadshows, launches and events." },
  ],
  deliverables: [
    { question: "What is included in a BTL activation plan?", answer: "A plan can include audience and format recommendations, location coordination, permissions, field teams, production, execution updates and reporting, depending on the agreed brief." },
    { question: "Does every campaign include the same reporting?", answer: "No. Measures and evidence are agreed for each campaign based on its objective, data availability and approved scope." },
  ],
  portfolio: [
    { question: "Can I view OTS campaign case studies?", answer: "The page currently lists client brands. The first three BTL case studies require approved briefs, locations, photos or video, results and client permission before publication." },
    { question: "Are client logos shown on this page?", answer: "This static version uses client names as text, not logos. Logo artwork should only be added after OTS confirms permission." },
  ],
  "btl-activations/mall-activations": [
    { question: "What is a mall activation?", answer: "A mall activation is an in-person brand experience in a shopping mall, such as a kiosk, product demonstration, sampling activity or interactive promotion." },
    { question: "How much does a mall activation cost in Mumbai?", answer: "The cost depends on venue and space charges, campaign duration, production, staffing and permissions. OTS should confirm a location-specific scope and quote after reviewing the brief." },
    { question: "Who approves a mall activation?", answer: "The mall or venue operator must approve the location, format, production and operating plan before the activation is confirmed." },
  ],
  "btl-activations/sampling": [
    { question: "Where can a product sampling campaign run?", answer: "Sampling can be planned for retail stores, events, selected neighbourhoods or other approved locations that fit the product and audience." },
    { question: "How do you measure a sampling activation?", answer: "Agree the distribution plan and tracking method in advance. Reporting may include samples distributed, eligible interactions, locations covered and field observations." },
    { question: "Can sampling be targeted to a specific audience?", answer: "Yes. Audience, location and format can be selected around the campaign objective, subject to location availability and permissions." },
  ],
  "btl-activations/retail-in-store": [
    { question: "What does an in-store promotion include?", answer: "An in-store programme may include promoters, product demonstrations, merchandising, point-of-sale displays, sampling or a retail promotion." },
    { question: "How is retail execution monitored?", answer: "The store list, visit plan and agreed visibility checks can be set before deployment, then summarised in campaign reporting." },
    { question: "Do retailers need to approve in-store activity?", answer: "Yes. Store and retailer approvals, brand guidelines and operating rules need to be confirmed before execution." },
  ],
  "btl-activations/society-activations": [
    { question: "What is a society or RWA activation?", answer: "It is a brand activity planned for a residential community, such as a resident experience, product demonstration, sampling or approved common-area presence." },
    { question: "Are permissions needed for a society activation?", answer: "Yes. The relevant society or RWA representatives must approve the activity, timing, location, access and operating requirements before it is confirmed." },
    { question: "How do you make a residential activation respectful?", answer: "Plan around community rules, minimise disruption, brief the team and give residents a clear, voluntary way to participate." },
  ],
  "btl-activations/college-activations": [
    { question: "What types of college activations can brands run?", answer: "Formats can include college-fest partnerships, campus experience zones, product sampling, demonstrations and student engagement, subject to campus approval." },
    { question: "Do colleges need to approve brand activations?", answer: "Yes. The institution or event organiser must confirm the activity, dates, locations and any requirements before a campaign is booked." },
    { question: "How should a brand engage students on campus?", answer: "Use a relevant, opt-in experience with a clear value for students and follow the campus rules for promotion and data collection." },
  ],
  "btl-activations/rural-activations": [
    { question: "What is a rural activation?", answer: "A rural activation is a brand experience planned for rural audiences and local contexts, which may include haats, melas, mobile vans, demonstrations or sampling." },
    { question: "What should a rural campaign plan include?", answer: "Define the geography, route, language, audience, local coordination, permissions, field team and reporting approach before the campaign starts." },
    { question: "Can rural campaigns use local languages?", answer: "Local-language communication can be planned where appropriate, with copy and translations reviewed and approved by the brand." },
  ],
  "btl-activations/roadshows": [
    { question: "What is a brand roadshow?", answer: "A brand roadshow is a mobile campaign that takes an experience, display or product demonstration through a planned route and approved stops." },
    { question: "Do roadshows need route permissions?", answer: "Route, parking, venue and local permissions depend on the locations and activity. They must be checked and approved before the route is confirmed." },
    { question: "What can a roadshow van or canter include?", answer: "Depending on the brief and vehicle, it may include brand graphics, a display area, product demonstration or sampling, subject to safety and local approvals." },
  ],
  "btl-activations/launches-events": [
    { question: "What does a product launch event plan include?", answer: "A launch plan can cover the event concept, venue, programme, production, branding, guest journey, registration and event-day coordination." },
    { question: "Can OTS plan dealer meets and brand events?", answer: "Dealer and partner meets, product launches and experiential brand events are listed as possible event formats; scope and availability are confirmed for each brief." },
    { question: "When should an event brief be shared?", answer: "Share the objective, audience, preferred dates, location, expected attendance and production needs as early as possible so venue and operations can be checked." },
  ],
  "industries": [
    { question: "Which industries does OTS work with?", answer: "The proposal identifies FMCG, automotive, BFSI, telecom, real estate and D2C as sectors for the OTS industry page." },
    { question: "Does OTS offer separate industry activation plans?", answer: "The activation format can be adapted to a sector and campaign objective. Separate industry pages are planned for the top two sectors after enquiry data is reviewed." },
    { question: "Can a campaign include more than one industry or audience?", answer: "Yes. The audience and campaign scope can be planned around the brand's brief, with formats and measures agreed before execution." },
  ],
  "contact": [
    { question: "How do I contact OTS Communications?", answer: "Email james@otscommunications.com or use the enquiry form on the Contact page. The static form opens a prepared email draft for you to review and send." },
    { question: "How quickly does OTS respond to an enquiry?", answer: "The current OTS contact page says the team usually replies within one business day." },
    { question: "What should I include in an activation enquiry?", answer: "Share your objective, audience, proposed city or location, dates, scale, budget range and any permissions or reporting requirements that are already known." },
  ],
  "insights/what-is-btl-activation": [
    { question: "What is the main purpose of BTL marketing?", answer: "BTL marketing creates direct, targeted interaction with a defined audience to support outcomes such as product trial, participation, leads or retail activity." },
    { question: "Is sampling a BTL activation?", answer: "Yes. Product sampling is a common BTL format when it is planned around a defined audience, approved locations and a clear way to track distribution." },
  ],
  "insights/btl-vs-atl": [
    { question: "Is BTL better than ATL?", answer: "Neither is universally better. ATL supports broad awareness; BTL supports more direct interaction. Choose based on the campaign objective, audience and budget." },
    { question: "Can a brand use ATL and BTL together?", answer: "Yes. An integrated plan can use ATL to build reach and BTL to create local participation or product trial, with aligned messaging and timing." },
  ],
  "insights/measuring-btl-activation": [
    { question: "How do you calculate ROI for a BTL campaign?", answer: "Compare the value of the agreed outcomes with campaign cost, using a defined measurement method and reliable data source. The outcome and method depend on the campaign objective." },
    { question: "What KPIs can an activation track?", answer: "Possible indicators include participation, samples distributed, qualified leads, visits, retail activity or sales, where the data is available and the measure is agreed in advance." },
  ],
  "insights/btl-activation-brief": [
    { question: "What information should be in an activation brief?", answer: "Include the objective, audience, product, key message, geography, dates, expected scale, budget range, approvals, constraints and reporting requirements." },
    { question: "Can I send a brief if some details are not final?", answer: "Yes. Mark undecided items clearly so the agency can identify assumptions and confirm them before costing or execution." },
  ],
};

export function getPageFaqs(path: string) {
  const page = sitePages.find((item) => item.path === path);
  return page?.faqs ?? pageFaqs[path] ?? [];
}

export function getPageByPath(path: string): SitePage | undefined {
  return sitePages.find((page) => page.path === path);
}
