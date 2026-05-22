import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { CATEGORIES } from '@/data/mockData';

export async function GET() {
  try {
    const dbCategoriesCount = await prisma.category.count();
    if (dbCategoriesCount === 0) {
      await prisma.category.createMany({
        data: CATEGORIES.filter(c => c.id !== 'all'),
        skipDuplicates: true
      });
    }

    const dbCats = await prisma.category.findMany();
    // Wrap virtual "All Products" chip node at the front for storefront layout
    const formattedCats = [
      { id: 'all', name: 'All Products' },
      ...dbCats
    ];

    return NextResponse.json(formattedCats);
  } catch (error: any) {
    console.error('Fetch Categories Database Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to fetch categories.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name } = body;

    if (!name) {
      return NextResponse.json({ error: 'Category name is required.' }, { status: 400 });
    }

    const generatedId = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const newCategory = await prisma.category.create({
      data: {
        id: generatedId,
        name
      }
    });

    return NextResponse.json(newCategory);
  } catch (error: any) {
    console.error('Save Category Database Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to save category.' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Category ID query parameter is required.' }, { status: 400 });
    }

    // Check if category binds to any active products
    const linkedProducts = await prisma.product.count({
      where: { category: id }
    });

    if (linkedProducts > 0) {
      return NextResponse.json(
        { error: `Cannot delete category because it is linked to ${linkedProducts} products.` },
        { status: 400 }
      );
    }

    const deleted = await prisma.category.delete({
      where: { id }
    });

    return NextResponse.json({ message: 'Category successfully deleted.', category: deleted });
  } catch (error: any) {
    console.error('Delete Category Database Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to delete category.' }, { status: 500 });
  }
}
