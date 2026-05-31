import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { PRODUCTS, CATEGORIES } from '@/data/mockData';
import {
  getCachedProducts,
  setCachedProducts,
  invalidateProductsCache,
  withDbTimeout,
} from '@/lib/cache';

export async function GET() {
  // ── 1. Return from in-memory cache if available ──────────────────────────
  const cached = getCachedProducts();
  if (cached) {
    return NextResponse.json(cached);
  }

  try {
    // ── 2. Fetch products from DB (with a 2.5 s timeout) ─────────────────
    const products = await withDbTimeout(
      prisma.product.findMany({ orderBy: { createdAt: 'desc' } })
    );

    // ── 3. Seed if the DB is empty ────────────────────────────────────────
    if (products.length === 0) {
      // Ensure categories exist first (bulk insert, skip duplicates)
      await prisma.category.createMany({
        data: CATEGORIES.filter((c) => c.id !== 'all'),
        skipDuplicates: true,
      });

      // Bulk-insert all products in a single query instead of a serial loop
      await prisma.product.createMany({
        data: PRODUCTS.map((prod) => ({
          id: prod.id,
          title: prod.title,
          price: prod.price,
          originalPrice: prod.originalPrice ?? prod.price + 100,
          category: prod.category,
          shortDescription: prod.shortDescription,
          seoDescription: prod.seoDescription ?? prod.shortDescription,
          tags: prod.tags,
          advantages: prod.advantages ?? [],
          considerations: prod.considerations ?? [],
          specifications: prod.specifications as any,
          amazonLink: prod.amazonLink,
          images: prod.images ?? [],
          featuredImageAlt: prod.featuredImageAlt,
          inStock: prod.inStock ?? true,
          rating: prod.rating ?? 4.8,
          reviewsCount: prod.reviewsCount ?? 1,
        })),
        skipDuplicates: true,
      });

      // Re-fetch after seeding
      const seeded = await prisma.product.findMany({ orderBy: { createdAt: 'desc' } });
      setCachedProducts(seeded);
      return NextResponse.json(seeded);
    }

    // ── 4. Populate cache and return ─────────────────────────────────────
    setCachedProducts(products);
    return NextResponse.json(products);
  } catch (error: any) {
    const isTimeout = error?.message?.startsWith('DB_TIMEOUT');
    console.error(isTimeout ? 'Products DB timeout – serving mock data' : 'Products DB error:', error);

    // ── 5. Graceful fallback: return static mock data ─────────────────────
    return NextResponse.json(PRODUCTS);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      title,
      price,
      originalPrice,
      category,
      shortDescription,
      seoDescription,
      tags,
      advantages,
      considerations,
      specifications,
      amazonLink,
      images,
      featuredImageAlt,
    } = body;

    if (!title || !category || !price) {
      return NextResponse.json({ error: 'Title, category, and price are required.' }, { status: 400 });
    }

    // Generate unique slug/id
    const generatedId =
      title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') ||
      Math.random().toString(36).substr(2, 9);

    // Ensure parent category exists
    await prisma.category.upsert({
      where: { id: category },
      update: {},
      create: {
        id: category,
        name: category.charAt(0).toUpperCase() + category.slice(1),
      },
    });

    const newProduct = await prisma.product.create({
      data: {
        id: generatedId,
        title,
        price: parseFloat(price) || 0,
        originalPrice: parseFloat(originalPrice) || parseFloat(price) + 100,
        category,
        shortDescription,
        seoDescription,
        tags: tags || [],
        advantages: advantages || [],
        considerations: considerations || [],
        specifications: specifications || {},
        amazonLink: amazonLink || 'https://amazon.com',
        images: images || [],
        featuredImageAlt: featuredImageAlt || `High quality shot of ${title}`,
        inStock: true,
        rating: 4.8,
        reviewsCount: 1,
      },
    });

    // Invalidate cache so next GET fetches fresh data
    invalidateProductsCache();

    return NextResponse.json(newProduct);
  } catch (error: any) {
    console.error('Save Product Database Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to save product.' }, { status: 500 });
  }
}
