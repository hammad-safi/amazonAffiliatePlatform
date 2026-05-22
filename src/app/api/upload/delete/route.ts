import { NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(request: Request) {
  try {
    const { public_id } = await request.json();

    if (!public_id) {
      return NextResponse.json({ error: 'public_id is required' }, { status: 400 });
    }

    const result = await cloudinary.uploader.destroy(public_id, {
      resource_type: 'image',
    });

    return NextResponse.json({ result });
  } catch (error: any) {
    console.error('Cloudinary Delete Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to delete image from Cloudinary.' },
      { status: 500 }
    );
  }
}
