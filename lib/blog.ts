export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  featured?: boolean;
  sections: { title: string; copy: string; points?: string[] }[];
};



export const blogPosts: BlogPost[] = [
  {
    slug: "planning-a-btl-activation",
    title: "How to plan a BTL activation that people actually notice",
    excerpt: "A practical framework for turning an activation brief into a clear, relevant and measurable on-ground experience.",
    category: "Campaign planning",
    date: "December 12, 2026",
    readTime: "6 min read",
    featured: true,
    sections: [
      {
        title: "Start with the audience behaviour",
        copy: "A strong activation begins outside the brand brief. Identify who you need to reach, where they already spend time, what may catch their attention and what action you want them to take.",
        points: ["Define the primary audience, not a general demographic.", "Choose the place and moment with the least friction.", "Set one primary outcome before choosing formats."],
      },
      {
        title: "Design for participation",
        copy: "Visibility is useful, but participation creates memory. Keep the first interaction simple, the brand message visible and the reward or takeaway relevant to the audience.",
        points: ["Make the first 10 seconds easy to understand.", "Give every team member a clear conversation role.", "Keep queues, permissions and crowd flow practical."],
      },
      {
        title: "Build measurement into the setup",
        copy: "Measurement should be decided before launch day. The reporting format must match the objective, whether that is qualified interactions, trial, leads, store visits or participation.",
        points: ["Agree one counting method with the execution team.", "Prepare daily reporting at the same time and format.", "Document exceptions, weather, venue changes and lost hours."],
      },
    ],
  },
  {
    slug: "choosing-the-right-btl-format",
    title: "Choosing the right BTL format for your brand objective",
    excerpt: "Sampling, mall experiences, retail promotions and roadshows serve different goals. Here is how to choose with intent.",
    category: "Activation formats",
    date: "November 28, 2026",
    readTime: "5 min read",
    sections: [
      {
        title: "Match the format to the action",
        copy: "Sampling is strongest when trial can influence a choice. Mall activations work when discovery and participation matter. Retail activity supports visibility at or near purchase.",
        points: ["Use sampling when product trial is essential.", "Use mall formats when engagement and dwell time matter.", "Use roadshows when geographic reach is a priority."],
      },
      {
        title: "Evaluate the site, not only the format",
        copy: "The same format can produce very different results in different locations. Footfall quality, accessibility, permissions, staffing and surrounding activity all shape outcomes.",
      },
      {
        title: "Plan for the full customer journey",
        copy: "A memorable on-ground moment should connect to the next brand action. Include clear calls to action, useful takeaways and consent-led data capture where appropriate.",
      },
    ],
  },
  {
    slug: "btl-campaign-measurement",
    title: "BTL campaign measurement: metrics that matter",
    excerpt: "Move beyond footfall numbers and define metrics that show engagement, quality and business relevance.",
    category: "Measurement",
    date: "November 10, 2026",
    readTime: "7 min read",
    sections: [
      {
        title: "Separate reach from outcome",
        copy: "A high footfall number does not prove that an activation influenced the intended audience. Define which interactions were genuine, qualified and useful.",
      },
      {
        title: "Use a mixed scorecard",
        copy: "Combine execution measures with experience and outcome measures. The right mix depends on the objective and should remain consistent throughout the campaign.",
        points: ["Execution: hours delivered, units distributed, team attendance.", "Experience: participation, dwell time, opt-in leads.", "Outcome: store visits, sales signals or follow-up response."],
      },
      {
        title: "Report quickly and clearly",
        copy: "Daily reporting helps teams correct underperforming locations and strengthen what is working. Keep definitions stable and flag estimates rather than presenting them as exact counts.",
      },
    ],
  },
  {
    slug: "writing-a-better-activation-brief",
    title: "What should be inside a better activation brief?",
    excerpt: "The six details that help an agency plan faster, execute safer and report with less ambiguity.",
    category: "Campaign briefing",
    date: "October 24, 2026",
    readTime: "4 min read",
    sections: [
      {
        title: "Give context, not just a format",
        copy: "An effective brief explains why the campaign matters, who it reaches and what action should follow. The format is a response to that context, not the starting point.",
      },
      {
        title: "Make constraints visible",
        copy: "Share geography, budget boundaries, approved venues, timing, brand guidelines and any category restrictions early. Hidden constraints create avoidable revisions later.",
      },
      {
        title: "Define success before production",
        copy: "Agree the primary objective, reporting fields, responsible team, approval flow and launch dependencies. A clear decision owner keeps execution moving.",
        points: ["Objective and target audience", "Locations and operating dates", "Budget and available permissions", "Team, permissions and safety requirements", "Reporting and proof of execution"],
      },
    ],
  },
];
