import { NextResponse } from "next/server";
import { getPool, sql } from "@/lib/db";

/* ================= GET ================= */

export async function GET() {
  try {
    const pool = await getPool();

    const [
      windows,
      vehicles,
      layers,
      materials,
      tints,
      brands,
    ] = await Promise.all([
      pool.request().query(`SELECT * FROM WindowPrices WHERE IsActive = 1`),
      pool.request().query(`SELECT * FROM VehicleFactors WHERE IsActive = 1`),
      pool.request().query(`SELECT * FROM LayerFactors WHERE IsActive = 1`),
      pool.request().query(`SELECT * FROM MaterialFactors WHERE IsActive = 1`),
      pool.request().query(`SELECT * FROM TintFactors WHERE IsActive = 1`),
      pool.request().query(`SELECT * FROM BrandFactors WHERE IsActive = 1`),
    ]);

    return NextResponse.json({
      windows: windows.recordset,
      vehicles: vehicles.recordset,
      layers: layers.recordset,
      materials: materials.recordset,
      tints: tints.recordset,
      brands: brands.recordset,
    });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

/* ================= PUT ================= */

export async function PUT(req) {
  const payload = await req.json();
  const pool = await getPool();
  const transaction = new sql.Transaction(pool);

  try {
    await transaction.begin();

    async function handleTable(dataArray, tableName, fields) {
      if (!Array.isArray(dataArray)) return;

      for (const item of dataArray) {
        const request = new sql.Request(transaction);

        if (item.Id && !item.IsNew) {
          const oldReq = new sql.Request(transaction);
          oldReq.input("id", sql.Int, item.Id);

          const oldData = await oldReq.query(
            `SELECT * FROM ${tableName} WHERE Id = @id`
          );

          const oldRow = oldData.recordset[0];
          const setClause = fields.map((f) => `${f} = @${f}`).join(", ");

          fields.forEach((f) => request.input(f, item[f]));
          request.input("id", sql.Int, item.Id);

          await request.query(`
            UPDATE ${tableName}
            SET ${setClause}
            WHERE Id = @id
          `);

          // Audit Log
          for (const field of fields) {
            if (String(oldRow?.[field]) !== String(item[field])) {
              const logReq = new sql.Request(transaction);

              logReq.input("TableName", sql.NVarChar, tableName);
              logReq.input("RecordId", sql.Int, item.Id);
              logReq.input("FieldName", sql.NVarChar, field);
              logReq.input(
                "OldValue",
                sql.NVarChar,
                String(oldRow?.[field] ?? "")
              );
              logReq.input(
                "NewValue",
                sql.NVarChar,
                String(item[field])
              );

              await logReq.query(`
                INSERT INTO PriceAuditLogs
                (TableName, RecordId, FieldName, OldValue, NewValue)
                VALUES
                (@TableName, @RecordId, @FieldName, @OldValue, @NewValue)
              `);
            }
          }
        } else {
          const nameField = fields[0];

          const checkReq = new sql.Request(transaction);
          checkReq.input("nameVal", item[nameField]);

          const existing = await checkReq.query(`
            SELECT Id FROM ${tableName}
            WHERE ${nameField} = @nameVal AND IsActive = 0
          `);

          if (existing.recordset.length > 0) {
            const existingId = existing.recordset[0].Id;
            const reactivateReq = new sql.Request(transaction);

            const setClause = fields.map((f) => `${f} = @${f}`).join(", ");

            fields.forEach((f) => reactivateReq.input(f, item[f]));
            reactivateReq.input("id", sql.Int, existingId);

            await reactivateReq.query(`
              UPDATE ${tableName}
              SET ${setClause}, IsActive = 1
              WHERE Id = @id
            `);
          } else {
            const columns = fields.join(", ");
            const values = fields.map((f) => `@${f}`).join(", ");

            fields.forEach((f) => request.input(f, item[f]));

            await request.query(`
              INSERT INTO ${tableName}
              (${columns}, IsActive)
              VALUES
              (${values}, 1)
            `);
          }
        }
      }
    }

    // ✅ قبلی‌ها
    await handleTable(payload.windows, "WindowPrices", [
      "WindowName",
      "UnitPrice",
    ]);

    await handleTable(payload.vehicles, "VehicleFactors", [
      "VehicleTypeName",
      "Factor",
    ]);

    await handleTable(payload.tints, "TintFactors", [
      "TintPercent",
      "Factor",
    ]);

    // ✅ جدیدها
    await handleTable(payload.layers, "LayerFactors", [
      "LayerName",
      "Factor",
    ]);

    await handleTable(payload.materials, "MaterialFactors", [
      "MaterialName",
      "Factor",
    ]);

    await handleTable(payload.brands, "BrandFactors", [
      "BrandName",
      "Factor",
    ]);

    await transaction.commit();

    return NextResponse.json({ success: true });
  } catch (err) {
    await transaction.rollback();
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

/* ================= DELETE ================= */

export async function DELETE(req) {
  try {
    const { table, id } = await req.json();

    const map = {
      window: "WindowPrices",
      vehicle: "VehicleFactors",
      tint: "TintFactors",
      layer: "LayerFactors",
      material: "MaterialFactors",
      brand: "BrandFactors",
    };

    if (!map[table]) {
      return NextResponse.json({ error: "Invalid table" }, { status: 400 });
    }

    const pool = await getPool();

    await pool
      .request()
      .input("id", sql.Int, id)
      .query(`UPDATE ${map[table]} SET IsActive = 0 WHERE Id = @id`);

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
