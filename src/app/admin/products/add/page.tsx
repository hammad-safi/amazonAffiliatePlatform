"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';

interface SpecRow {
  property: string;
  value: string;
}

export default function AIAddProductPage() {
  const router = useRouter();
  const { addProduct, categories } = useApp();

  // Basic Input State
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('audio');
  const [amazonUrl, setAmazonUrl] = useState('');
  const [brand, setBrand] = useState('Aether');
  // Multi-image gallery state
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [selectedGalleryIdx, setSelectedGalleryIdx] = useState(0);

  // AI & Manual Editable States
  const [shortDescription, setShortDescription] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [advantages, setAdvantages] = useState<string[]>([]);
  const [considerations, setConsiderations] = useState<string[]>([]);
  const [features, setFeatures] = useState<string[]>([]);
  const [specs, setSpecs] = useState<SpecRow[]>([
    { property: 'Connectivity', value: 'Bluetooth 5.3' },
    { property: 'Battery Life', value: 'Up to 30 Hours' }
  ]);

  // Loading States
  const [aiGenerating, setAiGenerating] = useState(false);
  const [generateImages, setGenerateImages] = useState(true);
  const [aiProgress, setAiProgress] = useState(0);
  const [imageLoading, setImageLoading] = useState(false);
  const [imageUploading, setImageUploading] = useState(false);
  const [publishStatus, setPublishStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  // Cloudinary state — tracks public_ids of all AI gallery images for cleanup on re-generate
  const [galleryPublicIds, setGalleryPublicIds] = useState<string[]>([]);

  // Manual Helpers State
  const [newTag, setNewTag] = useState('');
  const [newAdvantage, setNewAdvantage] = useState('');
  const [newConsideration, setNewConsideration] = useState('');
  const [newFeature, setNewFeature] = useState('');
  const [newSpecProp, setNewSpecProp] = useState('');
  const [newSpecVal, setNewSpecVal] = useState('');

  // Build 5 product-type-aware Pollinations image URLs for a gallery
  const buildImagePrompts = (productTitle: string): string[] => {
    const t = productTitle.toLowerCase();
    const base = `https://image.pollinations.ai/prompt/`;
    const params = `?width=800&height=800&nologo=1`;
    const seed = productTitle.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
    let prompts: string[];

    const style = "hyper-realistic commercial photography 8k resolution studio lighting crisp detail white background";

    if (t.includes('laptop') || t.includes('macbook') || t.includes('notebook') || t.includes('zenbook') || t.includes('thinkpad') || t.includes('ideapad') || t.includes('xps') || t.includes('pavilion')) {
      prompts = [
        `${productTitle} open showing display and keyboard, ${style}`,
        `${productTitle} closed side profile view ultra slim design, ${style}`,
        `${productTitle} keyboard and touchpad close up top-down macro shot, ${style}`,
        `${productTitle} display screen close up bezel detail, ${style}`,
        `${productTitle} on clean white desk lifestyle product shot, ${style}`,
      ];
    } else if (t.includes('ryzen') || t.includes('core i') || t.includes('xeon') || t.includes('threadripper') || (t.includes('cpu') && !t.includes('laptop')) || (t.includes('processor') && !t.includes('laptop'))) {
      prompts = [
        `retail packaging box of ${productTitle} processor front facing, ${style}`,
        `${productTitle} CPU processor chip close up gold contact pins macro photography, ${style}`,
        `modern desktop PC motherboard AM5 LGA socket with ${productTitle} installed, ${style}`,
        `${productTitle} processor chip top view ihs metal cover, ${style}`,
        `high performance gaming desktop PC tower showing internals, ${style}`,
      ];
    } else if (t.includes('gpu') || t.includes('geforce') || t.includes('rtx') || t.includes('radeon') || t.includes('rx ') || t.includes('graphics card')) {
      prompts = [
        `${productTitle} graphics card front view with fans and heatsink, ${style}`,
        `${productTitle} GPU cooler fans close up macro detail, ${style}`,
        `${productTitle} graphics card backplate detail, ${style}`,
        `${productTitle} display output ports HDMI DisplayPort back panel, ${style}`,
        `high-end gaming PC build with ${productTitle} GPU installed, ${style}`,
      ];
    } else if (t.includes('phone') || t.includes('iphone') || t.includes('galaxy') || t.includes('pixel') || t.includes('oneplus') || t.includes('xiaomi')) {
      prompts = [
        `${productTitle} smartphone front screen showing home screen, ${style}`,
        `${productTitle} smartphone back camera module close up, ${style}`,
        `${productTitle} smartphone side profile slim design, ${style}`,
        `${productTitle} smartphone dual angle view front and back, ${style}`,
        `${productTitle} retail packaging box unboxing product shot, ${style}`,
      ];
    } else if (t.includes('monitor') || t.includes('ultrasharp') || t.includes('curved display')) {
      prompts = [
        `${productTitle} computer monitor front view showing screen, ${style}`,
        `${productTitle} monitor side profile ultra-thin bezel, ${style}`,
        `${productTitle} monitor rear panel inputs HDMI DisplayPort USB-C, ${style}`,
        `${productTitle} curved monitor display panel close up, ${style}`,
        `${productTitle} monitor height adjustment ergonomic stand, ${style}`,
      ];
    } else if (t.includes('ssd') || t.includes('nvme') || t.includes('hdd') || t.includes('m.2')) {
      prompts = [
        `${productTitle} M.2 NVMe SSD drive product photography, ${style}`,
        `${productTitle} SSD circuit board chips close up macro, ${style}`,
        `M.2 NVMe SSD being installed in motherboard slot, ${style}`,
        `${productTitle} SSD retail packaging box product shot, ${style}`,
        `${productTitle} SSD with heatsink top down view, ${style}`,
      ];
    } else if (t.includes('ram') || t.includes('ddr5') || t.includes('ddr4') || t.includes('memory stick') || t.includes('dimm')) {
      prompts = [
        `${productTitle} RAM memory stick studio product photography, ${style}`,
        `${productTitle} RAM module RGB lighting macro close up, ${style}`,
        `${productTitle} RAM installed in motherboard memory slots, ${style}`,
        `${productTitle} dual channel memory kit two sticks, ${style}`,
        `${productTitle} RAM retail packaging box unboxing product shot, ${style}`,
      ];
    } else if (t.includes('headphone') || t.includes('earphone') || t.includes('earbuds') || t.includes('airpod') || t.includes('wh-') || t.includes('wf-')) {
      prompts = [
        `${productTitle} headphones product photography, ${style}`,
        `${productTitle} headphone ear cup driver detail close up, ${style}`,
        `${productTitle} headphones folded compact view, ${style}`,
        `${productTitle} headphones carrying case and accessories, ${style}`,
        `${productTitle} headphones headband detail macro, ${style}`,
      ];
    } else if (t.includes('watch') || t.includes('band') || t.includes('fitbit') || t.includes('galaxy watch') || t.includes('apple watch')) {
      prompts = [
        `${productTitle} smartwatch front face display showing watch face, ${style}`,
        `${productTitle} smartwatch side profile showing crown and buttons, ${style}`,
        `${productTitle} smartwatch health sensors back close up, ${style}`,
        `${productTitle} smartwatch with interchangeable band detached, ${style}`,
        `${productTitle} smartwatch retail packaging box, ${style}`,
      ];
    } else {
      prompts = [
        `${productTitle} product studio photography, ${style}`,
        `${productTitle} close up detail macro shot, ${style}`,
        `${productTitle} side angle view, ${style}`,
        `${productTitle} retail packaging box product unboxing shot, ${style}`,
        `${productTitle} top down flat lay view, ${style}`,
      ];
    }
    return prompts.map((p, i) => `${base}${encodeURIComponent(p)}${params}&seed=${seed + i * 137}`);
  };

  // Upload all 5 Pollinations URLs to Cloudinary in parallel, auto-deleting old images first
  const uploadAllToCloudinary = async (pollinationsUrls: string[]) => {
    // Delete all previously generated Cloudinary images
    if (galleryPublicIds.length > 0) {
      await Promise.all(
        galleryPublicIds.map(pid =>
          fetch('/api/upload/delete', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ public_id: pid }),
          }).catch(e => console.warn('Delete failed for', pid, e))
        )
      );
      setGalleryPublicIds([]);
    }

    setImageUploading(true);
    // Upload all images in parallel
    const results = await Promise.allSettled(
      pollinationsUrls.map(url =>
        fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ imageUrl: url }),
        }).then(r => r.ok ? r.json() : null)
      )
    );

    const cloudinaryUrls: string[] = [];
    const publicIds: string[] = [];
    results.forEach((result, i) => {
      if (result.status === 'fulfilled' && result.value?.secure_url) {
        cloudinaryUrls.push(result.value.secure_url);
        publicIds.push(result.value.public_id);
      } else {
        // Fallback: keep Pollinations URL if Cloudinary upload failed
        cloudinaryUrls.push(pollinationsUrls[i]);
      }
    });

    setGalleryImages(cloudinaryUrls);
    setGalleryPublicIds(publicIds);
    setImageUploading(false);
    console.log('All images uploaded to Cloudinary:', cloudinaryUrls);
  };

  // Call the server Gemini endpoint to generate contents
  const generateAIContent = async (fieldGroup: 'all' | 'seo' | 'desc' | 'pros') => {
    if (!title) {
      alert('Please fill in the Product Title before triggering AI generation.');
      return;
    }

    setAiGenerating(true);
    setAiProgress(10);

    let imagePrompts: string[] = [];
    if (generateImages) {
      // Build 5 product-type-aware image prompts
      imagePrompts = buildImagePrompts(title);
      // Show all 5 Pollinations images immediately in gallery while Cloudinary uploads in background
      setGalleryImages(imagePrompts);
      setSelectedGalleryIdx(0);
      setImageLoading(true);
    }

    const interval = setInterval(() => {
      setAiProgress(prev => (prev >= 90 ? 90 : prev + Math.floor(Math.random() * 15)));
    }, 150);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          category,
          price,
          brand,
          specs: specs.map(s => `${s.property}: ${s.value}`).join(', ')
        })
      });

      clearInterval(interval);
      setAiProgress(100);

      if (!res.ok) {
        throw new Error('Gemini API query returned an error status.');
      }

      const data = await res.json();

      setTimeout(() => {
        setAiGenerating(false);

        // Map responses to their respective states
        if (fieldGroup === 'all' || fieldGroup === 'desc') {
          setShortDescription(data.shortDescription || '');
          if (data.features) setFeatures(data.features);
        }
        if (fieldGroup === 'all' || fieldGroup === 'seo') {
          setSeoDescription(data.seoDescription || '');
          if (data.tags) setTags(data.tags);
        }
        if (fieldGroup === 'all' || fieldGroup === 'pros') {
          if (data.advantages) setAdvantages(data.advantages);
          if (data.considerations) setConsiderations(data.considerations);
        }
        if (fieldGroup === 'all' && data.specifications) {
          const generatedSpecs: SpecRow[] = Object.entries(data.specifications).map(
            ([property, value]) => ({ property, value: String(value) })
          );
          setSpecs(generatedSpecs);
        }
        if (fieldGroup === 'all' && data.category) {
          setCategory(data.category);
        }
        if (fieldGroup === 'all' && data.estimatedPrice) {
          setPrice(data.estimatedPrice.toString());
        }

        alert('Aether AI content generation successfully completed!');

        if (generateImages && imagePrompts.length > 0) {
          // After AI text is ready, upload all 5 gallery images to Cloudinary in background
          uploadAllToCloudinary(imagePrompts);
        }
      }, 300);

    } catch (err: any) {
      clearInterval(interval);
      setAiGenerating(false);
      console.error(err);
      alert('AI generation failed. Please check your process keys or retry.');
    }
  };

  // Handle Local File Upload
  const handleLocalFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    setImageUploading(true);

    const filesArray = Array.from(e.target.files);
    
    try {
      const uploadPromises = filesArray.map((file) => {
        return new Promise<string | null>((resolve) => {
          const reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onload = async () => {
            const base64Data = reader.result as string;
            // Send base64 to /api/upload
            try {
              const res = await fetch('/api/upload', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ imageUrl: base64Data }),
              });
              if (res.ok) {
                const data = await res.json();
                resolve(data.secure_url);
              } else {
                resolve(null);
              }
            } catch {
              resolve(null);
            }
          };
          reader.onerror = () => resolve(null);
        });
      });

      const newUrls = await Promise.all(uploadPromises);
      const validUrls = newUrls.filter(url => url !== null) as string[];
      
      if (validUrls.length > 0) {
        setGalleryImages(prev => [...prev, ...validUrls]);
        setSelectedGalleryIdx(galleryImages.length); // point to new image
      }
    } catch (error) {
      console.error("Error uploading local files:", error);
    } finally {
      setImageUploading(false);
    }
  };

  const handleAddTag = () => {
    if (newTag && !tags.includes(newTag)) {
      setTags([...tags, newTag.toUpperCase()]);
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  const handleAddAdvantage = () => {
    if (newAdvantage && !advantages.includes(newAdvantage)) {
      setAdvantages([...advantages, newAdvantage]);
      setNewAdvantage('');
    }
  };

  const handleRemoveAdvantage = (idx: number) => {
    setAdvantages(advantages.filter((_, i) => i !== idx));
  };

  const handleAddConsideration = () => {
    if (newConsideration && !considerations.includes(newConsideration)) {
      setConsiderations([...considerations, newConsideration]);
      setNewConsideration('');
    }
  };

  const handleRemoveConsideration = (idx: number) => {
    setConsiderations(considerations.filter((_, i) => i !== idx));
  };

  const handleAddFeature = () => {
    if (newFeature && !features.includes(newFeature)) {
      setFeatures([...features, newFeature]);
      setNewFeature('');
    }
  };

  const handleRemoveFeature = (idx: number) => {
    setFeatures(features.filter((_, i) => i !== idx));
  };

  const handleAddSpec = () => {
    if (newSpecProp && newSpecVal) {
      setSpecs([...specs, { property: newSpecProp, value: newSpecVal }]);
      setNewSpecProp('');
      setNewSpecVal('');
    }
  };

  const handleRemoveSpec = (idx: number) => {
    setSpecs(specs.filter((_, i) => i !== idx));
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setPublishStatus('loading');

    // Parse technical specifications to dynamic Json
    const mappedSpecs: Record<string, string> = {};
    specs.forEach(s => {
      mappedSpecs[s.property] = s.value;
    });

    const newProd = {
      title,
      price: parseFloat(price) || 0,
      originalPrice: (parseFloat(price) || 0) + 120, // default mark discount
      category,
      shortDescription: shortDescription || 'Premium tech device handpicked for quality performance.',
      seoDescription: seoDescription || `${title} premium choice. Available now.`,
      tags: tags.length > 0 ? tags : ['PREMIUM CHOICE'],
      advantages: advantages.length > 0 ? advantages : ['Outstanding built quality'],
      considerations: considerations.length > 0 ? considerations : ['Premium price tier'],
      specifications: mappedSpecs,
      amazonLink: amazonUrl || 'https://www.amazon.com',
      images: galleryImages.length > 0 ? galleryImages : [],
      featuredImageAlt: `High fidelity unboxing shot of ${title}`,
      inStock: true,
      rating: 4.8,
      reviewsCount: 1
    };

    try {
      await addProduct(newProd);
      setPublishStatus('success');
      setTimeout(() => {
        router.push('/admin');
      }, 600);
    } catch (err) {
      setPublishStatus('idle');
    }
  };

  return (
    <div className="flex flex-col gap-8 w-full text-on-surface dark:text-inverse-on-surface pb-12 transition-all">
      {/* Header */}
      <div>
        <h1 className="text-display-lg font-bold tracking-tight">AI Add Product</h1>
        <p className="text-on-surface-variant dark:text-surface-variant/80 mt-1">
          Publish premium affiliate products easily. Ingest specifications manually, then trigger Aether Gemini AI to craft high-converting copy!
        </p>
      </div>

      {/* Dynamic Master Generator Panel */}
      <section className="glass-card rounded-2xl p-8 border border-outline-variant/10 dark:border-white/5 bg-surface dark:bg-white/5 shadow-md">
        <div className="mb-6">
          <h2 className="text-headline-md font-bold text-primary dark:text-primary-fixed-dim flex items-center gap-2">
            <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>offline_bolt</span>
            Aether AI Console
          </h2>
          <p className="text-on-surface-variant dark:text-surface-variant/80 mt-1">
            Complete Step 1 (Upload Main Image), Step 2 (Amazon link), and Step 3 (Title & Category) below, then click to generate high-fidelity draft contents.
          </p>
        </div>
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => generateAIContent('all')}
            disabled={aiGenerating}
            className="amazon-btn w-full md:w-auto px-8 py-4 rounded-xl font-bold text-on-secondary-fixed flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
              auto_awesome
            </span>
            {aiGenerating ? 'AI IS THINKING...' : 'Generate with AI (Full Draft)'}
          </button>
          
          <label className="flex items-center gap-2 text-on-surface-variant font-label-caps cursor-pointer hover:text-primary dark:hover:text-primary-fixed-dim transition-colors">
            <input 
              type="checkbox" 
              className="w-4 h-4 rounded text-primary focus:ring-primary accent-primary" 
              checked={generateImages}
              onChange={(e) => setGenerateImages(e.target.checked)}
            />
            Generate AI Gallery Images
          </label>
        </div>

        {/* AI Ingestive Progress bar */}
        {aiGenerating && (
          <div className="mt-8 space-y-4">
            <div className="flex items-center justify-between text-label-caps mb-2">
              <span className="flex items-center gap-2 text-primary dark:text-primary-fixed-dim">
                <span className="material-symbols-outlined animate-spin">sync</span>
                Aether Gemini AI is crafting professional copywriting assets...
              </span>
              <span className="font-bold">{aiProgress}%</span>
            </div>
            <div className="w-full h-1.5 bg-surface-container-highest dark:bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary dark:bg-primary-fixed-dim transition-all duration-300"
                style={{ width: `${aiProgress}%` }}
              ></div>
            </div>
          </div>
        )}
      </section>

      {/* Main Editor Grid */}
      <form onSubmit={handlePublish} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Form: Fields */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card border border-outline-variant/10 dark:border-white/5 rounded-2xl p-8 bg-surface dark:bg-white/5">
            <h3 className="text-headline-md font-bold mb-6 border-b border-outline-variant/10 dark:border-white/5 pb-4">
              Step 3: Basic Storefront Fields
            </h3>

            <div className="space-y-6">
              {/* Product Title */}
              <div className="space-y-2">
                <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant/80">
                  Product Title *
                </label>
                <input
                  className="w-full border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-lowest/50 dark:bg-zinc-900 focus:outline-none focus:ring-1 focus:ring-primary text-on-surface dark:text-inverse-on-surface font-body-md"
                  placeholder="e.g. Aether Headphones Pro 2026"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              {/* Price & Brand Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant/80">
                    Price ($) *
                  </label>
                  <input
                    className="w-full border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-lowest/50 dark:bg-zinc-900 focus:outline-none focus:ring-1 focus:ring-primary text-on-surface dark:text-inverse-on-surface font-body-md"
                    placeholder="e.g. 299"
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant/80">
                    Brand (Optional)
                  </label>
                  <input
                    className="w-full border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-lowest/50 dark:bg-zinc-900 focus:outline-none focus:ring-1 focus:ring-primary text-on-surface dark:text-inverse-on-surface font-body-md"
                    placeholder="e.g. Aether"
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                  />
                </div>
              </div>

              {/* Category */}
              <div className="space-y-2">
                <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant/80">
                  Storefront Category *
                </label>
                <select
                  className="w-full border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-lowest dark:bg-zinc-900 focus:outline-none text-on-surface dark:text-inverse-on-surface font-body-md cursor-pointer"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {categories.filter(c => c.id !== 'all').map(c => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* AI Drafting Sections */}
          <div className="glass-card border border-outline-variant/10 dark:border-white/5 rounded-2xl p-8 bg-surface dark:bg-white/5 space-y-8">
            <div className="flex justify-between items-center mb-4 border-b border-outline-variant/10 dark:border-white/5 pb-4">
              <h3 className="text-headline-md font-bold flex items-center gap-2">
                <span className="material-symbols-outlined text-emerald-500">auto_awesome</span>
                Step 5: AI-Generated Draft Copy
              </h3>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => generateAIContent('desc')}
                  className="px-3 py-1.5 border border-primary/20 hover:bg-primary/5 text-[11px] font-bold tracking-wider font-label-caps rounded text-primary dark:text-primary-fixed-dim"
                >
                  Regenerate Desc
                </button>
                <button
                  type="button"
                  onClick={() => generateAIContent('pros')}
                  className="px-3 py-1.5 border border-primary/20 hover:bg-primary/5 text-[11px] font-bold tracking-wider font-label-caps rounded text-primary dark:text-primary-fixed-dim"
                >
                  Regenerate Pros/Cons
                </button>
              </div>
            </div>

            {/* Product short description */}
            <div className="space-y-2">
              <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant/80">
                Product short description (AI Generated & Editable)
              </label>
              <textarea
                className="w-full border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-lowest/50 dark:bg-zinc-900 focus:outline-none focus:ring-1 focus:ring-primary text-on-surface dark:text-inverse-on-surface font-body-md"
                rows={3}
                placeholder="AI will generate a premium product summary copy..."
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
              />
            </div>

            {/* Features list */}
            <div className="space-y-4">
              <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant/80 block">
                Highlighted Features
              </label>
              <div className="space-y-2">
                {features.map((feature, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      className="flex-grow border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-lowest/50 dark:bg-zinc-900 focus:outline-none text-on-surface dark:text-inverse-on-surface font-body-md"
                      type="text"
                      value={feature}
                      onChange={(e) => {
                        const updated = [...features];
                        updated[idx] = e.target.value;
                        setFeatures(updated);
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveFeature(idx)}
                      className="p-3 text-error hover:bg-error-container/10 rounded-lg cursor-pointer"
                    >
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 pt-1">
                <input
                  className="flex-grow border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-lowest/50 dark:bg-zinc-900 focus:outline-none text-on-surface dark:text-inverse-on-surface font-body-md"
                  placeholder="Insert highlight feature..."
                  value={newFeature}
                  onChange={(e) => setNewFeature(e.target.value)}
                />
                <button
                  type="button"
                  onClick={handleAddFeature}
                  className="px-4 py-3 bg-primary/10 dark:bg-primary-fixed-dim/10 text-primary dark:text-primary-fixed-dim font-bold rounded-lg cursor-pointer animate-all"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Pros list */}
            <div className="space-y-4 border-t border-outline-variant/10 dark:border-white/5 pt-6">
              <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant/80 block">
                Pros & Advantages
              </label>
              <div className="space-y-2">
                {advantages.map((adv, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      className="flex-grow border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-lowest/50 dark:bg-zinc-900 focus:outline-none text-on-surface dark:text-inverse-on-surface font-body-md"
                      type="text"
                      value={adv}
                      onChange={(e) => {
                        const updated = [...advantages];
                        updated[idx] = e.target.value;
                        setAdvantages(updated);
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveAdvantage(idx)}
                      className="p-3 text-error hover:bg-error-container/10 rounded-lg cursor-pointer"
                    >
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 pt-1">
                <input
                  className="flex-grow border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-lowest/50 dark:bg-zinc-900 focus:outline-none text-on-surface dark:text-inverse-on-surface font-body-md"
                  placeholder="Insert advantage..."
                  value={newAdvantage}
                  onChange={(e) => setNewAdvantage(e.target.value)}
                />
                <button
                  type="button"
                  onClick={handleAddAdvantage}
                  className="px-4 py-3 bg-primary/10 dark:bg-primary-fixed-dim/10 text-primary dark:text-primary-fixed-dim font-bold rounded-lg cursor-pointer"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Cons list */}
            <div className="space-y-4">
              <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant/80 block">
                Cons & Considerations
              </label>
              <div className="space-y-2">
                {considerations.map((con, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      className="flex-grow border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-lowest/50 dark:bg-zinc-900 focus:outline-none text-on-surface dark:text-inverse-on-surface font-body-md"
                      type="text"
                      value={con}
                      onChange={(e) => {
                        const updated = [...considerations];
                        updated[idx] = e.target.value;
                        setConsiderations(updated);
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveConsideration(idx)}
                      className="p-3 text-error hover:bg-error-container/10 rounded-lg cursor-pointer"
                    >
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 pt-1">
                <input
                  className="flex-grow border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-lowest/50 dark:bg-zinc-900 focus:outline-none text-on-surface dark:text-inverse-on-surface font-body-md"
                  placeholder="Insert consideration..."
                  value={newConsideration}
                  onChange={(e) => setNewConsideration(e.target.value)}
                />
                <button
                  type="button"
                  onClick={handleAddConsideration}
                  className="px-4 py-3 bg-primary/10 dark:bg-primary-fixed-dim/10 text-primary dark:text-primary-fixed-dim font-bold rounded-lg cursor-pointer"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Specs Table */}
            <div className="space-y-4 border-t border-outline-variant/10 dark:border-white/5 pt-6">
              <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant/80 block">
                Technical Specifications (Step 3 Optional Manual Specs)
              </label>
              <div className="overflow-hidden border border-outline-variant/10 dark:border-white/5 rounded-xl bg-surface-container-low dark:bg-white/5">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-on-surface/5 dark:bg-white/5 border-b border-outline-variant/10 dark:border-white/5">
                    <tr className="text-[11px] font-label-caps text-on-surface-variant dark:text-surface-variant uppercase tracking-wider">
                      <th className="p-3 pl-6">Property</th>
                      <th className="p-3">Value</th>
                      <th className="p-3 text-right pr-6">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/10 dark:divide-white/5">
                    {specs.map((spec, idx) => (
                      <tr key={idx}>
                        <td className="p-3 pl-6 font-semibold text-on-surface-variant dark:text-surface-variant/80">{spec.property}</td>
                        <td className="p-3">
                          <input
                            className="w-full bg-transparent border-none focus:ring-0 p-0 text-body-md text-on-surface dark:text-inverse-on-surface"
                            value={spec.value}
                            onChange={(e) => {
                              const updated = [...specs];
                              updated[idx].value = e.target.value;
                              setSpecs(updated);
                            }}
                          />
                        </td>
                        <td className="p-3 text-right pr-6">
                          <button
                            type="button"
                            onClick={() => handleRemoveSpec(idx)}
                            className="text-error hover:bg-error-container/10 p-2 rounded-lg cursor-pointer inline-flex items-center"
                          >
                            <span className="material-symbols-outlined text-[18px]">delete</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex gap-2 pt-2">
                <input
                  className="w-1/3 border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-lowest/50 dark:bg-zinc-900 focus:outline-none text-on-surface dark:text-inverse-on-surface font-body-md"
                  placeholder="Property name (e.g. Color)"
                  value={newSpecProp}
                  onChange={(e) => setNewSpecProp(e.target.value)}
                />
                <input
                  className="flex-grow border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-lowest/50 dark:bg-zinc-900 focus:outline-none text-on-surface dark:text-inverse-on-surface font-body-md"
                  placeholder="Value (e.g. Jet Black)"
                  value={newSpecVal}
                  onChange={(e) => setNewSpecVal(e.target.value)}
                />
                <button
                  type="button"
                  onClick={handleAddSpec}
                  className="px-4 py-3 bg-primary/10 dark:bg-primary-fixed-dim/10 text-primary dark:text-primary-fixed-dim font-bold rounded-lg cursor-pointer"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar form column */}
        <div className="lg:col-span-1 space-y-6">
          {/* Step 1 Main image upload url */}
          <div className="glass-card border border-outline-variant/10 dark:border-white/5 rounded-2xl p-6 bg-surface dark:bg-white/5 space-y-4">
            <h4 className="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant/80 uppercase tracking-widest border-b border-outline-variant/10 dark:border-white/5 pb-2">
              Step 1: Main Image Link
            </h4>
            
            {/* Main image display */}
            <div className="aspect-square rounded-xl overflow-hidden border border-outline-variant/20 bg-surface-container dark:bg-white/5 flex items-center justify-center relative">
              {imageLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface-container dark:bg-white/5 z-10 gap-2">
                  <span className="material-symbols-outlined animate-spin text-[40px] text-primary dark:text-primary-fixed-dim">sync</span>
                  <span className="text-[11px] text-on-surface-variant font-label-caps">AI generating images...</span>
                </div>
              )}
              {!imageLoading && imageUploading && (
                <div className="absolute bottom-2 left-0 right-0 flex items-center justify-center gap-1.5 z-10 bg-black/30 py-1 rounded-b-xl">
                  <span className="material-symbols-outlined animate-spin text-[13px] text-white">cloud_upload</span>
                  <span className="text-[10px] text-white font-label-caps">Saving to Cloudinary...</span>
                </div>
              )}
              {galleryImages.length > 0 ? (
                <img
                  src={galleryImages[selectedGalleryIdx]}
                  alt="Product preview"
                  className={`w-full h-full object-contain transition-opacity duration-500 ${imageLoading ? 'opacity-0' : 'opacity-100'}`}
                  referrerPolicy="no-referrer"
                  crossOrigin="anonymous"
                  onLoad={() => setImageLoading(false)}
                  onError={() => setImageLoading(false)}
                />
              ) : (
                <span className="material-symbols-outlined text-[64px] text-outline-variant">image</span>
              )}
            </div>

            {/* Thumbnail gallery strip */}
            {galleryImages.length > 1 && (
              <div className="flex gap-2 overflow-x-auto py-1">
                {galleryImages.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => { setSelectedGalleryIdx(i); setImageLoading(true); }}
                    className={`flex-shrink-0 w-[58px] h-[58px] rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                      selectedGalleryIdx === i
                        ? 'border-primary dark:border-primary-fixed-dim scale-105 shadow-lg'
                        : 'border-transparent opacity-50 hover:opacity-90'
                    }`}
                  >
                    <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" crossOrigin="anonymous" />
                  </button>
                ))}
              </div>
            )}

            <div className="space-y-2">
              <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant/80 text-[10px]">
                Main Image URL ({galleryImages.length > 0 ? `${galleryImages.length} images in gallery` : 'no images yet'})
              </label>
              <input
                className="w-full border border-outline-variant/30 dark:border-white/10 rounded-lg p-2.5 bg-surface-container-lowest/50 dark:bg-zinc-900 focus:outline-none text-[12px] text-on-surface dark:text-inverse-on-surface"
                placeholder="Paste product image URL or generate with AI above..."
                type="text"
                value={galleryImages[0] || ''}
                onChange={(e) => {
                  const updated = [...galleryImages];
                  if (updated.length === 0) updated.push(e.target.value);
                  else updated[0] = e.target.value;
                  setGalleryImages(updated);
                }}
              />
            </div>

            {/* Upload Buttons */}
            <div className="flex gap-2 w-full pt-1">
              <label className="flex-1 text-center py-2 border border-outline-variant/30 hover:border-primary text-on-surface-variant hover:text-primary rounded-lg text-[11px] font-bold font-label-caps cursor-pointer transition-colors flex items-center justify-center gap-1">
                <span className="material-symbols-outlined text-[16px]">upload_file</span>
                Upload PC Images
                <input 
                  type="file" 
                  accept="image/*" 
                  multiple 
                  className="hidden" 
                  onChange={handleLocalFileUpload}
                  disabled={imageUploading}
                />
              </label>
              <button
                type="button"
                onClick={() => setGalleryImages([])}
                className="px-4 py-2 text-error bg-error-container/10 hover:bg-error-container/20 rounded-lg text-[11px] font-bold font-label-caps transition-colors"
              >
                Clear
              </button>
            </div>
          </div>

          {/* Step 2 Affiliate links */}
          <div className="glass-card border border-outline-variant/10 dark:border-white/5 rounded-2xl p-6 bg-surface dark:bg-white/5 space-y-4">
            <h4 className="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant/80 uppercase tracking-widest border-b border-outline-variant/10 dark:border-white/5 pb-2">
              Step 2: Amazon Affiliate Link
            </h4>
            <div className="space-y-2">
              <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant/80 text-[10px]">
                Amazon Direct URL *
              </label>
              <input
                className="w-full border border-outline-variant/30 dark:border-white/10 rounded-lg p-2.5 bg-surface-container-lowest/50 dark:bg-zinc-900 focus:outline-none text-[12px] text-on-surface dark:text-inverse-on-surface"
                placeholder="https://www.amazon.com/dp/..."
                type="text"
                value={amazonUrl}
                onChange={(e) => setAmazonUrl(e.target.value)}
                required
              />
            </div>
          </div>

          {/* SEO keywords & SEO description generated */}
          <div className="glass-card border border-outline-variant/10 dark:border-white/5 rounded-2xl p-6 bg-surface dark:bg-white/5 space-y-4">
            <div className="flex justify-between items-center border-b border-outline-variant/10 dark:border-white/5 pb-2">
              <h4 className="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant/80 uppercase tracking-widest">
                Step 5: AI SEO Meta Settings
              </h4>
              <button
                type="button"
                onClick={() => generateAIContent('seo')}
                className="text-primary dark:text-primary-fixed-dim text-[11px] font-bold font-label-caps hover:underline cursor-pointer"
              >
                Regen
              </button>
            </div>

            <div className="space-y-2">
              <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant/80 text-[10px]">
                SEO Meta Description
              </label>
              <textarea
                className="w-full border border-outline-variant/30 dark:border-white/10 rounded-lg p-2 bg-surface-container-lowest/50 dark:bg-zinc-900 focus:outline-none text-[12px] text-on-surface dark:text-inverse-on-surface"
                rows={2}
                placeholder="SEO meta description..."
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant/80 text-[10px]">
                Keywords (Tags)
              </label>
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="bg-primary/10 dark:bg-primary-fixed-dim/10 text-primary dark:text-primary-fixed-dim rounded-md px-2 py-0.5 text-label-caps text-[9px] flex items-center gap-1 font-bold uppercase tracking-wide"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="hover:opacity-75 cursor-pointer flex items-center"
                    >
                      <span className="material-symbols-outlined text-[10px]">close</span>
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2 pt-1">
                <input
                  className="flex-grow border border-outline-variant/30 dark:border-white/10 rounded-lg p-1.5 bg-surface-container-lowest/50 dark:bg-zinc-900 focus:outline-none text-[12px] text-on-surface dark:text-inverse-on-surface"
                  placeholder="e.g. 120HZ"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  className="px-2.5 py-1.5 bg-primary/10 dark:bg-primary-fixed-dim/10 text-primary dark:text-primary-fixed-dim font-bold rounded text-[11px] cursor-pointer"
                >
                  Add
                </button>
              </div>
            </div>
          </div>

          {/* Action Trigger Panels */}
          <div className="space-y-3">
            <button
              type="submit"
              disabled={publishStatus === 'loading'}
              className="w-full py-4 bg-primary text-on-primary font-bold rounded-xl shadow-lg hover:bg-primary/95 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 disabled:opacity-50"
            >
              {publishStatus === 'loading' ? (
                <>
                  <span className="material-symbols-outlined animate-spin text-[20px]">sync</span>
                  PUBLISHING TO NEON DB...
                </>
              ) : publishStatus === 'success' ? (
                <>
                  <span className="material-symbols-outlined text-[20px]">check_circle</span>
                  PUBLISHED SUCCESSFULLY!
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                    save
                  </span>
                  Step 7: Publish to Catalog
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
