// Set PORTFOLIO_URL to the public origin before building for a custom domain.
const automatic = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const configured = process.env.PORTFOLIO_URL?.trim() || (automatic ? "https://" + automatic : "");
const origin = configured ? new URL(configured) : null;
if (origin && (origin.protocol !== "https:" || origin.username || origin.password ||
    origin.pathname !== "/" || origin.search || origin.hash)) {
  throw new Error("PORTFOLIO_URL must be an HTTPS origin without a path.");
}

export const home = origin?.href;
export const previewDeployment = process.env.VERCEL_ENV === "preview";
export const title = "Rudra Patel | Software Engineering, AI & Cybersecurity";
export const description =
  "I’m Rudra Patel, a Computer Science undergraduate at SRM University AP. Explore my work in Hindi voice search, image verification and network security.";
export const image = {
  url: home ? home + "rudra-social.jpg" : "/rudra-social.jpg",
  width: 1200, height: 630,
  alt: "Rudra Patel — I build systems. Software engineering, AI and cybersecurity.",
};
export const profile = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rudra Patel",
  url: home,
  sameAs: [
    "https://github.com/rudrapatel1908",
    "https://www.linkedin.com/in/rudra-patel-7000a7324/",
  ],
  affiliation: { "@type": "CollegeOrUniversity", name: "SRM University AP" },
  knowsAbout: ["Software engineering", "Artificial intelligence", "Cybersecurity"],
};
