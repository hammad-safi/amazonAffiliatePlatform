"use client";

import React, { use, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { notFound } from 'next/navigation';
import { useApp } from '@/context/AppContext';

export default function AdminEditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { products, categories, updateProduct, loading } = useApp();

  const product = useMemo(() => products.find(p => p.id === id), [products, id]);

  const [initialized, setInitialized] = useState(false);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [originalPrice, setOriginalPrice] = useState('');
  const [category, setCategory] = useState('');
  const [amazonLink, setAmazonLink] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [tagsText, setTagsText] = useState('');
  const [advantagesText, setAdvantagesText] = useState('');
  const [considerationsText, setConsiderationsText] = useState('');
  const [specsText, setSpecsText] = useState('');
  const [imagesText, setImagesText] = useState('');
  const [featuredImageAlt, setFeaturedImageAlt] = useState('');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success'>('idle');
  const [jsonError, setJsonError] = useState('');

  useEffect(() => {
    if (!product || initialized) return;

    setTitle(product.title);
    setPrice(String(product.price));
    setOriginalPrice(String(product.originalPrice ?? product.price));
    setCategory(product.category);
    setAmazonLink(product.amazonLink);
    setShortDescription(product.shortDescription);
    setSeoDescription(product.seoDescription);
    setTagsText(product.tags.join(', '));
    setAdvantagesText(product.advantages.join(', '));
    setConsiderationsText(product.considerations.join(', '));
    setSpecsText(JSON.stringify(product.specifications || {}, null, 2));
    setImagesText(product.images.join('\n'));
    setFeaturedImageAlt(product.featuredImageAlt || product.title);
    setInitialized(true);
  }, [product, initialized]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-on-surface dark:bg-neutral-950 dark:text-white">
        <div className="text-center space-y-3">
          <span className="material-symbols-outlined animate-spin text-[48px] text-primary">sync</span>
          <p className="text-base text-on-surface-variant">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    notFound();
  }

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaveStatus('saving');
    setJsonError('');

    const images = imagesText
      .split(/\r?\n/)
      .map(src => src.trim())
      .filter(Boolean);

    const tags = tagsText
      .split(',')
      .map(tag => tag.trim())
      .filter(Boolean);

    const advantages = advantagesText
      .split(',')
      .map(item => item.trim())
      .filter(Boolean);

    const considerations = considerationsText
      .split(',')
      .map(item => item.trim())
      .filter(Boolean);

    let specifications: Record<string, string> = {};
    if (specsText.trim()) {
      try {
        const parsed = JSON.parse(specsText);
        if (typeof parsed === 'object' && parsed !== null) {
          specifications = Object.fromEntries(
            Object.entries(parsed).map(([key, value]) => [String(key), String(value)])
          );
        } else {
          throw new Error('Specifications must be a JSON object.');
        }
      } catch (error: any) {
        setJsonError(error.message || 'Invalid JSON format for specifications.');
        setSaveStatus('idle');
        return;
      }
    }

    try {
      await updateProduct(product.id, {
        title,
        price: parseFloat(price) || 0,
        originalPrice: parseFloat(originalPrice) || parseFloat(price) || 0,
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
        inStock: product.inStock,
        rating: product.rating,
        reviewsCount: product.reviewsCount
      });
      setSaveStatus('success');
      setTimeout(() => router.push('/admin'), 700);
    } catch {
      setSaveStatus('idle');
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white">
      <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Edit Product</h1>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
              Update product information and save changes back to the catalog.
            </p>
          </div>
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 rounded-full border border-outline-variant/70 bg-white px-4 py-2 text-sm font-semibold text-neutral-900 shadow-sm transition hover:bg-neutral-100 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            Back to Admin
          </Link>
        </div>

        <form id="edit-product-form" onSubmit={handleSave} className="space-y-8">
          <section className="rounded-3xl border border-outline-variant/30 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-950">
            <h2 className="text-xl font-semibold">Product Basics</h2>
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <label className="space-y-2 text-sm font-medium">
                Title
                <input
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-4 py-3 text-sm outline-none transition focus:border-primary"
                  required
                />
              </label>
              <label className="space-y-2 text-sm font-medium">
                Category
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-4 py-3 text-sm outline-none transition focus:border-primary"
                  required
                >
                  {categories.filter(c => c.id !== 'all').map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </label>
              <label className="space-y-2 text-sm font-medium">
                Price
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={price}
                  onChange={e => setPrice(e.target.value)}
                  className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-4 py-3 text-sm outline-none transition focus:border-primary"
                  required
                />
              </label>
              <label className="space-y-2 text-sm font-medium">
                Original Price
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={originalPrice}
                  onChange={e => setOriginalPrice(e.target.value)}
                  className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-4 py-3 text-sm outline-none transition focus:border-primary"
                />
              </label>
              <label className="space-y-2 text-sm font-medium lg:col-span-2">
                Amazon Link
                <input
                  value={amazonLink}
                  onChange={e => setAmazonLink(e.target.value)}
                  className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-4 py-3 text-sm outline-none transition focus:border-primary"
                />
              </label>
              <label className="space-y-2 text-sm font-medium lg:col-span-2">
                Featured Image Alt Text
                <input
                  value={featuredImageAlt}
                  onChange={e => setFeaturedImageAlt(e.target.value)}
                  className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-4 py-3 text-sm outline-none transition focus:border-primary"
                />
              </label>
            </div>
          </section>

          <section className="rounded-3xl border border-outline-variant/30 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-950">
            <h2 className="text-xl font-semibold">Descriptions</h2>
            <div className="mt-6 grid gap-6">
              <label className="space-y-2 text-sm font-medium">
                Short Description
                <textarea
                  rows={3}
                  value={shortDescription}
                  onChange={e => setShortDescription(e.target.value)}
                  className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-4 py-3 text-sm outline-none transition focus:border-primary"
                  required
                />
              </label>
              <label className="space-y-2 text-sm font-medium">
                SEO Description
                <textarea
                  rows={3}
                  value={seoDescription}
                  onChange={e => setSeoDescription(e.target.value)}
                  className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-4 py-3 text-sm outline-none transition focus:border-primary"
                />
              </label>
            </div>
          </section>

          <section className="rounded-3xl border border-outline-variant/30 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-950">
            <h2 className="text-xl font-semibold">Product Data</h2>
            <div className="mt-6 grid gap-6">
              <label className="space-y-2 text-sm font-medium">
                Tags (comma separated)
                <input
                  value={tagsText}
                  onChange={e => setTagsText(e.target.value)}
                  className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-4 py-3 text-sm outline-none transition focus:border-primary"
                />
              </label>
              <label className="space-y-2 text-sm font-medium">
                Advantages (comma separated)
                <input
                  value={advantagesText}
                  onChange={e => setAdvantagesText(e.target.value)}
                  className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-4 py-3 text-sm outline-none transition focus:border-primary"
                />
              </label>
              <label className="space-y-2 text-sm font-medium">
                Considerations (comma separated)
                <input
                  value={considerationsText}
                  onChange={e => setConsiderationsText(e.target.value)}
                  className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-4 py-3 text-sm outline-none transition focus:border-primary"
                />
              </label>
              <label className="space-y-2 text-sm font-medium">
                Images (one URL per line)
                <textarea
                  rows={4}
                  value={imagesText}
                  onChange={e => setImagesText(e.target.value)}
                  className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-4 py-3 text-sm outline-none transition focus:border-primary"
                />
              </label>
              <label className="space-y-2 text-sm font-medium lg:col-span-2">
                Specifications (JSON object)
                <textarea
                  rows={6}
                  value={specsText}
                  onChange={e => setSpecsText(e.target.value)}
                  className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-4 py-3 text-sm outline-none transition focus:border-primary font-mono"
                />
              </label>
              {jsonError && (
                <p className="col-span-full text-sm text-red-500">{jsonError}</p>
              )}
            </div>
          </section>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-neutral-600 dark:text-neutral-400">
              Update the product and save the latest catalog details.
            </div>
            <button
              type="submit"
              disabled={saveStatus === 'saving' || saveStatus === 'success'}
              className="inline-flex items-center justify-center rounded-2xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:bg-primary/60"
            >
              {saveStatus === 'saving' ? 'Saving...' : saveStatus === 'success' ? 'Saved' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
