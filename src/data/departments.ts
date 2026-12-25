export const departments = [
  {
    id: "software-engineering",
    name: "Software Engineering and Development",
    description:
      "Build websites, applications and the systems behind them, from user interfaces and APIs to databases, testing and software delivery.",
  },
  {
    id: "cybersecurity-cloud",
    name: "Cybersecurity and Cloud Computing",
    description:
      "Learn how systems, networks and data are protected, and how organisations deploy and manage applications in the cloud.",
  },
  {
    id: "data-product-project",
    name: "Data, Product and Project Management",
    description:
      "Turn data into insight, design useful digital products, and plan and deliver projects with structure and confidence.",
  },
  {
    id: "creative-media",
    name: "Creative and Digital Media",
    description:
      "Develop design, video and marketing skills for brands, businesses and digital platforms.",
  },
  {
    id: "digital-business",
    name: "Digital Business and Professional Skills",
    description:
      "Build the foundations for remote business support and confident use of essential IT systems.",
  },
  {
    id: "emerging-tech-finance",
    name: "Emerging Technologies and Financial Education",
    description:
      "Understand blockchain technology and the foreign exchange market, with a focus on responsible practice and risk awareness.",
  },
] as const;

export type DepartmentId = (typeof departments)[number]["id"];

export const getDepartment = (id: string) => departments.find((d) => d.id === id);
