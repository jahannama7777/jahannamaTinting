import { NextResponse } from "next/server";
import { getPool, sql } from "@/lib/db";

const SETTINGS_TABLE = "SiteSettings";
const SETTINGS_ID = 1;

/* ================= GET ================= */

export async function GET() {
  try {
    const pool = await getPool();

    const result = await pool
      .request()
      .input("id", sql.Int, SETTINGS_ID)
      .query(`SELECT * FROM ${SETTINGS_TABLE} WHERE Id = @id`);

    if (result.recordset.length === 0) {
      return NextResponse.json({
        heroTitle: "وضوح و تاریکی در اوج اصالت",
        heroSubtitle: "مدیریت هوشمند قیمت بر اساس آخرین نرخ‌های دیتابیس",
        heroImage: "/pic/hero-car-new.png",
        footerTitle: "Tint a Car",
        footerDescription:
          "ارائه دهنده خدمات تخصصی شیشه‌دودی خودرو با بهترین متریال.",
        phone: "021-12345678",
        address: "تهران، خیابان مثال",
        email: "info@tintacar.ir",
        instagram: "https://instagram.com/yourpage",
        telegram: "https://t.me/yourchannel",
      });
    }

    return NextResponse.json(result.recordset[0]);
  } catch (err) {
    console.error("Error fetching settings:", err);

    return NextResponse.json(
      {
        heroTitle: "وضوح و تاریکی در اوج اصالت",
        heroSubtitle: "مدیریت هوشمند قیمت بر اساس آخرین نرخ‌های دیتابیس",
        heroImage: "/pic/hero-car-new.png",
        footerTitle: "Tint a Car",
        footerDescription:
          "ارائه دهنده خدمات تخصصی شیشه‌دودی خودرو با بهترین متریال.",
        phone: "021-12345678",
        address: "تهران، خیابان مثال",
        email: "info@tintacar.ir",
        instagram: "https://instagram.com/yourpage",
        telegram: "https://t.me/yourchannel",
      },
      { status: 500 }
    );
  }
}

/* ================= PUT ================= */

export async function PUT(req) {
  try {
    const body = await req.json();
    const pool = await getPool();

    const checkResult = await pool
      .request()
      .input("id", sql.Int, SETTINGS_ID)
      .query(`SELECT COUNT(*) as count FROM ${SETTINGS_TABLE} WHERE Id = @id`);

    const reqSql = pool.request();

    reqSql.input("id", sql.Int, SETTINGS_ID);
    reqSql.input("heroTitle", sql.NVarChar, body.heroTitle || "");
    reqSql.input("heroSubtitle", sql.NVarChar, body.heroSubtitle || "");
    reqSql.input("heroImage", sql.NVarChar, body.heroImage || "");
    reqSql.input("footerTitle", sql.NVarChar, body.footerTitle || "");
    reqSql.input("footerDescription", sql.NVarChar, body.footerDescription || "");
    reqSql.input("phone", sql.NVarChar, body.phone || "");
    reqSql.input("address", sql.NVarChar, body.address || "");
    reqSql.input("email", sql.NVarChar, body.email || "");
    reqSql.input("instagram", sql.NVarChar, body.instagram || "");
    reqSql.input("telegram", sql.NVarChar, body.telegram || "");

    let query;

    if (checkResult.recordset[0].count > 0) {
      query = `
        UPDATE ${SETTINGS_TABLE} SET
        heroTitle = @heroTitle,
        heroSubtitle = @heroSubtitle,
        heroImage = @heroImage,
        footerTitle = @footerTitle,
        footerDescription = @footerDescription,
        phone = @phone,
        address = @address,
        email = @email,
        instagram = @instagram,
        telegram = @telegram
        WHERE Id = @id
      `;
    } else {
      query = `
        INSERT INTO ${SETTINGS_TABLE}
        (Id, heroTitle, heroSubtitle, heroImage, footerTitle, footerDescription, phone, address, email, instagram, telegram)
        VALUES
        (@id, @heroTitle, @heroSubtitle, @heroImage, @footerTitle, @footerDescription, @phone, @address, @email, @instagram, @telegram)
      `;
    }

    const result = await reqSql.query(query);

    return NextResponse.json({
      message: "تنظیمات با موفقیت ذخیره شد",
      affected: result.rowsAffected,
    });
  } catch (err) {
    console.error("Error saving settings:", err);

    return NextResponse.json(
      { error: "خطا در ذخیره تنظیمات: " + err.message },
      { status: 500 }
    );
  }
}
