import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { CATEGORIES } from '@/data/mockData';
import {
  getCachedCategories,
  setCachedCategories,
  invalidateCategoriesCache,
  withDbTimeout,
} from '@/lib/cache';

export async function GET() {
  // ── 1. Return from in-memory cache if available ──────────────────────────
  const cached = getCachedCategories();
  if (cached) {
    return NextResponse.json(cached);
  }

  try {
    // ── 2. Fetch from DB (with 2.5 s timeout) ────────────────────────────
    const dbCats = await withDbTimeout(prisma.category.findMany());

    // ── 3. Seed if empty ──────────────────────────────────────────────────
    if (dbCats.length === 0) {
      await prisma.category.createMany({
        data: CATEGORIES.filter((c) => c.id !== 'all'),
        skipDuplicates: true,
      });
      const seeded = await prisma.category.findMany();
      const formatted = [{ id: 'all', name: 'All Products' }, ...seeded];
      setCachedCategories(formatted);
      return NextResponse.json(formatted);
    }

    // ── 4. Wrap with virtual "All Products" node, cache, and return ───────
    const formatted = [{ id: 'all', name: 'All Products' }, ...dbCats];
    setCachedCategories(formatted);
    return NextResponse.json(formatted);
  } catch (error: any) {
    const isTimeout = error?.message?.startsWith('DB_TIMEOUT');
    console.error(isTimeout ? 'Categories DB timeout – serving mock data' : 'Categories DB error:', error);

    // ── 5. Graceful fallback ──────────────────────────────────────────────
    return NextResponse.json(CATEGORIES);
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
      data: { id: generatedId, name },
    });

    // Invalidate so next GET is fresh
    invalidateCategoriesCache();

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

    // Check if category is linked to any products
    const linkedProducts = await prisma.product.count({ where: { category: id } });

    if (linkedProducts > 0) {
      return NextResponse.json(
        { error: `Cannot delete category because it is linked to ${linkedProducts} products.` },
        { status: 400 }
      );
    }

    const deleted = await prisma.category.delete({ where: { id } });

    // Invalidate cache
    invalidateCategoriesCache();

    return NextResponse.json({ message: 'Category successfully deleted.', category: deleted });
  } catch (error: any) {
    console.error('Delete Category Database Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to delete category.' }, { status: 500 });
  }
}
