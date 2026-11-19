import { ProcessItem } from "@/types";

export const processData: ProcessItem[] = [
  {
    id: "discover-architect",
    stepNumber: "01",
    title: "Discover & Architect",
    description:
      "Deep analysis of business logic, database relationships, API payload boundaries, and high-throughput benchmarks before writing a line of code.",
    image: "/assets/imgs/pages/home-12/sec-4-process-1.webp",
  },
  {
    id: "develop-test",
    stepNumber: "02",
    title: "Precision Engineering",
    description:
      "Crafting clean, type-safe Next.js frontend components, resilient Node.js backends, secure auth models (scrypt/JWT/MFA), and performant queries.",
    image: "/assets/imgs/pages/home-12/sec-4-process-2.webp",
  },
  {
    id: "deploy-optimize",
    stepNumber: "03",
    title: "Deploy & Optimize",
    description:
      "Dockerized container builds, Nginx tuning, multi-layer Redis caching, and Cloudflare edge delivery to guarantee maximum RPS and zero downtime.",
    image: "/assets/imgs/pages/home-12/sec-4-process-3.webp",
  },
];
