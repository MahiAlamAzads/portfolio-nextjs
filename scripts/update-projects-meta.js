import pg from "pg";

const { Pool } = pg;
const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ||
    "postgresql://mahi:1234@localhost:5432/portfolio_db",
});

async function main() {
  await pool.query(
    "UPDATE projects SET metric_badge = $1, github_url = $2 WHERE num = '01'",
    ["⚡ Offline-First Sync", "https://github.com/MahiAlamAzads"]
  );
  await pool.query(
    "UPDATE projects SET metric_badge = $1, github_url = $2 WHERE num = '02'",
    ["🐇 RabbitMQ • 5,400+ RPS", "https://github.com/MahiAlamAzads"]
  );
  await pool.query(
    "UPDATE projects SET metric_badge = $1, github_url = $2 WHERE num = '03'",
    ["🛡️ Granular RBAC & Calendar", "https://github.com/MahiAlamAzads"]
  );
  await pool.query(
    "UPDATE projects SET metric_badge = $1, github_url = $2 WHERE num = '04'",
    ["🔐 Client-Side Encrypted", "https://github.com/MahiAlamAzads"]
  );
  console.log("Projects table metadata updated successfully.");
  await pool.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
