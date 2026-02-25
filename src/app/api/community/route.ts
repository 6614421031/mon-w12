import { NextResponse } from 'next/server';
import {prisma} from '../../../../lib/prisma';


export async function GET() {
  const items = await prisma.community.findMany();
  // return NextResponse.json(items);
    return new NextResponse(JSON.stringify(items), {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Content-Type': 'application/json',
    },
  });
}


export async function POST(request: Request) {
  const body = await request.json();
  const newItem = await prisma.community.create({
    data: {
      name: body.name,
      location: body.location,
      district: body.district,
      province: body.province,
    },
  });
  return NextResponse.json(newItem, { status: 201 });
}
