import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { invalidateProductsCache } from '@/lib/cache';

export async function DELETE(
  request: Request,
  { params }: { params: Promise<any> }
) {
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json({ error: 'Product ID parameter is required.' }, { status: 400 });
    }

    const deleted = await prisma.product.delete({ where: { id } });

    // Invalidate server cache so next GET returns up-to-date list
    invalidateProductsCache();

    return NextResponse.json({ message: 'Product successfully deleted.', product: deleted });
  } catch (error: any) {
    console.error('Delete Product Database Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to delete product.' }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<any> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    if (!id) {
      return NextResponse.json({ error: 'Product ID parameter is required.' }, { status: 400 });
    }

    const updated = await prisma.product.update({ where: { id }, data: body });

    // Invalidate server cache so next GET returns up-to-date list
    invalidateProductsCache();

    return NextResponse.json(updated);
  } catch (error: any) {
    console.error('Update Product Database Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to update product.' }, { status: 500 });
  }
}
