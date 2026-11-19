import { FaqItem } from "@/types";

export const faqData: FaqItem[] = [
  {
    id: "faq-1",
    question: "What is your primary technology stack?",
    answer:
      "My core stack is Next.js, React, TypeScript, Node.js, Express.js, and NestJS, backed by PostgreSQL, Prisma ORM, MongoDB, and Redis. On the infrastructure side, I use Docker, Linux VPS, Nginx, and Cloudflare for edge routing and caching.",
  },
  {
    id: "faq-2",
    question: "What are you currently working on?",
    answer:
      "I am currently serving as a Full-Stack Engineer at W Apparels Ltd. in Dhaka, building and maintaining custom ERP systems for store and factory management, as well as enhancing modern corporate web platforms.",
  },
  {
    id: "faq-3",
    question: "How do you achieve high throughput and maximize RPS?",
    answer:
      "I achieve high RPS by employing multi-layer caching (in-memory Redis + edge caching with Cloudflare), offloading heavy background computations via RabbitMQ message queues, indexing relational database tables with PostgreSQL, and avoiding blocking I/O on the main thread.",
  },
  {
    id: "faq-4",
    question: "Do you handle complete server deployment and DevOps?",
    answer:
      "Yes. I configure Linux VPS environments from scratch, configure Nginx as a reverse proxy with TLS/SSL certificates, package applications with Docker, and set up continuous automated deployment pipelines on Vercel and cloud servers.",
  },
  {
    id: "faq-5",
    question: "Can you build offline-first web applications and PWAs?",
    answer:
      "Absolutely. I have built production offline-first applications (like FocusLog and Company Vault) utilizing client-side storage with IndexedDB, Service Workers, progressive web app manifest configs, and background database sync when reconnected.",
  },
  {
    id: "faq-6",
    question: "Are you open to remote full-time positions or contract projects?",
    answer:
      "Yes, I am available for remote full-time engineering roles, high-impact contract projects, and technical consulting. Feel free to reach out via email or LinkedIn.",
  },
  {
    id: "faq-7",
    question: "What is your educational background?",
    answer:
      "I am pursuing a Diploma in Computer Science Technology (CST) at Rangpur Polytechnic Institute in Rangpur, Bangladesh, with expected graduation in November 2028.",
  },
  {
    id: "faq-8",
    question: "How can I get in touch with you?",
    answer:
      "You can email me directly at mahialamazad.bd@gmail.com, call/WhatsApp at +8801799668506, or connect with me on LinkedIn at linkedin.com/in/mahialamazad.",
  },
];
