import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { documentation } from "../src/data/documentation.js";

const root = process.cwd();

test("documentation library contains the intended public collection", () => {
  assert.equal(documentation.length, 10);
  assert.ok(documentation.some((item) => item.id === "craxxus"));
  assert.ok(!documentation.some((item) => ["story", "travel-plan", "deptsphere", "social-rough-sheet"].includes(item.id)));
});

test("document ids are unique and page counts are positive", () => {
  const ids = documentation.map((item) => item.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const doc of documentation) assert.ok(Number.isInteger(doc.pages) && doc.pages > 0);
});

test("every registered document has every page asset", () => {
  for (const doc of documentation) {
    const dir = path.join(root, "public", "document-pages", doc.id);
    for (let page = 1; page <= doc.pages; page += 1) {
      assert.ok(fs.existsSync(path.join(dir, `page-${String(page).padStart(3, "0")}.webp`)), `${doc.id} page ${page} missing`);
    }
  }
});

test("the review migration enforces one review per app and user with RLS", () => {
  const sql = fs.readFileSync(path.join(root, "supabase/migrations/20261201000000_shared_app_reviews.sql"), "utf8");
  assert.match(sql, /unique \(app_id, user_id\)/i);
  assert.match(sql, /enable row level security/i);
  assert.match(sql, /auth\.uid\(\) = user_id/i);
  assert.match(sql, /create table if not exists public\.review_reports/i);
});
