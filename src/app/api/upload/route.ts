import { NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(request: Request) {
  try {
    const { imageUrl } = await request.json();

    if (!imageUrl) {
      return NextResponse.json({ error: 'imageUrl is required' }, { status: 400 });
    }

    // Upload the Pollinations URL directly to Cloudinary (server-side fetch + upload)
    const result = await cloudinary.uploader.upload(imageUrl, {
      folder: 'selectrostream/products',
      resource_type: 'image',
      // Give each image a unique public_id based on timestamp
      public_id: `ai_product_${Date.now()}`,
      overwrite: false,
    });

    return NextResponse.json({
      secure_url: result.secure_url,
      public_id: result.public_id,
    });
  } catch (error: any) {
    console.error('Cloudinary Upload Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to upload image to Cloudinary.' },
      { status: 500 }
    );
  }
}
