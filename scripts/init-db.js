import pg from "pg";
import bcrypt from "bcryptjs";

const { Pool } = pg;

const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ||
    "postgresql://mahi:1234@localhost:5432/portfolio_db",
});

async function initDb() {
  console.log("Connecting to PostgreSQL...");
  const client = await pool.connect();
  try {
    console.log("Creating tables if they do not exist...");

    await client.query(`
      CREATE TABLE IF NOT EXISTS profile (
        id INT PRIMARY KEY DEFAULT 1,
        full_name VARCHAR(255) NOT NULL,
        headline_line1 VARCHAR(255) NOT NULL,
        headline_line2 VARCHAR(255) NOT NULL,
        status_text VARCHAR(255) NOT NULL,
        subheadline TEXT NOT NULL,
        bio TEXT NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(100) NOT NULL,
        location VARCHAR(255) NOT NULL,
        github_url VARCHAR(255) NOT NULL,
        linkedin_url VARCHAR(255) NOT NULL,
        website_url VARCHAR(255) NOT NULL,
        years_experience VARCHAR(50) DEFAULT '3+',
        projects_count VARCHAR(50) DEFAULT '25+',
        clients_count VARCHAR(50) DEFAULT '15+',
        avatar_url VARCHAR(500) DEFAULT '/assets/imgs/mahi-avatar.png',
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS projects (
        id SERIAL PRIMARY KEY,
        num VARCHAR(20) NOT NULL,
        title VARCHAR(255) NOT NULL,
        description TEXT NOT NULL,
        image VARCHAR(500) NOT NULL,
        href VARCHAR(500) NOT NULL,
        tags JSONB NOT NULL DEFAULT '[]',
        display_order INT DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS services (
        id SERIAL PRIMARY KEY,
        num VARCHAR(20) NOT NULL,
        title VARCHAR(255) NOT NULL,
        description TEXT NOT NULL,
        href VARCHAR(500) NOT NULL,
        tags JSONB NOT NULL DEFAULT '[]',
        is_filled_icon BOOLEAN DEFAULT FALSE,
        display_order INT DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS process_steps (
        id SERIAL PRIMARY KEY,
        step_number VARCHAR(20) NOT NULL,
        title VARCHAR(255) NOT NULL,
        description TEXT NOT NULL,
        image VARCHAR(500) NOT NULL,
        display_order INT DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS testimonials (
        id SERIAL PRIMARY KEY,
        quote TEXT NOT NULL,
        author VARCHAR(255) NOT NULL,
        role VARCHAR(255) NOT NULL,
        avatar VARCHAR(500) NOT NULL,
        is_dark BOOLEAN DEFAULT FALSE,
        display_order INT DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS faqs (
        id SERIAL PRIMARY KEY,
        question TEXT NOT NULL,
        answer TEXT NOT NULL,
        display_order INT DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS contact_messages (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) NOT NULL,
        message TEXT NOT NULL,
        is_read BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS admin_users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(100) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 1. Profile seed
    const profileRes = await client.query("SELECT COUNT(*) FROM profile");
    if (parseInt(profileRes.rows[0].count, 10) === 0) {
      console.log("Seeding profile...");
      await client.query(`
        INSERT INTO profile (
          id, full_name, headline_line1, headline_line2, status_text,
          subheadline, bio, email, phone, location,
          github_url, linkedin_url, website_url,
          years_experience, projects_count, clients_count, avatar_url
        ) VALUES (
          1,
          'Mahi Alam Azad',
          'High-Performance Systems.',
          'Modern Full-Stack Engineering.',
          'Full-Stack Engineer @ W Apparels Ltd. • Available for Opportunities',
          'Architecting ERP solutions for garment manufacturing, distributed task queues with RabbitMQ, and edge-cached web applications focused on maximizing RPS and sub-second latency.',
          'Performance-oriented Full-Stack Engineer with proven experience designing and deploying high-concurrency enterprise applications, relational database schemas, message queues, and cloud infrastructure.',
          'mahialamazad.bd@gmail.com',
          '+8801799668506',
          'Pirganj, Rangpur, Bangladesh',
          'https://github.com/MahiAlamAzads',
          'https://www.linkedin.com/in/mahialamazad',
          'https://mahialamazad.com',
          '3+',
          '25+',
          '15+',
          '/assets/imgs/mahi-avatar.png'
        );
      `);
    }

    // 2. Projects seed
    const projectsRes = await client.query("SELECT COUNT(*) FROM projects");
    if (parseInt(projectsRes.rows[0].count, 10) === 0) {
      console.log("Seeding projects...");
      const projects = [
        {
          num: "01",
          title: "FocusLog — Offline-First Work & Timer Suite",
          description: "A mobile-first, offline-first productivity and tracking platform featuring scrypt password security, SHA-256 session tokens, MFA authentication, and real-time IndexedDB synchronization with PostgreSQL.",
          image: "/assets/imgs/pages/home-12/sec-2-project-1.webp",
          href: "https://track-my-work-eosin.vercel.app",
          tags: JSON.stringify([
            { label: "Next.js", isFilled: true },
            { label: "TypeScript" },
            { label: "PostgreSQL" },
            { label: "Prisma" },
            { label: "Zustand" }
          ]),
          display_order: 1,
        },
        {
          num: "02",
          title: "High-Speed Task Transportation System",
          description: "Distributed microservices architecture powered by RabbitMQ message queues and Redis pub/sub. Decouples heavy background computations from light real-time updates while maximizing requests-per-second.",
          image: "/assets/imgs/pages/home-12/sec-2-project-2.webp",
          href: "https://github.com/MahiAlamAzads",
          tags: JSON.stringify([
            { label: "RabbitMQ" },
            { label: "Redis Pub/Sub" },
            { label: "Node.js" },
            { label: "High Concurrency" }
          ]),
          display_order: 2,
        },
        {
          num: "03",
          title: "Meridian Hotel PMS & Booking Engine",
          description: "Full-stack property management software with granular role-based access control (RBAC), live room availability calendar, dynamic pricing rules, reservation lifecycle tracking, and financial analytics.",
          image: "/assets/imgs/pages/home-12/sec-2-project-3.webp",
          href: "https://hotel-managment-app123.vercel.app",
          tags: JSON.stringify([
            { label: "Next.js" },
            { label: "Prisma ORM" },
            { label: "PostgreSQL" },
            { label: "Tailwind CSS" },
            { label: "Analytics" }
          ]),
          display_order: 3,
        },
        {
          num: "04",
          title: "Company Vault — Encrypted Secrets & Env Manager",
          description: "Progressive Web Application (PWA) built for engineering teams to manage encrypted environment variables, deployment tokens, and microservice secrets with client-side cryptographic hashing.",
          image: "/assets/imgs/pages/home-12/sec-2-project-4.webp",
          href: "https://env-manager-pi.vercel.app",
          tags: JSON.stringify([
            { label: "PWA" },
            { label: "TypeScript" },
            { label: "Security" },
            { label: "Docker" },
            { label: "Next.js" }
          ]),
          display_order: 4,
        },
      ];

      for (const p of projects) {
        await client.query(
          `INSERT INTO projects (num, title, description, image, href, tags, display_order)
           VALUES ($1, $2, $3, $4, $5, $6, $7)`,
          [p.num, p.title, p.description, p.image, p.href, p.tags, p.display_order]
        );
      }
    }

    // 3. Services seed
    const servicesRes = await client.query("SELECT COUNT(*) FROM services");
    if (parseInt(servicesRes.rows[0].count, 10) === 0) {
      console.log("Seeding services...");
      const services = [
        {
          num: "01",
          title: "Full-Stack Web Development",
          description: "Modern, responsive, production-ready web applications built with Next.js, React, and TypeScript. Seamless Server/Client component architecture, clean layouts, and top-tier SEO.",
          href: "https://github.com/MahiAlamAzads",
          tags: JSON.stringify(["Next.js", "React 19", "TypeScript", "Tailwind CSS"]),
          is_filled_icon: true,
          display_order: 1,
        },
        {
          num: "02",
          title: "High-Performance Backend & APIs",
          description: "Engineered for high concurrency and maximum Requests-Per-Second (RPS). Resilient RESTful and WebSocket microservices using Node.js, Express, and NestJS with defensive rate-limiting.",
          href: "https://github.com/MahiAlamAzads",
          tags: JSON.stringify(["Node.js", "Express.js", "NestJS", "Max RPS"]),
          is_filled_icon: false,
          display_order: 2,
        },
        {
          num: "03",
          title: "Database Engineering & ORM",
          description: "Relational schema modeling, indexing, query optimization, and migration workflows using PostgreSQL, Prisma ORM, MySQL, and MongoDB. Structured for strict data integrity.",
          href: "https://github.com/MahiAlamAzads",
          tags: JSON.stringify(["PostgreSQL", "Prisma ORM", "MongoDB", "MySQL"]),
          is_filled_icon: false,
          display_order: 3,
        },
        {
          num: "04",
          title: "Multi-Layer Caching & Message Queues",
          description: "Drastically cut down latency with Redis caching layers, background job queues with RabbitMQ, and Cloudflare Edge caching for ultra-responsive user experiences.",
          href: "https://github.com/MahiAlamAzads",
          tags: JSON.stringify(["Redis", "RabbitMQ", "Cloudflare", "Edge Computing"]),
          is_filled_icon: false,
          display_order: 4,
        },
        {
          num: "05",
          title: "Enterprise ERP & SaaS Solutions",
          description: "Store and inventory management software, clinic and school management applications, granular role-based permissions (RBAC), and mission-critical internal business platforms.",
          href: "https://github.com/MahiAlamAzads",
          tags: JSON.stringify(["ERP Systems", "RBAC", "Store Management", "SaaS"]),
          is_filled_icon: false,
          display_order: 5,
        },
        {
          num: "06",
          title: "DevOps & Cloud VPS Deployment",
          description: "End-to-end Linux VPS configuration, Docker container orchestration, Nginx reverse proxy tuning, SSL certification, and automated deployment pipelines on Vercel and cloud hosts.",
          href: "https://github.com/MahiAlamAzads",
          tags: JSON.stringify(["Docker", "Linux VPS", "Nginx", "CI/CD"]),
          is_filled_icon: false,
          display_order: 6,
        },
      ];

      for (const s of services) {
        await client.query(
          `INSERT INTO services (num, title, description, href, tags, is_filled_icon, display_order)
           VALUES ($1, $2, $3, $4, $5, $6, $7)`,
          [s.num, s.title, s.description, s.href, s.tags, s.is_filled_icon, s.display_order]
        );
      }
    }

    // 4. Process steps seed
    const processRes = await client.query("SELECT COUNT(*) FROM process_steps");
    if (parseInt(processRes.rows[0].count, 10) === 0) {
      console.log("Seeding process steps...");
      const steps = [
        {
          step_number: "01",
          title: "Discover & Architect",
          description: "Deep analysis of business logic, database relationships, API payload boundaries, and high-throughput benchmarks before writing a line of code.",
          image: "/assets/imgs/pages/home-12/sec-4-process-1.webp",
          display_order: 1,
        },
        {
          step_number: "02",
          title: "Precision Engineering",
          description: "Crafting clean, type-safe Next.js frontend components, resilient Node.js backends, secure auth models (scrypt/JWT/MFA), and performant queries.",
          image: "/assets/imgs/pages/home-12/sec-4-process-2.webp",
          display_order: 2,
        },
        {
          step_number: "03",
          title: "Deploy & Optimize",
          description: "Dockerized container builds, Nginx tuning, multi-layer Redis caching, and Cloudflare edge delivery to guarantee maximum RPS and zero downtime.",
          image: "/assets/imgs/pages/home-12/sec-4-process-3.webp",
          display_order: 3,
        },
      ];

      for (const st of steps) {
        await client.query(
          `INSERT INTO process_steps (step_number, title, description, image, display_order)
           VALUES ($1, $2, $3, $4, $5)`,
          [st.step_number, st.title, st.description, st.image, st.display_order]
        );
      }
    }

    // 5. Testimonials seed
    const testimonialsRes = await client.query("SELECT COUNT(*) FROM testimonials");
    if (parseInt(testimonialsRes.rows[0].count, 10) === 0) {
      console.log("Seeding testimonials...");
      const testimonials = [
        {
          quote: "Mahi revolutionized our store management workflow with our custom ERP system. Inventory tracking and order dispatches run with speed and rock-solid reliability.",
          author: "Production Manager",
          role: "W Apparels Ltd., Dhaka",
          avatar: "/assets/imgs/pages/home-12/sec-7-avatar-1.webp",
          is_dark: false,
          display_order: 1,
        },
        {
          quote: "Mahi handles everything from modern UI to complex backend APIs and VPS deployments. He delivered our clinic and school management systems smoothly.",
          author: "Technical Director",
          role: "TechTeamLead",
          avatar: "/assets/imgs/pages/home-12/sec-7-avatar-2.webp",
          is_dark: false,
          display_order: 2,
        },
        {
          quote: "He is obsessed with latency and maximizing RPS. Introducing multi-layer caching with Redis and Cloudflare edge cut our response times to single-digit milliseconds.",
          author: "Senior Architect",
          role: "Devepath Ecosystem",
          avatar: "/assets/imgs/pages/home-12/sec-7-avatar-3.webp",
          is_dark: true,
          display_order: 3,
        },
        {
          quote: "The offline-first IndexedDB sync and robust session security in FocusLog gave our distributed team complete confidence. A top-tier engineer.",
          author: "Product Owner",
          role: "SaaS Client",
          avatar: "/assets/imgs/pages/home-12/sec-7-avatar-4.webp",
          is_dark: false,
          display_order: 4,
        },
        {
          quote: "The Meridian Hotel PMS has streamlined our reservation pipeline, room availability calendar, and revenue metrics. Truly exceptional execution.",
          author: "Operations Lead",
          role: "Hospitality Management",
          avatar: "/assets/imgs/pages/home-12/sec-7-avatar-5.webp",
          is_dark: false,
          display_order: 5,
        },
        {
          quote: "His understanding of distributed task queues with RabbitMQ and clean OOP architecture is rare. Always writes maintainable, benchmarked code.",
          author: "Full-Stack Engineer",
          role: "Open Source Collaborator",
          avatar: "/assets/imgs/pages/home-12/sec-7-avatar-6.webp",
          is_dark: false,
          display_order: 6,
        },
      ];

      for (const t of testimonials) {
        await client.query(
          `INSERT INTO testimonials (quote, author, role, avatar, is_dark, display_order)
           VALUES ($1, $2, $3, $4, $5, $6)`,
          [t.quote, t.author, t.role, t.avatar, t.is_dark, t.display_order]
        );
      }
    }

    // 6. FAQs seed
    const faqsRes = await client.query("SELECT COUNT(*) FROM faqs");
    if (parseInt(faqsRes.rows[0].count, 10) === 0) {
      console.log("Seeding FAQs...");
      const faqs = [
        {
          question: "What is your primary technology stack?",
          answer: "My core stack is Next.js, React, TypeScript, Node.js, Express.js, and NestJS, backed by PostgreSQL, Prisma ORM, MongoDB, and Redis. On the infrastructure side, I use Docker, Linux VPS, Nginx, and Cloudflare for edge routing and caching.",
          display_order: 1,
        },
        {
          question: "What are you currently working on?",
          answer: "I am currently serving as a Full-Stack Engineer at W Apparels Ltd. in Dhaka, building and maintaining custom ERP systems for store and factory management, as well as enhancing modern corporate web platforms.",
          display_order: 2,
        },
        {
          question: "How do you achieve high throughput and maximize RPS?",
          answer: "I achieve high RPS by employing multi-layer caching (in-memory Redis + edge caching with Cloudflare), offloading heavy background computations via RabbitMQ message queues, indexing relational database tables with PostgreSQL, and avoiding blocking I/O on the main thread.",
          display_order: 3,
        },
        {
          question: "Do you handle complete server deployment and DevOps?",
          answer: "Yes. I configure Linux VPS environments from scratch, configure Nginx as a reverse proxy with TLS/SSL certificates, package applications with Docker, and set up continuous automated deployment pipelines on Vercel and cloud servers.",
          display_order: 4,
        },
        {
          question: "Can you build offline-first web applications and PWAs?",
          answer: "Absolutely. I have built production offline-first applications (like FocusLog and Company Vault) utilizing client-side storage with IndexedDB, Service Workers, progressive web app manifest configs, and background database sync when reconnected.",
          display_order: 5,
        },
        {
          question: "Are you open to remote full-time positions or contract projects?",
          answer: "Yes, I am available for remote full-time engineering roles, high-impact contract projects, and technical consulting. Feel free to reach out via email or LinkedIn.",
          display_order: 6,
        },
        {
          question: "What is your educational background?",
          answer: "I am pursuing a Diploma in Computer Science Technology (CST) at Rangpur Polytechnic Institute in Rangpur, Bangladesh, with expected graduation in November 2028.",
          display_order: 7,
        },
        {
          question: "How can I get in touch with you?",
          answer: "You can email me directly at mahialamazad.bd@gmail.com, call/WhatsApp at +8801799668506, or connect with me on LinkedIn at linkedin.com/in/mahialamazad.",
          display_order: 8,
        },
      ];

      for (const f of faqs) {
        await client.query(
          `INSERT INTO faqs (question, answer, display_order)
           VALUES ($1, $2, $3)`,
          [f.question, f.answer, f.display_order]
        );
      }
    }

    // 7. Admin user seed
    const adminRes = await client.query("SELECT COUNT(*) FROM admin_users");
    if (parseInt(adminRes.rows[0].count, 10) === 0) {
      console.log("Seeding admin user...");
      const salt = await bcrypt.genSalt(10);
      const hash = await bcrypt.hash("admin123", salt);
      await client.query(
        `INSERT INTO admin_users (username, password_hash)
         VALUES ($1, $2)`,
        ["admin", hash]
      );
      console.log("Default admin created: username 'admin', password 'admin123'");
    }

    console.log("Database initialized and seeded successfully!");
  } catch (err) {
    console.error("Error initializing database:", err);
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

initDb();
