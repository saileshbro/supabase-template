import "dotenv/config";
import { createDb } from "./index.ts";
import { todos, users, accounts } from "./schema.ts";
import { eq } from "drizzle-orm";
import crypto from "node:crypto";

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) throw new Error("DATABASE_URL is required");

const db = createDb(DATABASE_URL);

const TEST_USER_EMAIL = "test@example.com";
const TEST_USER_PASSWORD = "password123";
const TEST_USER_ID = "seed-user-001";

async function hashPassword(password: string): Promise<string> {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

async function seed() {
  console.log("Seeding database...");

  // Upsert test user
  await db
    .insert(users)
    .values({
      id: TEST_USER_ID,
      name: "Test User",
      email: TEST_USER_EMAIL,
      emailVerified: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    })
    .onConflictDoNothing();

  // Upsert credentials account for test user
  const passwordHash = await hashPassword(TEST_USER_PASSWORD);
  await db
    .insert(accounts)
    .values({
      id: `${TEST_USER_ID}-account`,
      accountId: TEST_USER_ID,
      providerId: "credential",
      userId: TEST_USER_ID,
      password: passwordHash,
      createdAt: new Date(),
      updatedAt: new Date(),
    })
    .onConflictDoNothing();

  // Delete existing todos for test user and insert fresh ones
  await db.delete(todos).where(eq(todos.userId, TEST_USER_ID));

  await db.insert(todos).values([
    { userId: TEST_USER_ID, text: "Set up the project", completed: true },
    { userId: TEST_USER_ID, text: "Read the docs", completed: false },
    { userId: TEST_USER_ID, text: "Ship something", completed: false },
  ]);

  console.log(`Seeded test user: ${TEST_USER_EMAIL} / ${TEST_USER_PASSWORD}`);
  console.log("Seeded 3 sample todos.");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
