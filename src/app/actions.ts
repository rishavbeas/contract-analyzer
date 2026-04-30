"use server";

import { query } from "@/lib/db";

export async function submitLead(formData: FormData) {
  const name = formData.get("name") as string;
  const company = formData.get("company") as string;
  const email = formData.get("email") as string;
  const website_name = "contract-analyzer.com";

  if (!name || !company || !email) {
    return { error: "All fields are required." };
  }

  try {
    // Create table if it doesn't exist
    await query(`
      CREATE TABLE IF NOT EXISTS leads (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        company TEXT,
        email TEXT NOT NULL,
        website_name TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Ensure columns exist (in case table was created previously without them)
    await query(`ALTER TABLE leads ADD COLUMN IF NOT EXISTS company TEXT;`);
    await query(`ALTER TABLE leads ADD COLUMN IF NOT EXISTS website_name TEXT;`);
    await query(`ALTER TABLE leads ADD COLUMN IF NOT EXISTS website_url TEXT;`);

    // Ensure website_url is nullable or has a default to prevent constraint errors
    try {
      await query(`ALTER TABLE leads ALTER COLUMN website_url DROP NOT NULL;`);
    } catch (e) {
      // Ignore if column doesn't exist yet or other schema issues
    }

    // Insert lead
    await query(
      "INSERT INTO leads (name, company, email, website_name, website_url) VALUES ($1, $2, $3, $4, $5)",
      [name, company, email, website_name, website_name]
    );

    return { success: true };
  } catch (error) {
    console.error("Database Error:", error);
    return { error: "Failed to submit request. Please try again later." };
  }
}
