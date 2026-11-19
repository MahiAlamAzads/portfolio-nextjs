import pg from "pg";

const { Pool } = pg;
const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ||
    "postgresql://mahi:1234@localhost:5432/portfolio_db",
});

async function main() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS blog_posts (
      id SERIAL PRIMARY KEY,
      slug VARCHAR(255) UNIQUE NOT NULL,
      title VARCHAR(255) NOT NULL,
      excerpt TEXT NOT NULL,
      content TEXT NOT NULL,
      category VARCHAR(100) DEFAULT 'Distributed Systems',
      read_time VARCHAR(50) DEFAULT '5 min read',
      tags JSONB NOT NULL DEFAULT '[]',
      is_published BOOLEAN DEFAULT TRUE,
      display_order INT DEFAULT 0,
      published_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const existing = await pool.query("SELECT COUNT(*) FROM blog_posts");
  if (Number(existing.rows[0].count) === 0) {
    const posts = [
      {
        slug: "scaling-task-queues-rabbitmq-redis",
        title: "Scaling Task Queues to 5,400+ RPS with RabbitMQ & Redis Pub/Sub",
        excerpt:
          "How decoupling compute-heavy jobs from the HTTP request lifecycle with RabbitMQ workers and Redis Pub/Sub slashes p95 latency below 10ms.",
        content: `High-concurrency web APIs quickly hit bottlenecks when synchronous HTTP handlers perform heavy I/O, PDF generation, or database-intensive aggregations inline.

## The Architecture Pattern
Instead of blocking the event loop or exhausting PostgreSQL connection pools, we separate **ingress acknowledgement** from **background execution**:
1. **API Ingress (Next.js / Express / NestJS)**: Validates the payload, issues a correlation ID, pushes the job onto a persistent RabbitMQ exchange, and immediately returns \`202 Accepted\`.
2. **Worker Pool**: Independent Node.js consumer processes pull jobs using fair-dispatch prefetch limits (\`channel.prefetch(10)\`), ensuring no single slow task starves other messages.
3. **Real-Time Status via Redis Pub/Sub**: Once a worker finishes, it publishes the result to a Redis channel so connected WebSocket or SSE clients receive instant updates.

## Key Benchmark Findings
Using **k6** with 500 virtual users over 30 seconds:
- **Throughput**: Sustained **5,415 RPS**
- **p95 Latency**: **8.1ms**
- **Error Rate**: **0.00%** across 162,450 requests

Decoupling state mutations from user-facing latency guarantees both high availability and predictable tail latency under traffic spikes.`,
        category: "Distributed Systems",
        read_time: "6 min read",
        tags: JSON.stringify(["RabbitMQ", "Redis Pub/Sub", "Node.js", "k6"]),
        display_order: 1,
      },
      {
        slug: "offline-first-pwa-indexeddb-postgresql",
        title: "Architecting Offline-First PWAs with IndexedDB & PostgreSQL Sync",
        excerpt:
          "Designing deterministic conflict resolution and background synchronization between client-side IndexedDB stores and server-side PostgreSQL.",
        content: `Modern productivity and field-operations apps cannot afford to fail when network connectivity drops. An offline-first architecture treats the local browser database as the primary source of truth for UI interactions.

## Local-First Storage Strategy
- **Immediate Optimistic Writes**: Every user mutation writes directly to **IndexedDB** via a clean Zustand persistence layer, giving 0ms perceived latency.
- **Mutation Outbox Queue**: Pending mutations are appended to an ordered local outbox queue with client-generated UUIDs and monotonic timestamps.
- **Idempotent Server Reconciliation**: When the browser regains connectivity, a background sync worker replays queued mutations against Next.js API routes backed by **PostgreSQL 17**.

## Security Without Compromising Offline UX
For **FocusLog**, we combined offline session continuity with **scrypt** password hashing and **SHA-256 HMAC** tokens verified at sync time, ensuring zero unauthorized writes once the client reconnects.`,
        category: "Frontend & Sync",
        read_time: "5 min read",
        tags: JSON.stringify(["IndexedDB", "PostgreSQL", "PWA", "Next.js"]),
        display_order: 2,
      },
      {
        slug: "garment-erp-store-management-postgresql",
        title: "Designing Transactional Garment ERP Store Systems with PostgreSQL",
        excerpt:
          "Preventing inventory race conditions, tracking batch requisitions, and maintaining 99.9% uptime in factory warehouse operations.",
        content: `In garment manufacturing, store and warehouse inventory errors directly halt sewing and finishing lines. Concurrent requisitions from multiple factory floors require strict ACID guarantees.

## Relational Integrity with Prisma & PostgreSQL
- **Row-Level Locking & Atomic Decrements**: Stock deductions execute inside \`prisma.$transaction\` blocks using atomic conditional updates so two simultaneous requisitions can never oversell a fabric roll or trim batch.
- **Immutable Audit Ledger**: Instead of overwriting stock balances blindly, every issue, return, and adjustment appends an immutable ledger entry linking to the user, shift, and requisition ID.
- **Sub-Second Reporting**: Composite B-tree indexes on \`(warehouse_id, item_sku, created_at DESC)\` keep SSR inventory dashboards rendering in milliseconds even as transaction logs grow into hundreds of thousands of rows.`,
        category: "Database & ERP",
        read_time: "4 min read",
        tags: JSON.stringify(["PostgreSQL 17", "Prisma ORM", "ERP Systems", "ACID"]),
        display_order: 3,
      },
    ];

    for (const p of posts) {
      await pool.query(
        `INSERT INTO blog_posts (slug, title, excerpt, content, category, read_time, tags, is_published, display_order)
         VALUES ($1, $2, $3, $4, $5, $6, $7, TRUE, $8)`,
        [p.slug, p.title, p.excerpt, p.content, p.category, p.read_time, p.tags, p.display_order]
      );
    }
    console.log("Seeded 3 engineering blog posts.");
  } else {
    console.log("blog_posts table already has data.");
  }

  await pool.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
