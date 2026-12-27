// Admin: product ki photo upload  (POST /api/admin/upload)
import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { db } from "../../../../lib/db";
import { adminUser } from "../../../../lib/admin";

export const dynamic = "force-dynamic";

const TYPES = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

export async function POST(request) {
  try {
    if (!(await adminUser())) return NextResponse.json({ message: "Not allowed" }, { status: 403 });

    const form = await request.formData();
    const file = form.get("file");
    if (!file || typeof file === "string") return NextResponse.json({ message: "Please choose a photo." }, { status: 400 });
    const ext = TYPES[file.type];
    if (!ext) return NextResponse.json({ message: "Only JPG, PNG or WEBP photos are allowed." }, { status: 400 });
    if (file.size > 4 * 1024 * 1024) return NextResponse.json({ message: "Photo is too big (max 4 MB)." }, { status: 400 });

    const path = `${randomUUID()}.${ext}`;
    const bytes = Buffer.from(await file.arrayBuffer());
    const { error } = await db().storage.from("product-images").upload(path, bytes, { contentType: file.type, upsert: false });
    if (error) throw error;

    const { data } = db().storage.from("product-images").getPublicUrl(path);
    return NextResponse.json({ url: data.publicUrl });
  } catch (error) {
    console.error("admin upload:", error.message);
    return NextResponse.json({ message: "Photo upload failed. Please try again." }, { status: 500 });
  }
}
