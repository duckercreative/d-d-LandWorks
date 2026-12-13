/*
  DEMO/PLACEHOLDER blog data — no real posts exist for D&D LandWorks yet.
  This backs the /blog listing and /blog/[slug] template design only.
  Replace with a real Astro content collection once actual posts exist (see
  CLAUDE.md's content workflow: /deep-research → /content-brief →
  content-create → humanizer → Astro content collection, astro-site-build-
  plan Phase 7). Only the first post has a full `body` / `faqs`, to
  demonstrate the single-post template — the rest render with just their
  excerpt until real content is written.

  Each post's `image` is matched to its actual topic/category (see mapping
  below, fixed 2026-09-12 — previously cycled through 4 generic images with
  no regard for topic, e.g. the septic post showed a driveway-repair photo).
  `images` is a separate decorative pool (not topic-matched) used only for
  the /blog listing Hero slideshow and the "Photo Gallery" sidebar widget.
*/
export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  image: string;
  draft?: boolean;
  body?: { heading: string; paragraphs: string[] }[];
  faqs?: { question: string; answer: string }[];
}

export const images = [
  '/project-excavation-bucket.webp',
  '/service-grading-leveling.webp',
  '/service-site-preparation.webp',
  '/project-driveway-repair.webp',
  '/service-land-clearing.webp',
  '/project-finished-grading.webp',
];

