import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";

export async function GET() {
  try {
    const pool = await getPool();
    const [faqs, testimonials, gallery] = await Promise.all([
      pool
        .request()
        .query(`SELECT * FROM [dbo].[Faq] WHERE isActive=1 ORDER BY sortOrder`),
      pool.request()
        .query(`   SELECT * FROM [dbo].[Testimonial] ORDER BY createdAt DESC
`),
      pool
        .request()
        .query(
          `SELECT * FROM [dbo].[Gallery] WHERE isActive=1 ORDER BY sortOrder`,
        ),
    ]);
    return NextResponse.json({
      faqs: faqs.recordset,
      testimonials: testimonials.recordset,
      gallery: gallery.recordset,
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
