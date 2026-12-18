export type SectionId = "hero" | "ticker" | "features" | "solutions" | "intro" | "standard" | "services" | "results" | "process" | "pricing" | "testimonials" | "faq" | "map" | "cta" | "contact";
type Img = { src: string; alt: string; width: number; height: number };
const img = (src: string, alt: string, width: number, height: number): Img => ({ src: `/images/${src}`, alt, width, height });

export const site = {
  url: "https://example.com", // replace with the live domain
  name: "AR’S Luxurie Cleaning LLC",
  shortName: "AR’S Luxurie",
  founder: "Aericka Randle",
  description: "Licensed, insured and bonded residential, commercial and government facility cleaning in Kansas City Metro and Lee’s Summit, MO.",
  phone: "(816) 907-6336",
  email: "arsluxuriecleaning@gmail.com",
  city: "Lee’s Summit", region: "MO",
  areas: ["Kansas City Metro", "Lee’s Summit, MO", "Surrounding areas", "State-to-state travel contracts"],
  hours: "Flexible scheduling, including after-hours for offices and municipal buildings",
  social: [
    { icon: "instagram", label: "Instagram @arsluxuriecleaning", href: "https://instagram.com/arsluxuriecleaning" },
    { icon: "facebook", label: "Facebook", href: "https://facebook.com" }, // replace with your page link
    { icon: "tiktok", label: "TikTok", href: "https://tiktok.com" }, // replace or delete
  ] as { icon: "instagram" | "facebook" | "tiktok"; label: string; href: string }[],
  map: { title: "Areas We Serve", text: "We are based in Lee’s Summit. Check whether your property falls within our reach.", query: "Lee's Summit, MO", zoom: 10 },
  theme: {
    fonts: { display: "madeforDisplay", body: "madeforText" } as const,
    colors: { bg: "#FFFFFF", surface: "#EEF8F8", text: "#244C6F", muted: "#66707A", primary: "#244C6F", accent: "#5DC4C1", book: "#34B507", border: "#D5E3E8", overlay: "#14202B" },
  },
  order: ["hero", "ticker", "features", "solutions", "standard", "results", "faq", "map", "contact", "cta"] as SectionId[],
  footer: { tagline: "Luxury care for every space.", linksTitle: "Explore", servicesTitle: "Services", contactTitle: "Contact", },
  nav: [
    { label: "Home", href: "#top" }, { label: "About", href: "#about" }, { label: "Services", href: "#services" },
    { label: "Gallery", href: "#gallery" }, { label: "Contact", href: "#contact" },
  ],
  cta: { book: "Book Now!", quote: "Get a Free Quote", href: "#contact" },
  logo: img("logo.svg", "AR’S Luxurie Cleaning logo", 640, 200),
  brand: { monogram: "AR", line1: "AR’S LUXURIE", line2: "CLEANING" },
  mark: img("mark.svg", "AR’S Luxurie Cleaning monogram", 240, 240),
  hero: {
    eyebrow: "Homes, Offices & Government Buildings",
    title: "Luxury Cleaning Services in Kansas City",
    badges: ["Free Estimates", "Flexible Scheduling", "Detail-Focused"],
    image: img("hero.jpg", "Kansas City skyline", 1920, 1000),
  },
  ticker: ["Deep Cleaning", "Weekly, Biweekly & Monthly Maintenance", "Move-In / Move-Out", "Post-Construction", "Facility Cleaning"],
  features: [
    { icon: "verified", title: "Licensed, Insured & Bonded", text: "Our company is licensed, insured and bonded, giving homeowners and procurement teams the assurance they need." },
    { icon: "check", title: "BBB Accredited, A+ Rating", text: "A BBB Accredited Business with an A+ rating, serving residential, commercial and government clients." },
    { icon: "pin", title: "Government Facility Experience", text: "Experience cleaning city hall and government facilities, with flexible after-hours scheduling." },
    { icon: "shield", title: "Our Mission", text: "Not just to clean homes and businesses, but to elevate spaces and change lives." },
  ] as { icon: "verified" | "check" | "pin" | "shield"; title: string; text: string }[],
  solutions: {
    title: "Our Premium Cleaning Solutions",
    text: "Two clear paths, each planned around the way your property is used.",
    cards: [
      { icon: "home", title: "Residential Cleaning Services", text: "Enjoy an elevated, comfortable home with recurring or one-time cleaning planned around your routine.", button: "Get House Cleaning",
        points: ["Flexible Schedule: Weekly, biweekly or monthly visits.", "Deep Cleaning: A detailed top-to-bottom reset for your home.", "Move-In / Move-Out: Get a property ready for its next chapter."] },
      { icon: "building", title: "Commercial & Government Cleaning", text: "Keep city halls, municipal offices and administrative buildings clean, professional and ready for the public.", button: "Get Commercial Cleaning",
        points: ["Facility Cleaning: Scoped to your building and contract requirements.", "After-Hours Service: Scheduled around your workday.", "Post-Construction: Clear dust and residue before occupancy."] },
    ] as { icon: "home" | "building"; title: string; text: string; button: string; points: string[] }[],
  },
  intro: {
    title: "Professional Cleaning Designed Around Your Schedule",
    text: "Whether you manage a city hall or a family home, we plan recurring, deep, move-in/move-out and post-construction cleaning around your property and expectations.",
    button: "Discover Our Services",
    image: img("intro.jpg", "Detail cleaning in progress", 1000, 1000),
  },
  standard: {
    title: "The Luxurie Standard: Elevated Care for Every Space",
    paragraphs: [
      "Every property is different, so we agree on the scope and priorities with you before the work begins.",
      "Founder Aericka Randle built the company around consistency, discretion and close attention to detail.",
    ],
    images: [img("about/1.jpg", "Freshly cleaned bedroom", 1200, 1200), img("about/2.jpg", "Spotless kitchen", 800, 640), img("about/3.jpg", "Sparkling bathroom", 800, 640)],
  },
  services: {
    title: "Cleaning Services for Facilities and Homes",
    items: [
      { title: "Commercial & Government Facilities", text: "City halls, municipal offices and administrative buildings, with after-hours scheduling.", image: img("services/1.jpg", "Municipal office lobby", 800, 600) },
      { title: "Residential Deep Cleaning", text: "A top-to-bottom reset for kitchens, bathrooms, floors and detail areas.", image: img("services/2.jpg", "Deep cleaned living room", 800, 600) },
      { title: "Standard Maintenance", text: "Weekly, biweekly or monthly visits that keep your space consistently fresh.", image: img("services/3.jpg", "Tidy home interior", 800, 600) },
      { title: "Move-In / Move-Out", text: "Prepare a property for its next chapter, from cabinets to baseboards.", image: img("services/4.jpg", "Empty clean apartment", 800, 600) },
      { title: "Post-Construction", text: "Removal of construction dust and residue so the finished space is ready to use.", image: img("services/5.jpg", "Newly renovated room", 800, 600) },
    ],
  },
  results: {
    title: "Real Results: An Inside Look at Our Work",
    text: "From residential deep cleaning to facility maintenance, our work reflects the care and consistency behind our name.",
    button: "Request a Walkthrough",
    images: [1, 2, 3].map((n) => img(`results/${n}.jpg`, `Cleaning result ${n}`, 700, 990)),
  },
  process: {
    title: "How We Work",
    steps: [
      { title: "Request", text: "Tell us about your property, scope and timing." },
      { title: "Walkthrough & Quote", text: "We confirm requirements and prepare your estimate." },
      { title: "Clean", text: "Our work follows the agreed scope and schedule." },
      { title: "Follow Up", text: "Share feedback and set your recurring plan." },
    ],
  },
  pricing: {
    title: "Pricing Built Around Your Scope",
    plans: [
      { name: "Residential", price: "Free quote", text: "Deep, maintenance and move-in/move-out cleaning." },
      { name: "Commercial & Government", price: "Contract bid", text: "Scoped proposals for procurement teams and facility managers." },
      { name: "Post-Construction", price: "Free quote", text: "Priced by size, condition and timeline." },
    ],
  },
  // Add real client quotes only. The section stays hidden while this list is empty.
  testimonials: { title: "What Clients Say", items: [] as { quote: string; name: string }[] },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      { q: "How do I get an estimate?", a: "Call, email or send the quote form with your property type, size and preferred timing." },
      { q: "What is the difference between deep and maintenance cleaning?", a: "Deep cleaning is a detailed top-to-bottom reset. Maintenance cleaning keeps that standard up on a regular schedule." },
      { q: "How often can you visit?", a: "Maintenance cleaning is available weekly, biweekly or monthly." },
      { q: "When should I book post-construction cleaning?", a: "Plan it for after the building work is finished and before you move in or reopen." },
    ],
  },
  finalCta: {
    title: "Ready for a Cleaner, More Elevated Space?",
    text: "Homeowners and procurement teams: tell us what you need and we will prepare a tailored estimate.",
    button: "Request Your Free Estimate",
    image: img("cta.jpg", "City skyline at dusk", 1920, 900),
  },
  contact: {
    title: "Request a Quote",
    intro: "Call, email or send the form. Include your property type, size and preferred timing.",
    info: { phone: "Call us", email: "Email us", hours: "Scheduling" },
    labels: { name: "Full name", email: "Email", phone: "Phone (optional)", service: "Service", message: "Tell us about your space" },
    submit: "Send Request", sending: "Sending…",
    success: "Thank you. Your request has been sent.",
    error: "Your request was not sent. Please call or email us instead.",
    invalid: "Enter your name, a valid email, a service and at least 10 characters about your space.",
  },
};
