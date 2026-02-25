import { NextResponse } from 'next/server';
import {prisma} from '../../../../lib/prisma';


export async function GET() {
  const items = await prisma.tag.findMany();
  return NextResponse.json(items);
}


export async function POST(request: Request) {
  const body = await request.json();
  const newItem = await prisma.tag.create({
    data: {
      tag_name: body.tag_name,
      
    },
  });
  return NextResponse.json(newItem, { status: 201 });
}
