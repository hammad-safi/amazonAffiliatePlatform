import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { PRODUCTS, CATEGORIES } from '@/data/mockData';

export async function GET() {
  try {
    // Check if categories need seeding
    const dbCategoriesCount = await prisma.category.count();
    if (dbCategoriesCount === 0) {
      await prisma.category.createMany({
        data: CATEGORIES.filter(c => c.id !== 'all'),
        skipDuplicates: true
      });
    }

    // Check if products need seeding
    const dbProductsCount = await prisma.product.count();
    if (dbProductsCount === 0) {
      // Seed PRODUCTS
      for (const prod of PRODUCTS) {
        // Map types correctly
        await prisma.product.create({
          data: {
            id: prod.id,
            title: prod.title,
            price: prod.price,
            originalPrice: prod.originalPrice || prod.price + 100,
            category: prod.category,
            shortDescription: prod.shortDescription,
            seoDescription: prod.seoDescription || prod.shortDescription,
            tags: prod.tags,
            advantages: prod.advantages || [],
            considerations: prod.considerations || [],
            specifications: prod.specifications as any,
            amazonLink: prod.amazonLink,
            images: prod.images || [],
            featuredImageAlt: prod.featuredImageAlt,
            inStock: prod.inStock ?? true,
            rating: prod.rating ?? 4.8,
            reviewsCount: prod.reviewsCount ?? 1
          }
        });
      }
    }

    const products = await prisma.product.findMany({
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json(products);
  } catch (error: any) {
    console.error('Fetch Products Database Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to fetch products.' }, { status: 500 });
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
      featuredImageAlt
    } = body;

    if (!title || !category || !price) {
      return NextResponse.json({ error: 'Title, category, and price are required.' }, { status: 400 });
    }

    // Generate unique slug/id
    const generatedId = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || Math.random().toString(36).substr(2, 9);

    // Make sure category relation node exists
    const categoryExists = await prisma.category.findUnique({
      where: { id: category }
    });

    if (!categoryExists) {
      // Create parent category entry on the fly
      await prisma.category.create({
        data: {
          id: category,
          name: category.charAt(0).toUpperCase() + category.slice(1)
        }
      });
    }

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
        reviewsCount: 1
      }
    });

    return NextResponse.json(newProduct);
  } catch (error: any) {
    console.error('Save Product Database Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to save product.' }, { status: 500 });
  }
}