export const posts: BlogPost[] = [
  {
    slug: 'what-does-site-prep-include-lane-county-or',
    title: 'What Does Site Prep Actually Include? A Lane County Contractor Explains',
    excerpt: 'Site preparation is not one task. Here is what actually happens between raw ground and a ready lot — from clearing through final grade — and why the order matters.',
    date: 'September 2, 2026',
    author: 'David Deggelman',
    category: 'Site Preparation',
    image: '/service-site-preparation.webp',
    body: [
      {
        heading: 'Site Prep Is Not One Thing',
        paragraphs: [
          'When someone says they need site prep, they usually mean: get the ground ready so I can build on it. What that actually involves depends entirely on what the lot looks like right now. A wooded parcel off Row River Road near Cottage Grove is a different job than a flat cleared lot in a Springfield subdivision. Both are site prep. The scope is not the same.',
          'What I see on the ground before I write an estimate: how much vegetation needs to come out, whether there are stumps that need grinding, what the natural slope does to drainage, how close the lot is to existing utilities, and how a machine is going to get in and move around. That is the real scoping conversation — not the category on an invoice.',
        ],
      },
      {
        heading: 'The Steps, in Order',
        paragraphs: [
          'Clearing comes first. Trees, brush, overgrowth, and debris have to be out before any grading can happen. On rural parcels this can be a job on its own. On already-cleared lots it might be an hour of cleanup.',
          'After clearing, topsoil gets stripped and stockpiled if it is worth saving. Topsoil is loose and organic — it cannot be a building surface, but it is valuable for finish landscaping later. It gets pushed aside and stored on-site.',
          'Rough grading is the bulk earthmoving stage. The pad gets cut to its design elevation, low spots get filled, and the site gets shaped so drainage runs away from the structure. This is where most of the machine hours go.',
          'Utility locates happen before any digging starts, not during. Oregon law requires notifying Oregon 811 at least two business days before excavation. We submit the locate request and confirm all marks are present before equipment arrives. Skipping this causes delays and damage — it is not optional.',
          'Compaction follows grading. Loose fill needs to be compacted in lifts — typically 6 to 8 inches at a time — to reach the density a foundation or driveway requires. Skipping compaction or rushing it is what causes slabs to crack and driveways to rut out in year two.',
          'Finish grading is the final pass: surface graded to drainage fall, elevation checked against plan, site handed back ready for the next crew.',
        ],
      },
      {
        heading: 'What Makes Lane County Different',
        paragraphs: [
          'Lane County\'s wet season runs October through April, and it affects when certain work can happen. Clearing and rough cuts can proceed in wet weather. Compaction cannot — soil needs to be near its optimum moisture content to compact properly. If you are building, scheduling site prep in late summer or early fall avoids most weather-related delays.',
          'Soil varies across the county. The Willamette Valley has areas of heavy clay that hold water and are slower to work. Rural parcels to the east and south — Lowell, Creswell, the Cottage Grove area — often have natural slope and existing vegetation that add clearing work before grading can begin. I note these things during the site walk because they affect timeline and cost.',
          'Lane County also requires a grading permit if a project moves more than 50 cubic yards of earth or creates a cut or fill slope steeper than 2:1. Foundation excavation under an active building permit is generally exempt. I walk through permit requirements during the estimate — it is not something you should find out about mid-project.',
        ],
      },
      {
        heading: 'What I Actually Look at on a Site Walk',
        paragraphs: [
          'David walks every property before quoting. That is not a marketing line — a quote without a site visit is a guess, and a guess causes surprises on the invoice. What I am actually checking: access for equipment, natural drainage patterns, soil conditions where I can observe them, the full scope of clearing needed, any existing utilities, and what the finished grade needs to accomplish for the build.',
          'Some of what I find changes the scope. A lot that looks flat from the road might slope toward the house footprint. A rural parcel might have stumps buried under brush that do not show until clearing starts. The site walk is how I find out what the job actually is before I put a number on it.',
        ],
      },
    ],
    faqs: [
      { question: 'What is included in site preparation?', answer: 'Site prep typically includes land clearing, topsoil stripping, rough grading, utility locates, compaction, and finish grading. The exact scope depends on the lot — a wooded rural parcel and a flat cleared lot have very different scopes even if both are called site prep.' },
      { question: 'Do I need a permit for site prep in Lane County?', answer: 'You may. Lane County requires a grading permit if the project moves more than 50 cubic yards of earth or creates a cut or fill slope steeper than 2:1. Foundation excavation under an active building permit is generally exempt. D&D will walk through permit requirements during your estimate.' },
      { question: 'Can site prep happen in the rain?', answer: 'Some of it. Clearing and rough grading can proceed in wet conditions. Compaction requires soil to be at the right moisture content — too wet and it will not compact properly. Lane County\'s rainy season (October–April) is the main timing factor. Scheduling in late summer avoids most of these delays.' },
      { question: 'Why does David walk every site before quoting?', answer: 'A satellite photo shows lot size but not soil conditions, slope, buried utilities, clearing scope, or equipment access constraints. These are the variables that determine whether a job takes one day or four. The site walk is how the estimate gets accurate.' },
      { question: 'How long does site prep take in Lane County?', answer: 'A small residential lot that is already mostly clear may take one to two days. A wooded rural parcel with stumps, significant slope, and multiple clearing passes can take several days. The site visit is the only way to give a real timeline.' },
    ],
  },
  {
    slug: 'excavation-cost-lane-county-or',
    title: 'How Much Does Excavation Cost in Lane County, Oregon?',
    excerpt: 'What actually drives the price of an excavation job, and why a flat "per hour" rate only tells half the story.',
    date: 'August 26, 2026',
    author: 'David Deggelman',
    category: 'Cost Guides',
    image: '/service-excavation.webp',
    body: [
      {
        heading: 'Why Excavation Costs Vary So Much',
        paragraphs: [
          'If you search for excavation costs and find a tidy number like "$3 to $8 per square foot," treat it as a starting point, not a quote. Excavation pricing in Lane County depends on the actual conditions on your property: how much clearing is needed, whether the soil is workable or sticky clay, how steep the slope is, and how well a machine can get to the work area. Two properties a mile apart can have entirely different scopes.',
          'Most excavation contractors in the Eugene and Springfield area price by the job, not by the hour — though equipment rental often runs $400 to $1,200 per day depending on machine size. What you are really paying for is the full scope: machine time, operator time, haul-off if soil needs to leave the site, any clearing or grubbing that has to happen first, and backfill or finish grading at the end.',
        ],
      },
      {
        heading: 'Typical Cost Ranges for Common Jobs',
        paragraphs: [
          'Site preparation for a residential build in Lane County typically runs $3,000 to $12,000 depending on lot size, how much clearing is involved, and how much soil needs to move. A simple lot on flat ground with no trees costs far less than a wooded sloped parcel that needs stumps ground and a building pad cut.',
          'Foundation excavation for a single-family home generally runs $1,500 to $6,000 for the dig itself, more if the site needs substantial prep work beforehand. Utility trenching runs $8 to $25 per linear foot depending on depth, soil, and what goes in the trench. French drain and drainage excavation averages $3,000 to $4,500 for a residential project, with a wide range based on system length and discharge type. Land grading for a typical lot runs $1,000 to $6,700 depending on the amount of material that needs to move.',
          'Septic excavation varies by system type, drainfield size, and soil conditions. Because septic installation requires DEQ certification in Oregon, not every excavation contractor can legally do this work — verify before you hire.',
        ],
      },
      {
        heading: 'What Adds to the Cost in Lane County Specifically',
        paragraphs: [
          'Lane County\'s soil is not uniform. The Willamette Valley has areas of Malpass clay, particularly in the Eugene metro, that is dense and difficult to work when wet. Clay soil moves slower, sticks to equipment, and can require more machine passes than a sandier mix. If your property is in one of these areas, your contractor should factor that in upfront — not add it as a surprise after work starts.',
          'Rural properties east and south of Springfield — Lowell, Creswell, Cottage Grove — tend to have more natural slope and may need clearing before any grading or excavation can begin. Tight rural access roads also limit which equipment can reach the site, sometimes requiring a smaller, slower machine where a larger one would otherwise do the job faster.',
          'Wet season timing matters. Lane County gets significant rainfall between October and April. Some excavation work, like rough cuts and clearing, can proceed in wet conditions. Compaction and finish grading generally cannot — soil needs to be at the right moisture content to compact properly. Scheduling work in late summer or early fall avoids most of these delays.',
        ],
      },
      {
        heading: 'How to Get a Real Number for Your Property',
        paragraphs: [
          'The only way to get an accurate excavation estimate is to have someone walk the site. A satellite photo can show approximate lot size, but it cannot tell you soil conditions, existing utilities, actual slope, or access constraints. These are the variables that determine whether a job takes one day or four.',
          'D&D LandWorks provides free on-site estimates for excavation and site prep projects in Lane County. David walks the property, reviews the scope, and provides a number based on what\'s actually there. No phone quotes, no guessing from Google Maps. Call 541-401-8726 to schedule.',
        ],
      },
    ],
    faqs: [
      { question: 'How much does excavation cost per hour in Oregon?', answer: 'Equipment rental for a mid-size excavator runs $400 to $1,200 per day in the Eugene area, but most contractors price by the job, not by the hour. A per-hour rate without knowing the full scope is not a useful number for budgeting.' },
      { question: 'Does Lane County soil affect excavation cost?', answer: 'Yes. Areas with Malpass clay are denser and slower to work, particularly when wet. Steep rural parcels may also require clearing before excavation can begin, adding to the total scope.' },
      { question: 'Is excavation more expensive in wet weather?', answer: 'Wet ground does not necessarily stop excavation, but it can slow compaction and finish grading, pushing those phases back. Scheduling in late summer or fall avoids most weather-related delays in Lane County.' },
      { question: 'Do I need a permit for excavation in Lane County?', answer: 'It depends on scope. Lane County requires a grading permit if the project moves more than 50 cubic yards or creates a cut or fill slope steeper than 2:1. Foundation excavation under an active building permit is typically exempt. Ask during your estimate.' },
    ],
  },
  {
    slug: 'land-clearing-vs-brush-clearing',
    title: "Land Clearing vs. Brush Clearing: What's the Difference",
    excerpt: 'Two services that sound similar but solve different problems, and how to tell which one your property needs.',
    date: 'August 19, 2026',
    author: 'David Deggelman',
    category: 'Land Clearing',
    image: '/service-land-clearing.webp',
    draft: true,
  },
  {
    slug: 'deq-certification-septic-install',
    title: 'What DEQ Certification Means for Your Septic Install',
    excerpt: "Why a standard excavation license isn't enough to legally install or repair a septic system in Oregon.",
    date: 'August 12, 2026',
    author: 'David Deggelman',
    category: 'Septic Systems',
    image: '/service-septic-install.webp',
    draft: true,
  },
  {
    slug: 'signs-your-yard-needs-drainage-work',
    title: 'Signs Your Yard Needs Drainage Work',
    excerpt: 'Standing water, soggy patches, and a soaked foundation line, what they usually mean and what actually fixes them.',
    date: 'August 5, 2026',
    author: 'David Deggelman',
    category: 'Drainage',
    image: '/drainage-pipe-installation-eugene-oregon.webp',
    draft: true,
  },
  {
    slug: 'grading-101-getting-slope-right',
    title: 'Grading 101: Getting the Slope Right the First Time',
    excerpt: "Why grade matters more than it looks like it should, and what happens down the line when it's off.",
    date: 'July 29, 2026',
    author: 'David Deggelman',
    category: 'Grading',
    image: '/service-grading-leveling.webp',
    draft: true,
  },
  {
    slug: 'utility-trenching-what-to-know',
    title: 'Utility Trenching: What to Know Before You Dig',
    excerpt: 'Call-before-you-dig rules, depth requirements, and why utility trenching is rarely a DIY weekend project.',
    date: 'July 22, 2026',
    author: 'David Deggelman',
    category: 'Utility Excavation',
    image: '/service-utility-trenching.webp',
    draft: true,
  },
  {
    slug: 'repair-vs-replace-damaged-driveway',
    title: 'When to Repair vs. Replace a Damaged Driveway',
    excerpt: 'Cracking, potholes, and drainage issues, the signs that separate a patch job from a full regrade.',
    date: 'July 15, 2026',
    author: 'David Deggelman',
    category: 'Driveway Repair',
    image: '/service-driveway-repair.webp',
    draft: true,
  },
  {
    slug: 'foundation-excavation-what-contractor-checks',
    title: 'Foundation Excavation: What a Contractor Checks Before Digging',
    excerpt: 'Soil type, slope, and buried utilities, the site checks that happen before the first bucket of dirt moves.',
    date: 'July 8, 2026',
    author: 'David Deggelman',
    category: 'Foundation Excavation',
    image: '/service-foundation-excavation.webp',
    draft: true,
  },
  {
    slug: 'slope-stabilization-stopping-erosion',
    title: 'Slope Stabilization: Stopping Erosion Before It Starts',
    excerpt: 'How an eroding slope gets identified early, and the excavation work that actually holds it in place.',
    date: 'July 1, 2026',
    author: 'David Deggelman',
    category: 'Slope Stabilization',
    image: '/service-slope-stabilization.webp',
    draft: true,
  },
  {
    slug: 'choosing-excavation-contractor-lane-county',
    title: 'Choosing an Excavation Contractor in Lane County',
    excerpt: 'What to check before hiring: license, bonding, certifications, and the questions worth asking upfront.',
    date: 'June 24, 2026',
    author: 'David Deggelman',
    category: 'Hiring Guide',
    image: '/project-site-layout-survey.webp',
    draft: true,
  },
  {
    slug: 'free-estimates-what-to-expect',
    title: 'Free Estimates: What to Expect During a Site Walkthrough',
    excerpt: 'What David actually looks at on-site before a number goes on paper, and why it takes longer than a phone quote.',
    date: 'June 17, 2026',
    author: 'David Deggelman',
    category: 'Estimates',
    image: '/project-finished-grading.webp',
    draft: true,
  },
];
