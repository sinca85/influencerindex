import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { mockCreators } from "@/data/mockCreators";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const country = searchParams.get("country");
  const category = searchParams.get("category");
  const city = searchParams.get("city");

  const db = await getDb();
  let creators = mockCreators;

  if (db) {
    const query = {};
    if (country) query.country = country;
    if (category) query.category = category;
    if (city) query.city = city;
    creators = await db.collection("creators").find(query).sort({ followers: -1 }).limit(200).toArray();
  } else {
    creators = creators.filter((creator) => {
      if (country && creator.country !== country) return false;
      if (category && creator.category !== category) return false;
      if (city && creator.city !== city) return false;
      return true;
    });
  }

  return NextResponse.json({ creators });
}

export async function POST(request) {
  const payload = await request.json();
  const db = await getDb();

  const creator = {
    ...payload,
    createdAt: new Date(),
    updatedAt: new Date(),
    contactLocked: true,
  };

  if (!db) {
    return NextResponse.json({ creator, warning: "Mongo no configurado. No se persistió." }, { status: 201 });
  }

  const result = await db.collection("creators").insertOne(creator);
  return NextResponse.json({ creator: { ...creator, _id: result.insertedId } }, { status: 201 });
}
