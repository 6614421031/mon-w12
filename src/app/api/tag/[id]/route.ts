import { NextResponse } from "next/server";
import { prisma } from "../../../../../lib/prisma";

type Ctx = { params: Promise<{ id: string }> };

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Content-Type": "application/json",
} as const;

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders });
}

export async function GET(_req: Request, { params }: Ctx) {
  const { id } = await params;
  const numId = Number(id);

  if (Number.isNaN(numId)) {
    return new NextResponse(
      JSON.stringify({ message: "Invalid id" }),
      { status: 400, headers: corsHeaders }
    );
  }

  const item = await prisma.tag.findUnique({
    where: { id: numId },
  });

  if (!item) {
    return new NextResponse(
      JSON.stringify({ message: "Not found" }),
      { status: 404, headers: corsHeaders }
    );
  }

  return new NextResponse(JSON.stringify(item), {
    status: 200,
    headers: corsHeaders,
  });
}

export async function PUT(req: Request, { params }: Ctx) {
  const { id } = await params;
  const numId = Number(id);

  if (Number.isNaN(numId)) {
    return new NextResponse(
      JSON.stringify({ message: "Invalid id" }),
      { status: 400, headers: corsHeaders }
    );
  }

  const body = (await req.json()) as { tag_name?: string };

  const updated = await prisma.tag.update({
    where: { id: numId },
    data: body, // ถ้าท่านอยาก strict ค่อยจำกัดเฉพาะ tag_name
  });

  return new NextResponse(JSON.stringify(updated), {
    status: 200,
    headers: corsHeaders,
  });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const { id } = await params;
  const numId = Number(id);

  if (Number.isNaN(numId)) {
    return new NextResponse(
      JSON.stringify({ message: "Invalid id" }),
      { status: 400, headers: corsHeaders }
    );
  }

  await prisma.tag.delete({
    where: { id: numId },
  });

  return new NextResponse(JSON.stringify({ message: "Deleted successfully" }), {
    status: 200,
    headers: corsHeaders,
  });
}
