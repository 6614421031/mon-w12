import { NextResponse } from 'next/server';
import {prisma} from '../../../../../lib/prisma';




export async function GET(request: Request,
    { params }: { params: Promise<{ id: string }> }) {
      const id = (await params).id;
  const items = await prisma.community.findFirst({
    where : {id : Number(id)}
  });
  // return NextResponse.json(items);


    return new NextResponse(JSON.stringify(items), {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Content-Type': 'application/json',
    },
  });
 


}
export async function PUT(request: Request,
    { params }: { params: Promise<{ id: string }> }) {
  const body = await request.json();
  const id = (await params).id;
  const updated = await prisma.community.update({
    where: { id: Number(id) },
    data: body,
  });
  return NextResponse.json(updated);
}


export async function DELETE(request: Request,
    { params }: { params: Promise<{ id: string }>  }) {
        const id = (await params).id;
  await prisma.community.delete({
    where: { id: Number(id) },
  });
  return NextResponse.json({ message: "Deleted successfully" });
}
