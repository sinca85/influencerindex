import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { mockCreators } from "@/data/mockCreators";

export async function GET() {
  const db = await getDb();
  const creators = db
    ? await db.collection("creators").find({}).toArray()
    : mockCreators;

  const totalFollowers = creators.reduce((acc, c) => acc + (Number(c.followers) || 0), 0);
  const cities = new Set(creators.map((c) => c.city).filter(Boolean)).size;
  const categories = new Set(creators.map((c) => c.category).filter(Boolean)).size;

  return NextResponse.json({
    creators: creators.length,
    totalFollowers,
    cities,
    categories,
  });
}
