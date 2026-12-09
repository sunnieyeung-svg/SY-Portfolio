export type ProjectSection = {
  id: string;
  label: string;
  title?: string;
  notes?: { label?: string; text: string }[];
  facts?: { label: string; text: string }[];
  links?: { id: string; label: string; description?: string }[];
};

export type ProjectOutline = {
  title: string;
  tags: string[];
  sections: ProjectSection[];
  action: { id: string; label: string; sectionId?: string };
};

export const lushOutline: ProjectOutline = {
  title: "Lush website redesign",
  tags: ["ui design", "art direction"],
  sections: [
    {
      id: "overview",
      label: "Overview",
      title: "Why redesign Lush?",
      facts: [
        { label: "Timeline", text: "15 weeks" },
        { label: "Role", text: "UI/UX, art direction, interaction design" },
        { label: "Team", text: "Sunnie Yeung" },
        { label: "Tools", text: "Adobe CC, Figma, Jitter" },
      ],
      notes: [
        { label: "Problem", text: "Lush’s store experience is playful and easy to explore, but its website can make finding products feel complicated." },
        { label: "Opportunity", text: "Design a website that makes product discovery clearer while expressing more of the brand’s personality." },
      ],
    },
    {
      id: "research",
      label: "Research & Direction",
      title: "What was the inspiration?",
      notes: [{ text: "Inspired by Lush’s mission to “leave the world lusher than we found it,” I explored an extraterrestrial art direction using vibrant colors, organic shapes, and playful graphics to reflect how otherworldly Lush’s products are." }],
    },
    {
      id: "solutions",
      label: "Solutions",
      links: [
        { id: "homepage", label: "Homepage", description: "Balances direct shopping with discovery through categories, benefits, and interactive experiences." },
        { id: "mega-menu", label: "Mega Menu", description: "Organizes the catalog into clearer shopping paths and brings product imagery into the navigation." },
        { id: "product-cards", label: "Product Cards", description: "Puts the product, ingredients, price, and add-to-bag action into one view." },
        { id: "bath-bomb-lab", label: "Bath Bomb Lab", description: "Makes product customization interactive, inspired by the experimentation of a Lush store." },
      ],
    },
    {
      id: "design-system",
      label: "Design System",
      title: "Playful by nature, intentional by design.",
      notes: [{ text: "The design system combines bold typography, vibrant colors, and organic shapes with clean and consistent UI components. This allows Lush’s personality to shine without getting in the way of the shopping experience." }],
    },
    {
      id: "takeaways",
      label: "Takeaways",
      title: "Finding the balance between fun and functionality.",
      notes: [{ text: "Through this project, I learned how to balance a brand’s personality with usability. A website should not only be easy to use but also feel like an experience unique to the brand." }],
    },
  ],
  action: { id: "prototype", label: "View prototype walkthrough", sectionId: "solutions" },
};

export const films = [
  { slug: "artechouse", title: "ARTECHOUSE", description: "A dynamic brand identity in motion.", film: "Animated logo", tags: ["dynamic branding", "motion design"] },
  { slug: "catnap", title: "CATNAP", description: "A kinetic typography and motion design project.", film: "Typeface film", tags: ["kinetic typography", "motion design"] },
  { slug: "tonys-chocolonely", title: "Tony’s Chocolonely", description: "An integrated campaign using AI-assisted design.", film: "Campaign film", tags: ["integrated campaign", "ai assisted design"] },
];

export function getProjectOutline(pathname: string): ProjectOutline | undefined {
  if (pathname === "/work/lush") return lushOutline;

  const project = films.find(({ slug }) => pathname === `/work/${slug}`);
  if (!project) return;

  return {
    title: project.title,
    tags: project.tags,
    sections: [
      { id: "overview", label: "Overview", notes: [{ text: project.description }] },
      { id: "film", label: "Project film", title: project.film },
    ],
    action: { id: "film", label: "View project film" },
  };
}
