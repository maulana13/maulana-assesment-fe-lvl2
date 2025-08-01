import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req) {
  try {
    const authHeader = req.headers.get("authorization");
    
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized - token missing" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];

    const [rows] = await db.query(`
      SELECT p.product_id, p.product_name, p.product_brand, p.created_date, o.owner_name
      FROM products p
      LEFT JOIN products_owners po ON p.product_id = po.products_id
      LEFT JOIN owners o ON po.owners_id = o.id
    `);

    return NextResponse.json(rows);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Gagal mengambil data" }, { status: 500 });
  }
}

