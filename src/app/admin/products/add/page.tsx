// "use client";

// import React, { useState } from 'react';
// import { useRouter } from 'next/navigation';
// import { useApp } from '@/context/AppContext';

// interface SpecRow {
//   property: string;
//   value: string;
// }

// export default function AIAddProductPage() {
//   const router = useRouter();
//   const { addProduct, categories } = useApp();

//   // Basic Input State
//   const [title, setTitle] = useState('');
//   const [price, setPrice] = useState('');
//   const [category, setCategory] = useState('audio');
//   const [amazonUrl, setAmazonUrl] = useState('');
//   const [brand, setBrand] = useState('Aether');
//   // Multi-image gallery state
//   const [galleryImages, setGalleryImages] = useState<string[]>([]);
//   const [selectedGalleryIdx, setSelectedGalleryIdx] = useState(0);

//   // AI & Manual Editable States
//   const [shortDescription, setShortDescription] = useState('');
//   const [seoDescription, setSeoDescription] = useState('');
//   const [tags, setTags] = useState<string[]>([]);
//   const [advantages, setAdvantages] = useState<string[]>([]);
//   const [considerations, setConsiderations] = useState<string[]>([]);
//   const [features, setFeatures] = useState<string[]>([]);
//   const [specs, setSpecs] = useState<SpecRow[]>([
//     { property: 'Connectivity', value: 'Bluetooth 5.3' },
//     { property: 'Battery Life', value: 'Up to 30 Hours' }
//   ]);

//   // Loading States
//   const [aiGenerating, setAiGenerating] = useState(false);
//   const [generateImages, setGenerateImages] = useState(true);
//   const [aiProgress, setAiProgress] = useState(0);
//   const [imageLoading, setImageLoading] = useState(false);
//   const [imageUploading, setImageUploading] = useState(false);
//   const [publishStatus, setPublishStatus] = useState<'idle' | 'loading' | 'success'>('idle');

//   // Cloudinary state — tracks public_ids of all AI gallery images for cleanup on re-generate
//   const [galleryPublicIds, setGalleryPublicIds] = useState<string[]>([]);

//   // Manual Helpers State
//   const [newTag, setNewTag] = useState('');
//   const [newAdvantage, setNewAdvantage] = useState('');
//   const [newConsideration, setNewConsideration] = useState('');
//   const [newFeature, setNewFeature] = useState('');
//   const [newSpecProp, setNewSpecProp] = useState('');
//   const [newSpecVal, setNewSpecVal] = useState('');

//   // Build 5 product-type-aware Pollinations image URLs for a gallery
//   const buildImagePrompts = (productTitle: string): string[] => {
//     const t = productTitle.toLowerCase();
//     const base = `https://image.pollinations.ai/prompt/`;
//     const params = `?width=800&height=800&nologo=1`;
//     const seed = productTitle.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
//     let prompts: string[];

//     const style = "hyper-realistic commercial photography 8k resolution studio lighting crisp detail white background";

//     if (t.includes('laptop') || t.includes('macbook') || t.includes('notebook') || t.includes('zenbook') || t.includes('thinkpad') || t.includes('ideapad') || t.includes('xps') || t.includes('pavilion')) {
//       prompts = [
//         `${productTitle} open showing display and keyboard, ${style}`,
//         `${productTitle} closed side profile view ultra slim design, ${style}`,
//         `${productTitle} keyboard and touchpad close up top-down macro shot, ${style}`,
//         `${productTitle} display screen close up bezel detail, ${style}`,
//         `${productTitle} on clean white desk lifestyle product shot, ${style}`, 
//       ];
//     } else if (t.includes('ryzen') || t.includes('core i') || t.includes('xeon') || t.includes('threadripper') || (t.includes('cpu') && !t.includes('laptop')) || (t.includes('processor') && !t.includes('laptop'))) {
//       prompts = [
//         `retail packaging box of ${productTitle} processor front facing, ${style}`,
//         `${productTitle} CPU processor chip close up gold contact pins macro photography, ${style}`,
//         `modern desktop PC motherboard AM5 LGA socket with ${productTitle} installed, ${style}`,
//         `${productTitle} processor chip top view ihs metal cover, ${style}`,
//         `high performance gaming desktop PC tower showing internals, ${style}`,
//       ];
//     } else if (t.includes('gpu') || t.includes('geforce') || t.includes('rtx') || t.includes('radeon') || t.includes('rx ') || t.includes('graphics card')) {
//       prompts = [
//         `${productTitle} graphics card front view with fans and heatsink, ${style}`,
//         `${productTitle} GPU cooler fans close up macro detail, ${style}`,
//         `${productTitle} graphics card backplate detail, ${style}`,
//         `${productTitle} display output ports HDMI DisplayPort back panel, ${style}`,
//         `high-end gaming PC build with ${productTitle} GPU installed, ${style}`,
//       ];
//     } else if (t.includes('phone') || t.includes('iphone') || t.includes('galaxy') || t.includes('pixel') || t.includes('oneplus') || t.includes('xiaomi')) {
//       prompts = [
//         `${productTitle} smartphone front screen showing home screen, ${style}`,
//         `${productTitle} smartphone back camera module close up, ${style}`,
//         `${productTitle} smartphone side profile slim design, ${style}`,
//         `${productTitle} smartphone dual angle view front and back, ${style}`,
//         `${productTitle} retail packaging box unboxing product shot, ${style}`,
//       ];
//     } else if (t.includes('monitor') || t.includes('ultrasharp') || t.includes('curved display')) {
//       prompts = [
//         `${productTitle} computer monitor front view showing screen, ${style}`,
//         `${productTitle} monitor side profile ultra-thin bezel, ${style}`,
//         `${productTitle} monitor rear panel inputs HDMI DisplayPort USB-C, ${style}`,
//         `${productTitle} curved monitor display panel close up, ${style}`,
//         `${productTitle} monitor height adjustment ergonomic stand, ${style}`,
//       ];
//     } else if (t.includes('ssd') || t.includes('nvme') || t.includes('hdd') || t.includes('m.2')) {
//       prompts = [
//         `${productTitle} M.2 NVMe SSD drive product photography, ${style}`,
//         `${productTitle} SSD circuit board chips close up macro, ${style}`,
//         `M.2 NVMe SSD being installed in motherboard slot, ${style}`,
//         `${productTitle} SSD retail packaging box product shot, ${style}`,
//         `${productTitle} SSD with heatsink top down view, ${style}`,
//       ];
//     } else if (t.includes('ram') || t.includes('ddr5') || t.includes('ddr4') || t.includes('memory stick') || t.includes('dimm')) {
//       prompts = [
//         `${productTitle} RAM memory stick studio product photography, ${style}`,
//         `${productTitle} RAM module RGB lighting macro close up, ${style}`,
//         `${productTitle} RAM installed in motherboard memory slots, ${style}`,
//         `${productTitle} dual channel memory kit two sticks, ${style}`,
//         `${productTitle} RAM retail packaging box unboxing product shot, ${style}`,
//       ];
//     } else if (t.includes('headphone') || t.includes('earphone') || t.includes('earbuds') || t.includes('airpod') || t.includes('wh-') || t.includes('wf-')) {
//       prompts = [
//         `${productTitle} headphones product photography, ${style}`,
//         `${productTitle} headphone ear cup driver detail close up, ${style}`,
//         `${productTitle} headphones folded compact view, ${style}`,
//         `${productTitle} headphones carrying case and accessories, ${style}`,
//         `${productTitle} headphones headband detail macro, ${style}`,
//       ];
//     } else if (t.includes('watch') || t.includes('band') || t.includes('fitbit') || t.includes('galaxy watch') || t.includes('apple watch')) {
//       prompts = [
//         `${productTitle} smartwatch front face display showing watch face, ${style}`,
//         `${productTitle} smartwatch side profile showing crown and buttons, ${style}`,
//         `${productTitle} smartwatch health sensors back close up, ${style}`,
//         `${productTitle} smartwatch with interchangeable band detached, ${style}`,
//         `${productTitle} smartwatch retail packaging box, ${style}`,
//       ];
//     } else {
//       prompts = [
//         `${productTitle} product studio photography, ${style}`,
//         `${productTitle} close up detail macro shot, ${style}`,
//         `${productTitle} side angle view, ${style}`,
//         `${productTitle} retail packaging box product unboxing shot, ${style}`,
//         `${productTitle} top down flat lay view, ${style}`,
//       ];
//     }
//     return prompts.map((p, i) => `${base}${encodeURIComponent(p)}${params}&seed=${seed + i * 137}`);
//   };

//   // Upload all 5 Pollinations URLs to Cloudinary in parallel, auto-deleting old images first
//   const uploadAllToCloudinary = async (pollinationsUrls: string[]) => {
//     // Delete all previously generated Cloudinary images
//     if (galleryPublicIds.length > 0) {
//       await Promise.all(
//         galleryPublicIds.map(pid =>
//           fetch('/api/upload/delete', {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ public_id: pid }),
//           }).catch(e => console.warn('Delete failed for', pid, e))
//         )
//       );
//       setGalleryPublicIds([]);
//     }

//     setImageUploading(true);
//     // Upload all images in parallel
//     const results = await Promise.allSettled(
//       pollinationsUrls.map(url =>
//         fetch('/api/upload', {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({ imageUrl: url }),
//         }).then(r => r.ok ? r.json() : null)
//       )
//     );

//     const cloudinaryUrls: string[] = [];
//     const publicIds: string[] = [];
//     results.forEach((result, i) => {
//       if (result.status === 'fulfilled' && result.value?.secure_url) {
//         cloudinaryUrls.push(result.value.secure_url);
//         publicIds.push(result.value.public_id);
//       } else {
//         // Fallback: keep Pollinations URL if Cloudinary upload failed
//         cloudinaryUrls.push(pollinationsUrls[i]);
//       }
//     });

//     setGalleryImages(cloudinaryUrls);
//     setGalleryPublicIds(publicIds);
//     setImageUploading(false);
//     console.log('All images uploaded to Cloudinary:', cloudinaryUrls);
//   };

//   // Call the server Gemini endpoint to generate contents
//   const generateAIContent = async (fieldGroup: 'all' | 'seo' | 'desc' | 'pros') => {
//     if (!title) {
//       alert('Please fill in the Product Title before triggering AI generation.');
//       return;
//     }

//     setAiGenerating(true);
//     setAiProgress(10);

//     let imagePrompts: string[] = [];
//     if (generateImages) {
//       // Build 5 product-type-aware image prompts
//       imagePrompts = buildImagePrompts(title);
//       // Show all 5 Pollinations images immediately in gallery while Cloudinary uploads in background
//       setGalleryImages(imagePrompts);
//       setSelectedGalleryIdx(0);
//       setImageLoading(true);
//     }

//     const interval = setInterval(() => {
//       setAiProgress(prev => (prev >= 90 ? 90 : prev + Math.floor(Math.random() * 15)));
//     }, 150);

//     try {
//       const res = await fetch('/api/generate', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           title,
//           category,
//           price,
//           brand,
//           specs: specs.map(s => `${s.property}: ${s.value}`).join(', ')
//         })
//       });

//       clearInterval(interval);
//       setAiProgress(100);

//       if (!res.ok) {
//         throw new Error('Gemini API query returned an error status.');
//       }

//       const data = await res.json();

//       setTimeout(() => {
//         setAiGenerating(false);

//         // Map responses to their respective states
//         if (fieldGroup === 'all' || fieldGroup === 'desc') {
//           setShortDescription(data.shortDescription || '');
//           if (data.features) setFeatures(data.features);
//         }
//         if (fieldGroup === 'all' || fieldGroup === 'seo') {
//           setSeoDescription(data.seoDescription || '');
//           if (data.tags) setTags(data.tags);
//         }
//         if (fieldGroup === 'all' || fieldGroup === 'pros') {
//           if (data.advantages) setAdvantages(data.advantages);
//           if (data.considerations) setConsiderations(data.considerations);
//         }
//         if (fieldGroup === 'all' && data.specifications) {
//           const generatedSpecs: SpecRow[] = Object.entries(data.specifications).map(
//             ([property, value]) => ({ property, value: String(value) })
//           );
//           setSpecs(generatedSpecs);
//         }
//         if (fieldGroup === 'all' && data.category) {
//           setCategory(data.category);
//         }
//         if (fieldGroup === 'all' && data.estimatedPrice) {
//           setPrice(data.estimatedPrice.toString());
//         }

//         alert('Aether AI content generation successfully completed!');

//         if (generateImages && imagePrompts.length > 0) {
//           // After AI text is ready, upload all 5 gallery images to Cloudinary in background
//           uploadAllToCloudinary(imagePrompts);
//         }
//       }, 300);

//     } catch (err: any) {
//       clearInterval(interval);
//       setAiGenerating(false);
//       console.error(err);
//       alert('AI generation failed. Please check your process keys or retry.');
//     }
//   };

//   // Handle Local File Upload
//   const handleLocalFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (!e.target.files || e.target.files.length === 0) return;
//     setImageUploading(true);

//     const filesArray = Array.from(e.target.files);
    
//     try {
//       const uploadPromises = filesArray.map((file) => {
//         return new Promise<string | null>((resolve) => {
//           const reader = new FileReader();
//           reader.readAsDataURL(file);
//           reader.onload = async () => {
//             const base64Data = reader.result as string;
//             // Send base64 to /api/upload
//             try {
//               const res = await fetch('/api/upload', {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify({ imageUrl: base64Data }),
//               });
//               if (res.ok) {
//                 const data = await res.json();
//                 resolve(data.secure_url);
//               } else {
//                 resolve(null);
//               }
//             } catch {
//               resolve(null);
//             }
//           };
//           reader.onerror = () => resolve(null);
//         });
//       });

//       const newUrls = await Promise.all(uploadPromises);
//       const validUrls = newUrls.filter(url => url !== null) as string[];
      
//       if (validUrls.length > 0) {
//         setGalleryImages(prev => [...prev, ...validUrls]);
//         setSelectedGalleryIdx(galleryImages.length); // point to new image
//       }
//     } catch (error) {
//       console.error("Error uploading local files:", error);
//     } finally {
//       setImageUploading(false);
//     }
//   };

//   const handleAddTag = () => {
//     if (newTag && !tags.includes(newTag)) {
//       setTags([...tags, newTag.toUpperCase()]);
//       setNewTag('');
//     }
//   };

//   const handleRemoveTag = (tagToRemove: string) => {
//     setTags(tags.filter(t => t !== tagToRemove));
//   };

//   const handleAddAdvantage = () => {
//     if (newAdvantage && !advantages.includes(newAdvantage)) {
//       setAdvantages([...advantages, newAdvantage]);
//       setNewAdvantage('');
//     }
//   };

//   const handleRemoveAdvantage = (idx: number) => {
//     setAdvantages(advantages.filter((_, i) => i !== idx));
//   };

//   const handleAddConsideration = () => {
//     if (newConsideration && !considerations.includes(newConsideration)) {
//       setConsiderations([...considerations, newConsideration]);
//       setNewConsideration('');
//     }
//   };

//   const handleRemoveConsideration = (idx: number) => {
//     setConsiderations(considerations.filter((_, i) => i !== idx));
//   };

//   const handleAddFeature = () => {
//     if (newFeature && !features.includes(newFeature)) {
//       setFeatures([...features, newFeature]);
//       setNewFeature('');
//     }
//   };

//   const handleRemoveFeature = (idx: number) => {
//     setFeatures(features.filter((_, i) => i !== idx));
//   };

//   const handleAddSpec = () => {
//     if (newSpecProp && newSpecVal) {
//       setSpecs([...specs, { property: newSpecProp, value: newSpecVal }]);
//       setNewSpecProp('');
//       setNewSpecVal('');
//     }
//   };

//   const handleRemoveSpec = (idx: number) => {
//     setSpecs(specs.filter((_, i) => i !== idx));
//   };

//   const handlePublish = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setPublishStatus('loading');

//     // Parse technical specifications to dynamic Json
//     const mappedSpecs: Record<string, string> = {};
//     specs.forEach(s => {
//       mappedSpecs[s.property] = s.value;
//     });

//     const newProd = {
//       title,
//       price: parseFloat(price) || 0,
//       originalPrice: (parseFloat(price) || 0) + 120, // default mark discount
//       category,
//       shortDescription: shortDescription || 'Premium tech device handpicked for quality performance.',
//       seoDescription: seoDescription || `${title} premium choice. Available now.`,
//       tags: tags.length > 0 ? tags : ['PREMIUM CHOICE'],
//       advantages: advantages.length > 0 ? advantages : ['Outstanding built quality'],
//       considerations: considerations.length > 0 ? considerations : ['Premium price tier'],
//       specifications: mappedSpecs,
//       amazonLink: amazonUrl || 'https://www.amazon.com',
//       images: galleryImages.length > 0 ? galleryImages : [],
//       featuredImageAlt: `High fidelity unboxing shot of ${title}`,
//       inStock: true,
//       rating: 4.8,
//       reviewsCount: 1
//     };

//     try {
//       await addProduct(newProd);
//       setPublishStatus('success');
//       setTimeout(() => {
//         router.push('/admin');
//       }, 600);
//     } catch (err) {
//       setPublishStatus('idle');
//     }
//   };

//   return (
//     <div className="flex flex-col gap-8 w-full text-on-surface dark:text-white pb-12 transition-all">
//       {/* Header */}
//       <div>
//         <h1 className="text-display-lg font-bold tracking-tight">AI Add Product</h1>
//         <p className="text-on-surface-variant dark:text-zinc-400 mt-1">
//           Publish premium affiliate products easily. Ingest specifications manually, then trigger Aether Gemini AI to craft high-converting copy!
//         </p>
//       </div>

//       {/* Dynamic Master Generator Panel */}
//       <section className="glass-card rounded-2xl p-8 border border-outline-variant/10 dark:border-white/5 bg-surface dark:bg-white/5 shadow-md">
//         <div className="mb-6">
//           <h2 className="text-headline-md font-bold text-primary dark:text-primary-fixed-dim flex items-center gap-2">
//             <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>offline_bolt</span>
//             Aether AI Console
//           </h2>
//           <p className="text-on-surface-variant dark:text-zinc-400 mt-1">
//             Complete Step 1 (Upload Main Image), Step 2 (Amazon link), and Step 3 (Title & Category) below, then click to generate high-fidelity draft contents.
//           </p>
//         </div>
//         <div className="flex gap-4">
//           <button
//             type="button"
//             onClick={() => generateAIContent('all')}
//             disabled={aiGenerating}
//             className="amazon-btn w-full md:w-auto px-8 py-4 rounded-xl font-bold text-on-secondary-fixed flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
//           >
//             <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
//               auto_awesome
//             </span>
//             {aiGenerating ? 'AI IS THINKING...' : 'Generate with AI (Full Draft)'}
//           </button>
          
//           <label className="flex items-center gap-2 text-on-surface-variant font-label-caps cursor-pointer hover:text-primary dark:hover:text-primary-fixed-dim transition-colors">
//             <input 
//               type="checkbox" 
//               className="w-4 h-4 rounded text-primary focus:ring-primary accent-primary" 
//               checked={generateImages}
//               onChange={(e) => setGenerateImages(e.target.checked)}
//             />
//             Generate AI Gallery Images
//           </label>
//         </div>

//         {/* AI Ingestive Progress bar */}
//         {aiGenerating && (
//           <div className="mt-8 space-y-4">
//             <div className="flex items-center justify-between text-label-caps mb-2">
//               <span className="flex items-center gap-2 text-primary dark:text-primary-fixed-dim">
//                 <span className="material-symbols-outlined animate-spin">sync</span>
//                 Aether Gemini AI is crafting professional copywriting assets...
//               </span>
//               <span className="font-bold">{aiProgress}%</span>
//             </div>
//             <div className="w-full h-1.5 bg-surface-container-highest dark:bg-white/10 rounded-full overflow-hidden">
//               <div
//                 className="h-full bg-primary dark:bg-primary-fixed-dim transition-all duration-300"
//                 style={{ width: `${aiProgress}%` }}
//               ></div>
//             </div>
//           </div>
//         )}
//       </section>

//       {/* Main Editor Grid */}
//       <form onSubmit={handlePublish} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//         {/* Left Form: Fields */}
//         <div className="lg:col-span-2 space-y-6">
//           <div className="glass-card border border-outline-variant/10 dark:border-white/5 rounded-2xl p-8 bg-surface dark:bg-white/5">
//             <h3 className="text-headline-md font-bold mb-6 border-b border-outline-variant/10 dark:border-white/5 pb-4">
//               Step 3: Basic Storefront Fields
//             </h3>

//             <div className="space-y-6">
//               {/* Product Title */}
//               <div className="space-y-2">
//                 <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-zinc-400">
//                   Product Title *
//                 </label>
//                 <input
//                   className="w-full border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-low dark:bg-zinc-900est/50 dark:bg-zinc-900 focus:outline-none focus:ring-1 focus:ring-primary text-on-surface dark:text-white font-body-md"
//                   placeholder="e.g. Aether Headphones Pro 2026"
//                   type="text"
//                   value={title}
//                   onChange={(e) => setTitle(e.target.value)}
//                   required
//                 />
//               </div>

//               {/* Price & Brand Grid */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div className="space-y-2">
//                   <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-zinc-400">
//                     Price ($) *
//                   </label>
//                   <input
//                     className="w-full border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-low dark:bg-zinc-900est/50 dark:bg-zinc-900 focus:outline-none focus:ring-1 focus:ring-primary text-on-surface dark:text-white font-body-md"
//                     placeholder="e.g. 299"
//                     type="number"
//                     value={price}
//                     onChange={(e) => setPrice(e.target.value)}
//                     required
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-zinc-400">
//                     Brand (Optional)
//                   </label>
//                   <input
//                     className="w-full border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-low dark:bg-zinc-900est/50 dark:bg-zinc-900 focus:outline-none focus:ring-1 focus:ring-primary text-on-surface dark:text-white font-body-md"
//                     placeholder="e.g. Aether"
//                     type="text"
//                     value={brand}
//                     onChange={(e) => setBrand(e.target.value)}
//                   />
//                 </div>
//               </div>

//               {/* Category */}
//               <div className="space-y-2">
//                 <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-zinc-400">
//                   Storefront Category *
//                 </label>
//                 <select
//                   className="w-full border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-low dark:bg-zinc-900est dark:bg-zinc-900 focus:outline-none text-on-surface dark:text-white font-body-md cursor-pointer"
//                   value={category}
//                   onChange={(e) => setCategory(e.target.value)}
//                 >
//                   {categories.filter(c => c.id !== 'all').map(c => (
//                     <option key={c.id} value={c.id}>
//                       {c.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>
//           </div>

//           {/* AI Drafting Sections */}
//           <div className="glass-card border border-outline-variant/10 dark:border-white/5 rounded-2xl p-8 bg-surface dark:bg-white/5 space-y-8">
//             <div className="flex justify-between items-center mb-4 border-b border-outline-variant/10 dark:border-white/5 pb-4">
//               <h3 className="text-headline-md font-bold flex items-center gap-2">
//                 <span className="material-symbols-outlined text-emerald-500">auto_awesome</span>
//                 Step 5: AI-Generated Draft Copy
//               </h3>
//               <div className="flex gap-2">
//                 <button
//                   type="button"
//                   onClick={() => generateAIContent('desc')}
//                   className="px-3 py-1.5 border border-primary/20 hover:bg-primary/5 text-[11px] font-bold tracking-wider font-label-caps rounded text-primary dark:text-primary-fixed-dim"
//                 >
//                   Regenerate Desc
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => generateAIContent('pros')}
//                   className="px-3 py-1.5 border border-primary/20 hover:bg-primary/5 text-[11px] font-bold tracking-wider font-label-caps rounded text-primary dark:text-primary-fixed-dim"
//                 >
//                   Regenerate Pros/Cons
//                 </button>
//               </div>
//             </div>

//             {/* Product short description */}
//             <div className="space-y-2">
//               <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-zinc-400">
//                 Product short description (AI Generated & Editable)
//               </label>
//               <textarea
//                 className="w-full border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-low dark:bg-zinc-900est/50 dark:bg-zinc-900 focus:outline-none focus:ring-1 focus:ring-primary text-on-surface dark:text-white font-body-md"
//                 rows={3}
//                 placeholder="AI will generate a premium product summary copy..."
//                 value={shortDescription}
//                 onChange={(e) => setShortDescription(e.target.value)}
//               />
//             </div>

//             {/* Features list */}
//             <div className="space-y-4">
//               <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-zinc-400 block">
//                 Highlighted Features
//               </label>
//               <div className="space-y-2">
//                 {features.map((feature, idx) => (
//                   <div key={idx} className="flex gap-2">
//                     <input
//                       className="flex-grow border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-low dark:bg-zinc-900est/50 dark:bg-zinc-900 focus:outline-none text-on-surface dark:text-white font-body-md"
//                       type="text"
//                       value={feature}
//                       onChange={(e) => {
//                         const updated = [...features];
//                         updated[idx] = e.target.value;
//                         setFeatures(updated);
//                       }}
//                     />
//                     <button
//                       type="button"
//                       onClick={() => handleRemoveFeature(idx)}
//                       className="p-3 text-error hover:bg-error-container/10 rounded-lg cursor-pointer"
//                     >
//                       <span className="material-symbols-outlined">delete</span>
//                     </button>
//                   </div>
//                 ))}
//               </div>
//               <div className="flex gap-2 pt-1">
//                 <input
//                   className="flex-grow border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-low dark:bg-zinc-900est/50 dark:bg-zinc-900 focus:outline-none text-on-surface dark:text-white font-body-md"
//                   placeholder="Insert highlight feature..."
//                   value={newFeature}
//                   onChange={(e) => setNewFeature(e.target.value)}
//                 />
//                 <button
//                   type="button"
//                   onClick={handleAddFeature}
//                   className="px-4 py-3 bg-primary/10 dark:bg-primary-fixed-dim/10 text-primary dark:text-primary-fixed-dim font-bold rounded-lg cursor-pointer animate-all"
//                 >
//                   Add
//                 </button>
//               </div>
//             </div>

//             {/* Pros list */}
//             <div className="space-y-4 border-t border-outline-variant/10 dark:border-white/5 pt-6">
//               <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-zinc-400 block">
//                 Pros & Advantages
//               </label>
//               <div className="space-y-2">
//                 {advantages.map((adv, idx) => (
//                   <div key={idx} className="flex gap-2">
//                     <input
//                       className="flex-grow border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-low dark:bg-zinc-900est/50 dark:bg-zinc-900 focus:outline-none text-on-surface dark:text-white font-body-md"
//                       type="text"
//                       value={adv}
//                       onChange={(e) => {
//                         const updated = [...advantages];
//                         updated[idx] = e.target.value;
//                         setAdvantages(updated);
//                       }}
//                     />
//                     <button
//                       type="button"
//                       onClick={() => handleRemoveAdvantage(idx)}
//                       className="p-3 text-error hover:bg-error-container/10 rounded-lg cursor-pointer"
//                     >
//                       <span className="material-symbols-outlined">delete</span>
//                     </button>
//                   </div>
//                 ))}
//               </div>
//               <div className="flex gap-2 pt-1">
//                 <input
//                   className="flex-grow border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-low dark:bg-zinc-900est/50 dark:bg-zinc-900 focus:outline-none text-on-surface dark:text-white font-body-md"
//                   placeholder="Insert advantage..."
//                   value={newAdvantage}
//                   onChange={(e) => setNewAdvantage(e.target.value)}
//                 />
//                 <button
//                   type="button"
//                   onClick={handleAddAdvantage}
//                   className="px-4 py-3 bg-primary/10 dark:bg-primary-fixed-dim/10 text-primary dark:text-primary-fixed-dim font-bold rounded-lg cursor-pointer"
//                 >
//                   Add
//                 </button>
//               </div>
//             </div>

//             {/* Cons list */}
//             <div className="space-y-4">
//               <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-zinc-400 block">
//                 Cons & Considerations
//               </label>
//               <div className="space-y-2">
//                 {considerations.map((con, idx) => (
//                   <div key={idx} className="flex gap-2">
//                     <input
//                       className="flex-grow border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-low dark:bg-zinc-900est/50 dark:bg-zinc-900 focus:outline-none text-on-surface dark:text-white font-body-md"
//                       type="text"
//                       value={con}
//                       onChange={(e) => {
//                         const updated = [...considerations];
//                         updated[idx] = e.target.value;
//                         setConsiderations(updated);
//                       }}
//                     />
//                     <button
//                       type="button"
//                       onClick={() => handleRemoveConsideration(idx)}
//                       className="p-3 text-error hover:bg-error-container/10 rounded-lg cursor-pointer"
//                     >
//                       <span className="material-symbols-outlined">delete</span>
//                     </button>
//                   </div>
//                 ))}
//               </div>
//               <div className="flex gap-2 pt-1">
//                 <input
//                   className="flex-grow border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-low dark:bg-zinc-900est/50 dark:bg-zinc-900 focus:outline-none text-on-surface dark:text-white font-body-md"
//                   placeholder="Insert consideration..."
//                   value={newConsideration}
//                   onChange={(e) => setNewConsideration(e.target.value)}
//                 />
//                 <button
//                   type="button"
//                   onClick={handleAddConsideration}
//                   className="px-4 py-3 bg-primary/10 dark:bg-primary-fixed-dim/10 text-primary dark:text-primary-fixed-dim font-bold rounded-lg cursor-pointer"
//                 >
//                   Add
//                 </button>
//               </div>
//             </div>

//             {/* Specs Table */}
//             <div className="space-y-4 border-t border-outline-variant/10 dark:border-white/5 pt-6">
//               <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-zinc-400 block">
//                 Technical Specifications (Step 3 Optional Manual Specs)
//               </label>
//               <div className="overflow-hidden border border-outline-variant/10 dark:border-white/5 rounded-xl bg-surface-container-low dark:bg-white/5">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-on-surface/5 dark:bg-white/5 border-b border-outline-variant/10 dark:border-white/5">
//                     <tr className="text-[11px] font-label-caps text-on-surface-variant dark:text-zinc-400 uppercase tracking-wider">
//                       <th className="p-3 pl-6">Property</th>
//                       <th className="p-3">Value</th>
//                       <th className="p-3 text-right pr-6">Action</th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-outline-variant/10 dark:divide-white/5">
//                     {specs.map((spec, idx) => (
//                       <tr key={idx}>
//                         <td className="p-3 pl-6 font-semibold text-on-surface-variant dark:text-zinc-400">{spec.property}</td>
//                         <td className="p-3">
//                           <input
//                             className="w-full bg-transparent border-none focus:ring-0 p-0 text-body-md text-on-surface dark:text-white"
//                             value={spec.value}
//                             onChange={(e) => {
//                               const updated = [...specs];
//                               updated[idx].value = e.target.value;
//                               setSpecs(updated);
//                             }}
//                           />
//                         </td>
//                         <td className="p-3 text-right pr-6">
//                           <button
//                             type="button"
//                             onClick={() => handleRemoveSpec(idx)}
//                             className="text-error hover:bg-error-container/10 p-2 rounded-lg cursor-pointer inline-flex items-center"
//                           >
//                             <span className="material-symbols-outlined text-[18px]">delete</span>
//                           </button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>

//               <div className="flex gap-2 pt-2">
//                 <input
//                   className="w-1/3 border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-low dark:bg-zinc-900est/50 dark:bg-zinc-900 focus:outline-none text-on-surface dark:text-white font-body-md"
//                   placeholder="Property name (e.g. Color)"
//                   value={newSpecProp}
//                   onChange={(e) => setNewSpecProp(e.target.value)}
//                 />
//                 <input
//                   className="flex-grow border border-outline-variant/30 dark:border-white/10 rounded-lg p-3 bg-surface-container-low dark:bg-zinc-900est/50 dark:bg-zinc-900 focus:outline-none text-on-surface dark:text-white font-body-md"
//                   placeholder="Value (e.g. Jet Black)"
//                   value={newSpecVal}
//                   onChange={(e) => setNewSpecVal(e.target.value)}
//                 />
//                 <button
//                   type="button"
//                   onClick={handleAddSpec}
//                   className="px-4 py-3 bg-primary/10 dark:bg-primary-fixed-dim/10 text-primary dark:text-primary-fixed-dim font-bold rounded-lg cursor-pointer"
//                 >
//                   Add
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Right Sidebar form column */}
//         <div className="lg:col-span-1 space-y-6">
//           {/* Step 1 Main image upload url */}
//           <div className="glass-card border border-outline-variant/10 dark:border-white/5 rounded-2xl p-6 bg-surface dark:bg-white/5 space-y-4">
//             <h4 className="font-label-caps text-label-caps text-on-surface-variant dark:text-zinc-400 uppercase tracking-widest border-b border-outline-variant/10 dark:border-white/5 pb-2">
//               Step 1: Main Image Link
//             </h4>
            
//             {/* Main image display */}
//             <div className="aspect-square rounded-xl overflow-hidden border border-outline-variant/20 bg-surface-container dark:bg-white/5 flex items-center justify-center relative">
//               {imageLoading && (
//                 <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface-container dark:bg-white/5 z-10 gap-2">
//                   <span className="material-symbols-outlined animate-spin text-[40px] text-primary dark:text-primary-fixed-dim">sync</span>
//                   <span className="text-[11px] text-on-surface-variant font-label-caps">AI generating images...</span>
//                 </div>
//               )}
//               {!imageLoading && imageUploading && (
//                 <div className="absolute bottom-2 left-0 right-0 flex items-center justify-center gap-1.5 z-10 bg-black/30 py-1 rounded-b-xl">
//                   <span className="material-symbols-outlined animate-spin text-[13px] text-white">cloud_upload</span>
//                   <span className="text-[10px] text-white font-label-caps">Saving to Cloudinary...</span>
//                 </div>
//               )}
//               {galleryImages.length > 0 ? (
//                 <img
//                   src={galleryImages[selectedGalleryIdx]}
//                   alt="Product preview"
//                   className={`w-full h-full object-contain transition-opacity duration-500 ${imageLoading ? 'opacity-0' : 'opacity-100'}`}
//                   referrerPolicy="no-referrer"
//                   crossOrigin="anonymous"
//                   onLoad={() => setImageLoading(false)}
//                   onError={() => setImageLoading(false)}
//                 />
//               ) : (
//                 <span className="material-symbols-outlined text-[64px] text-outline-variant">image</span>
//               )}
//             </div>

//             {/* Thumbnail gallery strip */}
//             {galleryImages.length > 1 && (
//               <div className="flex gap-2 overflow-x-auto py-1">
//                 {galleryImages.map((img, i) => (
//                   <button
//                     key={i}
//                     type="button"
//                     onClick={() => { setSelectedGalleryIdx(i); setImageLoading(true); }}
//                     className={`flex-shrink-0 w-[58px] h-[58px] rounded-lg overflow-hidden border-2 transition-all duration-200 ${
//                       selectedGalleryIdx === i
//                         ? 'border-primary dark:border-primary-fixed-dim scale-105 shadow-lg'
//                         : 'border-transparent opacity-50 hover:opacity-90'
//                     }`}
//                   >
//                     <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" crossOrigin="anonymous" />
//                   </button>
//                 ))}
//               </div>
//             )}

//             <div className="space-y-2">
//               <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-zinc-400 text-[10px]">
//                 Main Image URL ({galleryImages.length > 0 ? `${galleryImages.length} images in gallery` : 'no images yet'})
//               </label>
//               <input
//                 className="w-full border border-outline-variant/30 dark:border-white/10 rounded-lg p-2.5 bg-surface-container-low dark:bg-zinc-900est/50 dark:bg-zinc-900 focus:outline-none text-[12px] text-on-surface dark:text-white"
//                 placeholder="Paste product image URL or generate with AI above..."
//                 type="text"
//                 value={galleryImages[0] || ''}
//                 onChange={(e) => {
//                   const updated = [...galleryImages];
//                   if (updated.length === 0) updated.push(e.target.value);
//                   else updated[0] = e.target.value;
//                   setGalleryImages(updated);
//                 }}
//               />
//             </div>

//             {/* Upload Buttons */}
//             <div className="flex gap-2 w-full pt-1">
//               <label className="flex-1 text-center py-2 border border-outline-variant/30 hover:border-primary text-on-surface-variant hover:text-primary rounded-lg text-[11px] font-bold font-label-caps cursor-pointer transition-colors flex items-center justify-center gap-1">
//                 <span className="material-symbols-outlined text-[16px]">upload_file</span>
//                 Upload PC Images
//                 <input 
//                   type="file" 
//                   accept="image/*" 
//                   multiple 
//                   className="hidden" 
//                   onChange={handleLocalFileUpload}
//                   disabled={imageUploading}
//                 />
//               </label>
//               <button
//                 type="button"
//                 onClick={() => setGalleryImages([])}
//                 className="px-4 py-2 text-error bg-error-container/10 hover:bg-error-container/20 rounded-lg text-[11px] font-bold font-label-caps transition-colors"
//               >
//                 Clear
//               </button>
//             </div>
//           </div>

//           {/* Step 2 Affiliate links */}
//           <div className="glass-card border border-outline-variant/10 dark:border-white/5 rounded-2xl p-6 bg-surface dark:bg-white/5 space-y-4">
//             <h4 className="font-label-caps text-label-caps text-on-surface-variant dark:text-zinc-400 uppercase tracking-widest border-b border-outline-variant/10 dark:border-white/5 pb-2">
//               Step 2: Amazon Affiliate Link
//             </h4>
//             <div className="space-y-2">
//               <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-zinc-400 text-[10px]">
//                 Amazon Direct URL *
//               </label>
//               <input
//                 className="w-full border border-outline-variant/30 dark:border-white/10 rounded-lg p-2.5 bg-surface-container-low dark:bg-zinc-900est/50 dark:bg-zinc-900 focus:outline-none text-[12px] text-on-surface dark:text-white"
//                 placeholder="https://www.amazon.com/dp/..."
//                 type="text"
//                 value={amazonUrl}
//                 onChange={(e) => setAmazonUrl(e.target.value)}
//                 required
//               />
//             </div>
//           </div>

//           {/* SEO keywords & SEO description generated */}
//           <div className="glass-card border border-outline-variant/10 dark:border-white/5 rounded-2xl p-6 bg-surface dark:bg-white/5 space-y-4">
//             <div className="flex justify-between items-center border-b border-outline-variant/10 dark:border-white/5 pb-2">
//               <h4 className="font-label-caps text-label-caps text-on-surface-variant dark:text-zinc-400 uppercase tracking-widest">
//                 Step 5: AI SEO Meta Settings
//               </h4>
//               <button
//                 type="button"
//                 onClick={() => generateAIContent('seo')}
//                 className="text-primary dark:text-primary-fixed-dim text-[11px] font-bold font-label-caps hover:underline cursor-pointer"
//               >
//                 Regen
//               </button>
//             </div>

//             <div className="space-y-2">
//               <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-zinc-400 text-[10px]">
//                 SEO Meta Description
//               </label>
//               <textarea
//                 className="w-full border border-outline-variant/30 dark:border-white/10 rounded-lg p-2 bg-surface-container-low dark:bg-zinc-900est/50 dark:bg-zinc-900 focus:outline-none text-[12px] text-on-surface dark:text-white"
//                 rows={2}
//                 placeholder="SEO meta description..."
//                 value={seoDescription}
//                 onChange={(e) => setSeoDescription(e.target.value)}
//               />
//             </div>

//             <div className="space-y-2">
//               <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-zinc-400 text-[10px]">
//                 Keywords (Tags)
//               </label>
//               <div className="flex flex-wrap gap-1.5">
//                 {tags.map((tag, idx) => (
//                   <span
//                     key={idx}
//                     className="bg-primary/10 dark:bg-primary-fixed-dim/10 text-primary dark:text-primary-fixed-dim rounded-md px-2 py-0.5 text-label-caps text-[9px] flex items-center gap-1 font-bold uppercase tracking-wide"
//                   >
//                     {tag}
//                     <button
//                       type="button"
//                       onClick={() => handleRemoveTag(tag)}
//                       className="hover:opacity-75 cursor-pointer flex items-center"
//                     >
//                       <span className="material-symbols-outlined text-[10px]">close</span>
//                     </button>
//                   </span>
//                 ))}
//               </div>
//               <div className="flex gap-2 pt-1">
//                 <input
//                   className="flex-grow border border-outline-variant/30 dark:border-white/10 rounded-lg p-1.5 bg-surface-container-low dark:bg-zinc-900est/50 dark:bg-zinc-900 focus:outline-none text-[12px] text-on-surface dark:text-white"
//                   placeholder="e.g. 120HZ"
//                   value={newTag}
//                   onChange={(e) => setNewTag(e.target.value)}
//                 />
//                 <button
//                   type="button"
//                   onClick={handleAddTag}
//                   className="px-2.5 py-1.5 bg-primary/10 dark:bg-primary-fixed-dim/10 text-primary dark:text-primary-fixed-dim font-bold rounded text-[11px] cursor-pointer"
//                 >
//                   Add
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Action Trigger Panels */}
//           <div className="space-y-3">
//             <button
//               type="submit"
//               disabled={publishStatus === 'loading'}
//               className="w-full py-4 bg-primary text-on-primary font-bold rounded-xl shadow-lg hover:bg-primary/95 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 disabled:opacity-50"
//             >
//               {publishStatus === 'loading' ? (
//                 <>
//                   <span className="material-symbols-outlined animate-spin text-[20px]">sync</span>
//                   PUBLISHING TO NEON DB...
//                 </>
//               ) : publishStatus === 'success' ? (
//                 <>
//                   <span className="material-symbols-outlined text-[20px]">check_circle</span>
//                   PUBLISHED SUCCESSFULLY!
//                 </>
//               ) : (
//                 <>
//                   <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
//                     save
//                   </span>
//                   Step 7: Publish to Catalog
//                 </>
//               )}
//             </button>
//           </div>
//         </div>
//       </form>
//     </div>
//   );
// }
"use client";

import React, { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';

interface SpecRow { property: string; value: string; }

/* ─────────────────────────────────────────────
   IMAGE ENGINE — Ultra-high-quality prompts
   Uses Lexica-style photography prompts with
   controlled lighting, depth, and composition
───────────────────────────────────────────── */
function buildImagePrompts(title: string, category: string): { label: string; url: string }[] {
  const t = title.toLowerCase();
  const c = category.toLowerCase();
  const BASE = 'https://image.pollinations.ai/prompt/';
  const PARAMS = '?width=1024&height=1024&nologo=1&enhance=true&model=flux';
  const seed = title.split('').reduce((a, ch) => a + ch.charCodeAt(0), 0);

  // Shared photographic quality suffix — this is the key to better images
  const Q = 'shot on Sony A7R V 85mm f1.4, studio three-point lighting, ultra sharp, 8K resolution, commercial product photography, pure white seamless background, photorealistic, professional retouching, hyperdetailed';

  type Angle = { label: string; prompt: string };

  const sets: Record<string, Angle[]> = {
    laptop: [
      { label: 'Open Front',       prompt: `${title} laptop open 45 degree angle showing screen and keyboard illuminated, ${Q}` },
      { label: 'Closed Side',      prompt: `${title} laptop closed slim profile left side view showing ports and hinge, ${Q}` },
      { label: 'Keyboard Detail',  prompt: `${title} laptop keyboard trackpad top-down macro close-up, shallow depth of field, ${Q}` },
      { label: 'Screen Close-up',  prompt: `${title} laptop display bezels thin screen glowing, ${Q}` },
      { label: 'Lifestyle',        prompt: `${title} laptop open on minimalist white desk with coffee cup and notebook, natural window light, lifestyle shot` },
    ],
    gpu: [
      { label: 'Front Fans',       prompt: `${title} graphics card front view triple fan cooler heatsink fins detail, ${Q}` },
      { label: 'Side PCB',         prompt: `${title} GPU side profile PCB circuit board components, ${Q}` },
      { label: 'Backplate',        prompt: `${title} GPU backplate metal brushed aluminum logo, ${Q}` },
      { label: 'IO Ports',         prompt: `${title} GPU display output ports HDMI DisplayPort rear IO, ${Q}` },
      { label: 'In PC Build',      prompt: `${title} graphics card installed in high-end gaming PC mid-tower tempered glass RGB lighting, ${Q}` },
    ],
    cpu: [
      { label: 'Retail Box',       prompt: `${title} processor retail box packaging front facing, ${Q}` },
      { label: 'IHS Top',          prompt: `${title} CPU top view integrated heat spreader metal, ${Q}` },
      { label: 'Contact Pins',     prompt: `${title} processor LGA contact pins gold macro close-up extreme detail, ${Q}` },
      { label: 'In Socket',        prompt: `${title} CPU installed in motherboard socket AM5 LGA1851, ${Q}` },
      { label: 'With Cooler',      prompt: `${title} processor with premium AIO liquid cooler installed gaming desktop, ${Q}` },
    ],
    phone: [
      { label: 'Front Screen',     prompt: `${title} smartphone front screen AMOLED display home screen showing, ${Q}` },
      { label: 'Back Camera',      prompt: `${title} smartphone back camera module array close-up, ${Q}` },
      { label: 'Side Profile',     prompt: `${title} smartphone side profile ultra slim anodized aluminum frame, ${Q}` },
      { label: 'Both Sides',       prompt: `${title} smartphone front and back view simultaneously floating diagonal, ${Q}` },
      { label: 'Unboxing',         prompt: `${title} retail packaging box with phone partially removed, unboxing shot, ${Q}` },
    ],
    headphones: [
      { label: 'Front Hero',       prompt: `${title} headphones front hero shot floating, ${Q}` },
      { label: 'Ear Cup Detail',   prompt: `${title} headphone ear cup driver mesh close-up macro, ${Q}` },
      { label: 'Folded',           prompt: `${title} headphones folded compact travel position, ${Q}` },
      { label: 'Headband',         prompt: `${title} headphones headband cushion padding top view, ${Q}` },
      { label: 'With Case',        prompt: `${title} headphones with included carrying case accessories flat lay, ${Q}` },
    ],
    earbuds: [
      { label: 'In Case',          prompt: `${title} earbuds inside open charging case angled, ${Q}` },
      { label: 'Both Buds',        prompt: `${title} earbuds pair floating symmetrical front view, ${Q}` },
      { label: 'Case Closed',      prompt: `${title} earbuds charging case closed front, ${Q}` },
      { label: 'Bud Detail',       prompt: `${title} single earbud close-up speaker mesh nozzle tip, ${Q}` },
      { label: 'Lifestyle',        prompt: `${title} earbuds worn by person walking in city lifestyle shot, natural light` },
    ],
    monitor: [
      { label: 'Front On',         prompt: `${title} monitor front view ultra-thin bezel IPS display glowing, ${Q}` },
      { label: 'Side Profile',     prompt: `${title} monitor side profile arm stand ultra slim panel, ${Q}` },
      { label: 'Rear IO',          prompt: `${title} monitor rear panel HDMI DisplayPort USB inputs, ${Q}` },
      { label: 'Stand Detail',     prompt: `${title} monitor ergonomic stand height adjust base detail, ${Q}` },
      { label: 'On Desk',          prompt: `${title} monitor on white clean desk setup dual monitor lifestyle, natural light` },
    ],
    ssd: [
      { label: 'M.2 Top',          prompt: `${title} M.2 NVMe SSD top view circuit board NAND chips, ${Q}` },
      { label: 'Heatsink',         prompt: `${title} SSD with heatsink aluminum fins RGB lighting, ${Q}` },
      { label: 'In Motherboard',   prompt: `${title} SSD installed in M.2 slot on motherboard, ${Q}` },
      { label: 'Box Packaging',    prompt: `${title} SSD retail packaging box front, ${Q}` },
      { label: 'Bare PCB',         prompt: `${title} M.2 SSD bare PCB controller chip close-up macro, ${Q}` },
    ],
    ram: [
      { label: 'Single Stick',     prompt: `${title} RAM DDR5 single stick upright, ${Q}` },
      { label: 'RGB Glow',         prompt: `${title} RAM module RGB lighting glow close-up, dark background dramatic lighting` },
      { label: 'Dual Kit',         prompt: `${title} RAM dual channel kit two sticks side by side, ${Q}` },
      { label: 'In Motherboard',   prompt: `${title} RAM installed in motherboard DIMM slots, ${Q}` },
      { label: 'Heatspreader',     prompt: `${title} RAM heatspreader aluminum detail close-up, ${Q}` },
    ],
    smartwatch: [
      { label: 'Face On',          prompt: `${title} smartwatch face front showing watch face display, ${Q}` },
      { label: 'Side Crown',       prompt: `${title} smartwatch side profile showing digital crown buttons, ${Q}` },
      { label: 'Health Sensors',   prompt: `${title} smartwatch back health sensor array close-up, ${Q}` },
      { label: 'On Wrist',         prompt: `${title} smartwatch on wrist lifestyle shot, natural light warm tones` },
      { label: 'With Band',        prompt: `${title} smartwatch with multiple interchangeable bands flat lay, ${Q}` },
    ],
    speaker: [
      { label: 'Front Driver',     prompt: `${title} speaker front driver grille woofer tweeter, ${Q}` },
      { label: 'Side Profile',     prompt: `${title} speaker side profile enclosure design, ${Q}` },
      { label: 'Rear Ports',       prompt: `${title} speaker rear port inputs binding posts, ${Q}` },
      { label: 'Pair',             prompt: `${title} speaker pair stereo setup, ${Q}` },
      { label: 'Lifestyle',        prompt: `${title} speaker on living room shelf lifestyle setup, warm ambient light` },
    ],
    keyboard: [
      { label: 'Top Down',         prompt: `${title} keyboard top-down overhead shot keycaps legends, ${Q}` },
      { label: 'Angle Hero',       prompt: `${title} mechanical keyboard 45 degree angle hero shot, ${Q}` },
      { label: 'Switch Detail',    prompt: `${title} keyboard switches close-up stem housing macro, ${Q}` },
      { label: 'RGB',              prompt: `${title} keyboard RGB backlighting per-key lighting dark background` },
      { label: 'On Desk',          prompt: `${title} keyboard on clean minimal desk setup with mouse, lifestyle shot` },
    ],
    mouse: [
      { label: 'Side Profile',     prompt: `${title} gaming mouse side profile ergonomic shape buttons, ${Q}` },
      { label: 'Top Down',         prompt: `${title} mouse top-down overhead view, ${Q}` },
      { label: 'Sensor Detail',    prompt: `${title} mouse bottom sensor skates PTFE feet detail, ${Q}` },
      { label: 'RGB',              prompt: `${title} gaming mouse RGB logo lighting dark dramatic background` },
      { label: 'In Hand',          prompt: `${title} mouse held in hand grip style lifestyle shot, neutral background` },
    ],
    tablet: [
      { label: 'Front Screen',     prompt: `${title} tablet front face display screen showing home, ${Q}` },
      { label: 'With Keyboard',    prompt: `${title} tablet with keyboard folio case open laptop mode, ${Q}` },
      { label: 'Side Slim',        prompt: `${title} tablet side profile slim chassis pencil attached, ${Q}` },
      { label: 'Rear Camera',      prompt: `${title} tablet rear camera module back glass, ${Q}` },
      { label: 'Lifestyle',        prompt: `${title} tablet on desk with stylus pen lifestyle creative shoot` },
    ],
    camera: [
      { label: 'Front Lens',       prompt: `${title} camera front lens mount body front view, ${Q}` },
      { label: 'Top Controls',     prompt: `${title} camera top dial controls viewfinder, ${Q}` },
      { label: 'Side Grip',        prompt: `${title} camera right side grip buttons ports, ${Q}` },
      { label: 'With Lens',        prompt: `${title} camera with zoom lens attached 45 degree, ${Q}` },
      { label: 'Lifestyle',        prompt: `${title} camera held by photographer street photography lifestyle shot` },
    ],
  };

  // Detect which set to use based on title keywords and category
  const detect = (): string => {
    if (t.includes('laptop') || t.includes('macbook') || t.includes('zenbook') || t.includes('xps') || t.includes('notebook')) return 'laptop';
    if (t.includes('rtx') || t.includes('rx ') || t.includes('gpu') || t.includes('graphics card') || t.includes('geforce') || t.includes('radeon')) return 'gpu';
    if (t.includes('ryzen') || t.includes('core i') || t.includes('core ultra') || t.includes('xeon') || t.includes('threadripper') || t.includes('cpu') || t.includes('processor')) return 'cpu';
    if (t.includes('iphone') || t.includes('galaxy s') || t.includes('pixel ') || t.includes('oneplus') || (t.includes('phone') && !t.includes('headphone'))) return 'phone';
    if (t.includes('airpod') || t.includes('earbuds') || t.includes('wf-') || t.includes('buds')) return 'earbuds';
    if (t.includes('headphone') || t.includes('wh-') || t.includes('wired') || t.includes('over-ear') || t.includes('on-ear')) return 'headphones';
    if (t.includes('monitor') || t.includes('ultrasharp') || t.includes('display') || t.includes('screen')) return 'monitor';
    if (t.includes('nvme') || t.includes('ssd') || t.includes('m.2') || t.includes('storage')) return 'ssd';
    if (t.includes('ddr4') || t.includes('ddr5') || t.includes(' ram') || t.includes('memory') || t.includes('dimm')) return 'ram';
    if (t.includes('watch') || c.includes('watch') || t.includes('band') || t.includes('fitbit')) return 'smartwatch';
    if (t.includes('speaker') || t.includes('soundbar') || t.includes('subwoofer')) return 'speaker';
    if (t.includes('keyboard') || t.includes('keycap') || t.includes('mechanical')) return 'keyboard';
    if (t.includes('mouse') || t.includes('trackball')) return 'mouse';
    if (t.includes('ipad') || t.includes('tab') || t.includes('tablet')) return 'tablet';
    if (t.includes('camera') || t.includes('mirrorless') || t.includes('dslr') || t.includes('gopro')) return 'camera';
    // Category fallback
    if (c.includes('audio')) return 'headphones';
    if (c.includes('laptop') || c.includes('computer')) return 'laptop';
    if (c.includes('phone') || c.includes('mobile')) return 'phone';
    if (c.includes('gaming')) return 'gpu';
    return 'laptop'; // last resort
  };

  const key = detect();
  const angles = sets[key] || sets['laptop'];

  return angles.map((a, i) => ({
    label: a.label,
    url: `${BASE}${encodeURIComponent(a.prompt)}${PARAMS}&seed=${seed + i * 137}`
  }));
}

/* ─────────────────────────────────────────────
   REUSABLE SUB-COMPONENTS
───────────────────────────────────────────── */
function Section({ title, icon, children, action }: { title: string; icon: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-black/[0.07] dark:border-white/[0.07] bg-white dark:bg-white/[0.03] overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-black/[0.06] dark:border-white/[0.06] bg-neutral-50/80 dark:bg-white/[0.02]">
        <div className="flex items-center gap-2.5">
          <span className="material-symbols-outlined text-[18px] text-neutral-400 dark:text-white/30">{icon}</span>
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 dark:text-white/40">{title}</span>
        </div>
        {action}
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

function Field({ label, required, hint, children }: { label: string; required?: boolean; hint?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-1.5">
        <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 dark:text-white/40">
          {label}
        </label>
        {required && <span className="text-[10px] text-red-400 font-bold">*</span>}
        {hint && <span className="text-[10px] text-neutral-400 dark:text-white/25 font-normal normal-case tracking-normal">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

const inputCls = `
  w-full text-sm rounded-xl px-3.5 py-2.5
  bg-neutral-50 dark:bg-white/[0.04]
  border border-black/[0.09] dark:border-white/[0.09]
  text-neutral-900 dark:text-white
  placeholder:text-neutral-400 dark:placeholder:text-white/25
  focus:outline-none focus:ring-2 focus:ring-neutral-900/20 dark:focus:ring-white/20
  focus:border-neutral-900/40 dark:focus:border-white/30
  transition-all duration-150
`;

const addBtnCls = `
  flex-shrink-0 px-4 py-2.5 rounded-xl text-xs font-bold
  bg-neutral-900 dark:bg-white text-white dark:text-neutral-900
  hover:bg-neutral-700 dark:hover:bg-neutral-200
  active:scale-[0.97] transition-all duration-150 cursor-pointer
`;

const removeBtnCls = `
  flex-shrink-0 p-2 rounded-lg
  text-neutral-400 dark:text-white/25
  hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20
  transition-all cursor-pointer
`;

function ListEditor({
  items, onAdd, onRemove, onEdit,
  placeholder, value, onChange
}: {
  items: string[];
  onAdd: () => void;
  onRemove: (i: number) => void;
  onEdit?: (i: number, v: string) => void;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-2">
          {onEdit ? (
            <input
              className={inputCls}
              value={item}
              onChange={e => onEdit(i, e.target.value)}
            />
          ) : (
            <div className="flex-grow text-sm px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.07] text-neutral-700 dark:text-white/70">
              {item}
            </div>
          )}
          <button type="button" onClick={() => onRemove(i)} className={removeBtnCls}>
            <span className="material-symbols-outlined text-[16px]">delete</span>
          </button>
        </div>
      ))}
      <div className="flex gap-2 pt-1">
        <input
          className={inputCls}
          placeholder={placeholder}
          value={value}
          onChange={e => onChange(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), onAdd())}
        />
        <button type="button" onClick={onAdd} className={addBtnCls}>Add</button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */
export default function AIAddProductPage() {
  const router = useRouter();
  const { addProduct, categories } = useApp();

  // Core fields
  const [title, setTitle]         = useState('');
  const [price, setPrice]         = useState('');
  const [category, setCategory]   = useState('audio');
  const [amazonUrl, setAmazonUrl] = useState('');
  const [brand, setBrand]         = useState('');

  // AI + manual content
  const [shortDescription, setShortDescription] = useState('');
  const [seoDescription, setSeoDescription]     = useState('');
  const [tags, setTags]                         = useState<string[]>([]);
  const [advantages, setAdvantages]             = useState<string[]>([]);
  const [considerations, setConsiderations]     = useState<string[]>([]);
  const [features, setFeatures]                 = useState<string[]>([]);
  const [specs, setSpecs]                       = useState<SpecRow[]>([
    { property: 'Connectivity', value: 'Bluetooth 5.3' },
    { property: 'Battery Life', value: 'Up to 30 Hours' },
  ]);

  // Image state — each item has a label and url
  const [gallery, setGallery] = useState<{ label: string; url: string }[]>([]);
  const [activeImg, setActiveImg] = useState(0);
  const [galleryPublicIds, setGalleryPublicIds] = useState<string[]>([]);

  // UI states
  const [aiGenerating, setAiGenerating]     = useState(false);
  const [aiProgress, setAiProgress]         = useState(0);
  const [imageUploading, setImageUploading] = useState(false);
  const [genImages, setGenImages]           = useState(true);
  const [publishStatus, setPublishStatus]   = useState<'idle' | 'loading' | 'success'>('idle');
  const [imgLoadError, setImgLoadError]     = useState<Record<number, boolean>>({});

  // Temp add fields
  const [newTag, setNewTag]                   = useState('');
  const [newAdv, setNewAdv]                   = useState('');
  const [newCon, setNewCon]                   = useState('');
  const [newFeat, setNewFeat]                 = useState('');
  const [newSpecProp, setNewSpecProp]         = useState('');
  const [newSpecVal, setNewSpecVal]           = useState('');
  const [manualImgUrl, setManualImgUrl]       = useState('');
  const [manualImgLabel, setManualImgLabel]   = useState('');

  // JSON Import state
  const [jsonInput, setJsonInput]           = useState('');
  const [jsonImportOpen, setJsonImportOpen] = useState(false);
  const [jsonError, setJsonError]           = useState('');
  const [jsonSuccess, setJsonSuccess]       = useState(false);

  /* ── Image helpers ── */
  const uploadToCloudinary = async (items: { label: string; url: string }[]) => {
    // Delete old
    if (galleryPublicIds.length > 0) {
      await Promise.allSettled(
        galleryPublicIds.map(pid =>
          fetch('/api/upload/delete', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ public_id: pid }),
          })
        )
      );
      setGalleryPublicIds([]);
    }

    setImageUploading(true);
    const results = await Promise.allSettled(
      items.map(item =>
        fetch('/api/upload', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ imageUrl: item.url }),
        }).then(r => r.ok ? r.json() : null)
      )
    );

    const newGallery: { label: string; url: string }[] = [];
    const newIds: string[] = [];
    results.forEach((res, i) => {
      if (res.status === 'fulfilled' && res.value?.secure_url) {
        newGallery.push({ label: items[i].label, url: res.value.secure_url });
        newIds.push(res.value.public_id);
      } else {
        newGallery.push(items[i]); // keep original on failure
      }
    });
    setGallery(newGallery);
    setGalleryPublicIds(newIds);
    setImageUploading(false);
  };

  const handleGenerateImages = () => {
    if (!title) { alert('Enter a product title first.'); return; }
    const prompts = buildImagePrompts(title, category) as { label: string; url: string }[];
    setGallery(prompts);
    setActiveImg(0);
    setImgLoadError({});
    uploadToCloudinary(prompts);
  };

  const handleLocalUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;
    setImageUploading(true);
    const files = Array.from(e.target.files);
    const results = await Promise.all(
      files.map(file => new Promise<{ label: string; url: string } | null>(resolve => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = async () => {
          try {
            const res = await fetch('/api/upload', {
              method: 'POST', headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ imageUrl: reader.result }),
            });
            const data = res.ok ? await res.json() : null;
            resolve(data?.secure_url ? { label: file.name.replace(/\.[^.]+$/, ''), url: data.secure_url } : null);
          } catch { resolve(null); }
        };
        reader.onerror = () => resolve(null);
      }))
    );
    const valid = results.filter(Boolean) as { label: string; url: string }[];
    setGallery(prev => [...prev, ...valid]);
    setImageUploading(false);
  };

  const handleAddManualUrl = () => {
    if (!manualImgUrl.trim()) return;
    setGallery(prev => [...prev, { label: manualImgLabel || `Image ${prev.length + 1}`, url: manualImgUrl.trim() }]);
    setManualImgUrl('');
    setManualImgLabel('');
  };

  const handleRemoveImage = (i: number) => {
    setGallery(prev => prev.filter((_, idx) => idx !== i));
    if (activeImg >= i && activeImg > 0) setActiveImg(prev => prev - 1);
  };

  /* ── JSON Import ── */
  const importFromJSON = () => {
    setJsonError('');
    setJsonSuccess(false);

    if (!jsonInput.trim()) {
      setJsonError('Paste your JSON first.');
      return;
    }

    let data: any;
    try {
      const cleaned = jsonInput
        .trim()
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/```\s*$/i, '')
        .trim();
      data = JSON.parse(cleaned);
    } catch {
      setJsonError('Invalid JSON — check for missing commas, brackets, or quotes.');
      return;
    }

    if (data.shortDescription)  setShortDescription(data.shortDescription);
    if (data.seoDescription)    setSeoDescription(data.seoDescription);
    if (data.estimatedPrice)    setPrice(String(data.estimatedPrice));

    if (data.category) {
      const catMap: Record<string, string> = {
        phones: 'phones', phone: 'phones', mobile: 'phones',
        audio: 'audio', headphones: 'audio', earbuds: 'audio', speaker: 'audio',
        laptops: 'laptops', laptop: 'laptops', notebook: 'laptops',
        gaming: 'gaming', gpu: 'gaming', console: 'gaming',
        wearables: 'wearables', watch: 'wearables', smartwatch: 'wearables',
        monitors: 'monitors', monitor: 'monitors', display: 'monitors',
        storage: 'storage', ssd: 'storage', hdd: 'storage',
        components: 'components', cpu: 'components', ram: 'components',
        accessories: 'accessories',
      };
      const mapped = catMap[data.category.toLowerCase().trim()];
      if (mapped) setCategory(mapped);
    }

    if (Array.isArray(data.tags) && data.tags.length > 0)
      setTags(data.tags.map((t: string) => String(t).toUpperCase().trim()));

    if (Array.isArray(data.features) && data.features.length > 0)
      setFeatures(data.features.map((f: any) => String(f).trim()));

    if (Array.isArray(data.advantages) && data.advantages.length > 0)
      setAdvantages(data.advantages.map((a: any) => String(a).trim()));

    if (Array.isArray(data.considerations) && data.considerations.length > 0)
      setConsiderations(data.considerations.map((c: any) => String(c).trim()));

    if (data.specifications && typeof data.specifications === 'object') {
      const rows: SpecRow[] = Object.entries(data.specifications)
        .filter(([, v]) => {
          const val = String(v).trim();
          return val && !val.toLowerCase().startsWith('unconfirmed');
        })
        .map(([property, value]) => ({
          property: property.trim(),
          value: String(value).trim(),
        }));
      if (rows.length > 0) setSpecs(rows);
    }

    setJsonSuccess(true);
    setJsonInput('');
    setTimeout(() => {
      setJsonImportOpen(false);
      setJsonSuccess(false);
    }, 1500);
  };

  /* ── AI Generate ── */
  const generateAIContent = async (group: 'all' | 'desc' | 'seo' | 'pros') => {
    if (!title) { alert('Enter a product title first.'); return; }
    setAiGenerating(true);
    setAiProgress(10);

    const tick = setInterval(() => {
      setAiProgress(p => Math.min(p + Math.floor(Math.random() * 12 + 3), 90));
    }, 200);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, category, price, brand, specs: specs.map(s => `${s.property}: ${s.value}`).join(', ') }),
      });
      clearInterval(tick);
      setAiProgress(100);
      if (!res.ok) throw new Error('API error');
      const d = await res.json();

      setTimeout(() => {
        setAiGenerating(false);
        if (group === 'all' || group === 'desc') { setShortDescription(d.shortDescription || ''); if (d.features) setFeatures(d.features); }
        if (group === 'all' || group === 'seo')  { setSeoDescription(d.seoDescription || ''); if (d.tags) setTags(d.tags); }
        if (group === 'all' || group === 'pros') { if (d.advantages) setAdvantages(d.advantages); if (d.considerations) setConsiderations(d.considerations); }
        if (group === 'all' && d.specifications) setSpecs(Object.entries(d.specifications).map(([property, value]) => ({ property, value: String(value) })));
        if (group === 'all' && d.category) setCategory(d.category);
        if (group === 'all' && d.estimatedPrice) setPrice(String(d.estimatedPrice));

        if (genImages && group === 'all') handleGenerateImages();
      }, 300);
    } catch (err) {
      clearInterval(tick);
      setAiGenerating(false);
      alert('AI generation failed. Please retry.');
    }
  };

  /* ── Publish ── */
  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setPublishStatus('loading');
    const mappedSpecs: Record<string, string> = {};
    specs.forEach(s => { mappedSpecs[s.property] = s.value; });

    try {
      await addProduct({
        title, price: parseFloat(price) || 0,
        originalPrice: (parseFloat(price) || 0) + 120,
        category,
        shortDescription: shortDescription || 'Premium tech device.',
        seoDescription: seoDescription || `${title} — buy now.`,
        tags: tags.length ? tags : ['PREMIUM CHOICE'],
        advantages: advantages.length ? advantages : ['Outstanding quality'],
        considerations: considerations.length ? considerations : ['Premium price tier'],
        specifications: mappedSpecs,
        amazonLink: amazonUrl || 'https://amazon.com',
        images: gallery.map(g => g.url),
        featuredImageAlt: `${title} product shot`,
        inStock: true, rating: 4.8, reviewsCount: 1,
      });
      setPublishStatus('success');
      setTimeout(() => router.push('/admin'), 800);
    } catch { setPublishStatus('idle'); }
  };

  const currentImg = gallery[activeImg];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">

        {/* ── Page Header ── */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Add Product</h1>
            <p className="text-sm text-neutral-500 dark:text-white/40 mt-1">
              Fill in manually or use AI to generate content — or combine both.
            </p>
          </div>

          {/* Publish button (top) */}
          <button
            form="product-form"
            type="submit"
            disabled={publishStatus === 'loading' || publishStatus === 'success'}
            className="
              flex items-center justify-center gap-2
              px-6 py-3 rounded-xl text-sm font-bold
              bg-neutral-900 dark:bg-white text-white dark:text-neutral-900
              hover:bg-neutral-700 dark:hover:bg-neutral-200
              disabled:opacity-50 active:scale-[0.98]
              transition-all duration-200 cursor-pointer
              sm:min-w-[160px]
            "
          >
            {publishStatus === 'loading' ? (
              <><span className="material-symbols-outlined animate-spin text-[18px]">sync</span> Saving...</>
            ) : publishStatus === 'success' ? (
              <><span className="material-symbols-outlined text-[18px]">check_circle</span> Published!</>
            ) : (
              <><span className="material-symbols-outlined text-[18px]">cloud_upload</span> Publish Product</>
            )}
          </button>
        </div>

        {/* ── AI Console Banner ── */}
        <div className="
          mb-6 p-5 rounded-2xl
          bg-neutral-900 dark:bg-white/[0.06]
          border border-black/[0.1] dark:border-white/[0.08]
        ">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-grow">
              <div className="flex items-center gap-2 mb-1">
                <span className="material-symbols-outlined text-[18px] text-amber-400" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                <span className="text-sm font-bold text-white">AI Content Generator</span>
              </div>
              <p className="text-xs text-white/50">Enter a title + category below, then hit Generate. AI writes all copy, specs, tags, and optionally images.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <label className="flex items-center gap-2 text-xs text-white/60 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={genImages}
                  onChange={e => setGenImages(e.target.checked)}
                  className="w-3.5 h-3.5 rounded accent-amber-400"
                />
                Generate images
              </label>
              <button
                type="button"
                disabled={aiGenerating || !title}
                onClick={() => generateAIContent('all')}
                className="
                  flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold
                  bg-amber-400 text-neutral-900
                  hover:bg-amber-300 disabled:opacity-40
                  active:scale-[0.97] transition-all cursor-pointer
                "
              >
                <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {aiGenerating ? 'sync' : 'bolt'}
                </span>
                {aiGenerating ? 'Generating...' : 'Generate All'}
              </button>
            </div>
          </div>

          {/* Progress bar */}
          {aiGenerating && (
            <div className="mt-4 space-y-1.5">
              <div className="flex justify-between text-[10px] text-white/50">
                <span>Writing product copy with AI...</span>
                <span>{aiProgress}%</span>
              </div>
              <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-400 rounded-full transition-all duration-300"
                  style={{ width: `${aiProgress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* ── JSON Import Panel ── */}
        <div className="mb-6">
          <button
            type="button"
            onClick={() => { setJsonImportOpen(p => !p); setJsonError(''); setJsonSuccess(false); }}
            className="
              w-full flex items-center justify-between
              px-5 py-3.5 rounded-2xl
              border border-black/[0.08] dark:border-white/[0.08]
              bg-white dark:bg-white/[0.03]
              text-sm font-semibold text-neutral-700 dark:text-white/70
              hover:border-black/[0.15] dark:hover:border-white/[0.15]
              transition-all cursor-pointer
            "
          >
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[18px] text-neutral-400 dark:text-white/30">data_object</span>
              <span>Paste JSON from ChatGPT / Claude / Gemini</span>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400">
                Auto-fill all fields
              </span>
            </div>
            <span className="material-symbols-outlined text-[18px] text-neutral-400 dark:text-white/30 transition-transform duration-200" style={{ transform: jsonImportOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
              expand_more
            </span>
          </button>

          {jsonImportOpen && (
            <div className="mt-2 rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-white/[0.03] overflow-hidden">

              {/* Header with instructions */}
              <div className="px-5 py-4 border-b border-black/[0.06] dark:border-white/[0.06] bg-neutral-50/80 dark:bg-white/[0.02]">
                <p className="text-xs text-neutral-500 dark:text-white/40 leading-relaxed">
                  Copy the full JSON output from any AI (ChatGPT, Claude, Gemini) and paste below.
                  Supports raw JSON and markdown code blocks (<code className="bg-neutral-100 dark:bg-white/[0.06] px-1 rounded text-[10px]">```json ... ```</code>).
                  <span className="ml-1 text-emerald-600 dark:text-emerald-400 font-semibold">Unconfirmed specs are automatically skipped.</span>
                </p>
              </div>

              <div className="p-5 space-y-3">
                {/* Textarea */}
                <textarea
                  className="
                    w-full h-52 text-xs font-mono rounded-xl px-4 py-3
                    bg-neutral-950 dark:bg-black
                    text-emerald-400 dark:text-emerald-300
                    border border-black/[0.15] dark:border-white/[0.1]
                    placeholder:text-neutral-600
                    focus:outline-none focus:ring-2 focus:ring-emerald-500/30
                    resize-none leading-relaxed
                  "
                  placeholder={'Paste your JSON here...\n\n{\n  "shortDescription": "...",\n  "category": "phones",\n  "estimatedPrice": 1199,\n  "tags": ["5G", "OLED"],\n  "features": [...],\n  "advantages": [...],\n  "considerations": [...],\n  "specifications": {...}\n}'}
                  value={jsonInput}
                  onChange={e => { setJsonInput(e.target.value); setJsonError(''); setJsonSuccess(false); }}
                  spellCheck={false}
                />

                {/* Field mapping preview */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { icon: 'description', label: 'Short Description', field: 'shortDescription' },
                    { icon: 'search',      label: 'SEO Description',   field: 'seoDescription'   },
                    { icon: 'sell',        label: 'Price',             field: 'estimatedPrice'   },
                    { icon: 'category',    label: 'Category',          field: 'category'         },
                    { icon: 'label',       label: 'Tags',              field: 'tags[]'           },
                    { icon: 'checklist',   label: 'Features',          field: 'features[]'       },
                    { icon: 'thumb_up',    label: 'Pros',              field: 'advantages[]'     },
                    { icon: 'info',        label: 'Cons',              field: 'considerations[]' },
                    { icon: 'settings',    label: 'Specs (confirmed)', field: 'specifications{}' },
                  ].map(({ icon, label, field }) => (
                    <div key={field} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-neutral-50 dark:bg-white/[0.03] border border-black/[0.05] dark:border-white/[0.05]">
                      <span className="material-symbols-outlined text-[13px] text-neutral-400 dark:text-white/25">{icon}</span>
                      <div className="min-w-0">
                        <p className="text-[9px] font-bold uppercase tracking-wider text-neutral-500 dark:text-white/40 truncate">{label}</p>
                        <p className="text-[9px] text-neutral-400 dark:text-white/25 font-mono truncate">{field}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Error / Success feedback */}
                {jsonError && (
                  <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40 text-sm text-red-600 dark:text-red-400">
                    <span className="material-symbols-outlined text-[16px]">error</span>
                    {jsonError}
                  </div>
                )}

                {jsonSuccess && (
                  <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/40 text-sm text-emerald-600 dark:text-emerald-400">
                    <span className="material-symbols-outlined text-[16px]">check_circle</span>
                    All fields imported successfully! Scroll down to review and edit.
                  </div>
                )}

                {/* Action row */}
                <div className="flex items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={importFromJSON}
                    className="
                      flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold
                      bg-neutral-900 dark:bg-white text-white dark:text-neutral-900
                      hover:bg-neutral-700 dark:hover:bg-neutral-200
                      active:scale-[0.97] transition-all cursor-pointer
                    "
                  >
                    <span className="material-symbols-outlined text-[16px]">download</span>
                    Import & Fill Form
                  </button>
                  <button
                    type="button"
                    onClick={() => { setJsonInput(''); setJsonError(''); setJsonSuccess(false); }}
                    className="text-xs font-semibold text-neutral-400 dark:text-white/30 hover:text-neutral-700 dark:hover:text-white/60 transition-colors cursor-pointer"
                  >
                    Clear
                  </button>
                  <span className="ml-auto text-[10px] text-neutral-400 dark:text-white/25">
                    {jsonInput.length > 0 ? `${jsonInput.length} chars pasted` : 'Waiting for input...'}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── Main Form ── */}
        <form id="product-form" onSubmit={handlePublish}>
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-6">

            {/* ════ LEFT COLUMN ════ */}
            <div className="space-y-6">

              {/* Basic Fields */}
              <Section title="Basic Information" icon="info">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <Field label="Product Title" required>
                      <input
                        className={inputCls}
                        placeholder="e.g. Sony WH-1000XM5 Wireless Headphones"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        required
                      />
                    </Field>
                  </div>
                  <Field label="Price (USD)" required>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-neutral-400 dark:text-white/30">$</span>
                      <input
                        className={inputCls + ' pl-7'}
                        placeholder="299"
                        type="number"
                        min="0"
                        value={price}
                        onChange={e => setPrice(e.target.value)}
                        required
                      />
                    </div>
                  </Field>
                  <Field label="Brand" hint="(optional)">
                    <input
                      className={inputCls}
                      placeholder="e.g. Sony, Apple, Samsung"
                      value={brand}
                      onChange={e => setBrand(e.target.value)}
                    />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Category" required>
                      <select
                        className={inputCls + ' cursor-pointer'}
                        value={category}
                        onChange={e => setCategory(e.target.value)}
                      >
                        {categories.filter(c => c.id !== 'all').map(c => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </select>
                    </Field>
                  </div>
                  <div className="sm:col-span-2">
                    <Field label="Amazon Affiliate URL" required>
                      <input
                        className={inputCls}
                        placeholder="https://www.amazon.com/dp/..."
                        type="url"
                        value={amazonUrl}
                        onChange={e => setAmazonUrl(e.target.value)}
                        required
                      />
                    </Field>
                  </div>
                </div>
              </Section>

              {/* Descriptions */}
              <Section
                title="Product Copy"
                icon="description"
                action={
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => generateAIContent('desc')}
                      className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-lg border border-black/[0.08] dark:border-white/[0.08] text-neutral-500 dark:text-white/40 hover:bg-neutral-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
                    >
                      AI Write
                    </button>
                  </div>
                }
              >
                <div className="space-y-4">
                  <Field label="Short Description" hint="shown on product card">
                    <textarea
                      className={inputCls}
                      rows={3}
                      placeholder="Write a compelling 1–2 sentence product summary, or let AI generate it."
                      value={shortDescription}
                      onChange={e => setShortDescription(e.target.value)}
                    />
                  </Field>
                  <Field label="SEO Meta Description" hint="for search engines">
                    <textarea
                      className={inputCls}
                      rows={2}
                      placeholder="SEO-optimized description, ~155 characters."
                      value={seoDescription}
                      onChange={e => setSeoDescription(e.target.value)}
                    />
                  </Field>
                </div>
              </Section>

              {/* Features */}
              <Section title="Highlighted Features" icon="checklist">
                <ListEditor
                  items={features}
                  onAdd={() => { if (newFeat.trim()) { setFeatures(p => [...p, newFeat.trim()]); setNewFeat(''); } }}
                  onRemove={i => setFeatures(p => p.filter((_, idx) => idx !== i))}
                  onEdit={(i, v) => setFeatures(p => { const n = [...p]; n[i] = v; return n; })}
                  placeholder="e.g. 30-hour battery life with ANC"
                  value={newFeat}
                  onChange={setNewFeat}
                />
              </Section>

              {/* Pros & Cons */}
              <Section
                title="Pros & Cons"
                icon="balance"
                action={
                  <button
                    type="button"
                    onClick={() => generateAIContent('pros')}
                    className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-lg border border-black/[0.08] dark:border-white/[0.08] text-neutral-500 dark:text-white/40 hover:bg-neutral-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
                  >
                    AI Write
                  </button>
                }
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">thumb_up</span> Advantages
                    </p>
                    <ListEditor
                      items={advantages}
                      onAdd={() => { if (newAdv.trim()) { setAdvantages(p => [...p, newAdv.trim()]); setNewAdv(''); } }}
                      onRemove={i => setAdvantages(p => p.filter((_, idx) => idx !== i))}
                      onEdit={(i, v) => setAdvantages(p => { const n = [...p]; n[i] = v; return n; })}
                      placeholder="Add a pro..."
                      value={newAdv}
                      onChange={setNewAdv}
                    />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-red-500 dark:text-red-400 mb-2 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">info</span> Considerations
                    </p>
                    <ListEditor
                      items={considerations}
                      onAdd={() => { if (newCon.trim()) { setConsiderations(p => [...p, newCon.trim()]); setNewCon(''); } }}
                      onRemove={i => setConsiderations(p => p.filter((_, idx) => idx !== i))}
                      onEdit={(i, v) => setConsiderations(p => { const n = [...p]; n[i] = v; return n; })}
                      placeholder="Add a con..."
                      value={newCon}
                      onChange={setNewCon}
                    />
                  </div>
                </div>
              </Section>

              {/* Specs Table */}
              <Section title="Technical Specifications" icon="settings">
                <div className="space-y-3">
                  {specs.length > 0 && (
                    <div className="rounded-xl overflow-hidden border border-black/[0.07] dark:border-white/[0.07]">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-neutral-50 dark:bg-white/[0.03] border-b border-black/[0.06] dark:border-white/[0.06]">
                          <tr>
                            <th className="px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider text-neutral-400 dark:text-white/30 w-2/5">Property</th>
                            <th className="px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider text-neutral-400 dark:text-white/30">Value</th>
                            <th className="w-10" />
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-black/[0.04] dark:divide-white/[0.04]">
                          {specs.map((spec, i) => (
                            <tr key={i}>
                              <td className="px-4 py-2.5">
                                <input
                                  className="w-full bg-transparent text-sm font-semibold text-neutral-500 dark:text-white/40 focus:outline-none focus:text-neutral-800 dark:focus:text-white"
                                  value={spec.property}
                                  onChange={e => { const n = [...specs]; n[i].property = e.target.value; setSpecs(n); }}
                                />
                               </td>
                              <td className="px-4 py-2.5">
                                <input
                                  className="w-full bg-transparent text-sm text-neutral-800 dark:text-white/80 focus:outline-none"
                                  value={spec.value}
                                  onChange={e => { const n = [...specs]; n[i].value = e.target.value; setSpecs(n); }}
                                />
                               </td>
                              <td className="pr-3">
                                <button
                                  type="button"
                                  onClick={() => setSpecs(p => p.filter((_, idx) => idx !== i))}
                                  className="p-1.5 rounded-lg text-neutral-300 dark:text-white/20 hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all cursor-pointer"
                                >
                                  <span className="material-symbols-outlined text-[14px]">delete</span>
                                </button>
                               </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  <div className="flex gap-2">
                    <input
                      className={inputCls + ' w-2/5'}
                      placeholder="Property (e.g. Color)"
                      value={newSpecProp}
                      onChange={e => setNewSpecProp(e.target.value)}
                    />
                    <input
                      className={inputCls}
                      placeholder="Value (e.g. Jet Black)"
                      value={newSpecVal}
                      onChange={e => setNewSpecVal(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); if (newSpecProp && newSpecVal) { setSpecs(p => [...p, { property: newSpecProp, value: newSpecVal }]); setNewSpecProp(''); setNewSpecVal(''); } } }}
                    />
                    <button
                      type="button"
                      onClick={() => { if (newSpecProp && newSpecVal) { setSpecs(p => [...p, { property: newSpecProp, value: newSpecVal }]); setNewSpecProp(''); setNewSpecVal(''); } }}
                      className={addBtnCls}
                    >
                      Add
                    </button>
                  </div>
                </div>
              </Section>

              {/* Tags / SEO */}
              <Section
                title="Tags & SEO Keywords"
                icon="label"
                action={
                  <button
                    type="button"
                    onClick={() => generateAIContent('seo')}
                    className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-lg border border-black/[0.08] dark:border-white/[0.08] text-neutral-500 dark:text-white/40 hover:bg-neutral-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
                  >
                    AI Write
                  </button>
                }
              >
                <div className="space-y-3">
                  {tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {tags.map((tag, i) => (
                        <span
                          key={i}
                          className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-neutral-100 dark:bg-white/[0.06] text-neutral-600 dark:text-white/50"
                        >
                          {tag}
                          <button
                            type="button"
                            onClick={() => setTags(p => p.filter((_, idx) => idx !== i))}
                            className="hover:text-red-500 transition-colors cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[12px]">close</span>
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="flex gap-2">
                    <input
                      className={inputCls}
                      placeholder="e.g. ANC, Bluetooth 5.3, 30H Battery"
                      value={newTag}
                      onChange={e => setNewTag(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          if (newTag.trim()) { setTags(p => [...p, newTag.trim().toUpperCase()]); setNewTag(''); }
                        }
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => { if (newTag.trim()) { setTags(p => [...p, newTag.trim().toUpperCase()]); setNewTag(''); } }}
                      className={addBtnCls}
                    >
                      Add
                    </button>
                  </div>
                </div>
              </Section>
            </div>

            {/* ════ RIGHT COLUMN ════ */}
            <div className="space-y-6">

              {/* Image Gallery Manager */}
              <Section title="Product Gallery" icon="photo_library">
                <div className="space-y-4">

                  {/* Main image preview */}
                  <div className="relative aspect-square rounded-xl overflow-hidden bg-neutral-100 dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.07] flex items-center justify-center">
                    {currentImg && !imgLoadError[activeImg] ? (
                      <img
                        key={currentImg.url}
                        src={currentImg.url}
                        alt={currentImg.label}
                        className="w-full h-full object-contain p-4 transition-opacity duration-300"
                        referrerPolicy="no-referrer"
                        onError={() => setImgLoadError(p => ({ ...p, [activeImg]: true }))}
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-neutral-300 dark:text-white/20">
                        <span className="material-symbols-outlined text-[48px]">image</span>
                        <span className="text-xs">No image</span>
                      </div>
                    )}

                    {/* Uploading overlay */}
                    {imageUploading && (
                      <div className="absolute inset-0 bg-white/70 dark:bg-black/60 flex flex-col items-center justify-center gap-2 backdrop-blur-sm">
                        <span className="material-symbols-outlined animate-spin text-[28px] text-neutral-700 dark:text-white">sync</span>
                        <span className="text-xs font-semibold text-neutral-600 dark:text-white/70">Uploading to Cloudinary...</span>
                      </div>
                    )}

                    {/* Active label */}
                    {currentImg && (
                      <div className="absolute bottom-2 left-2 right-2 text-center">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full bg-black/30 text-white backdrop-blur-sm">
                          {currentImg.label}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Thumbnail strip with labels */}
                  {gallery.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 dark:text-white/30">
                        {gallery.length} image{gallery.length !== 1 ? 's' : ''} in gallery
                      </p>
                      <div className="grid grid-cols-5 gap-1.5">
                        {gallery.map((img, i) => (
                          <div key={i} className="relative group">
                            <button
                              type="button"
                              onClick={() => { setActiveImg(i); setImgLoadError({}); }}
                              className={`
                                w-full aspect-square rounded-lg overflow-hidden border-2 transition-all cursor-pointer
                                ${activeImg === i
                                  ? 'border-neutral-900 dark:border-white scale-[1.05] shadow-md'
                                  : 'border-transparent opacity-60 hover:opacity-100'
                                }
                              `}
                            >
                              {!imgLoadError[i] ? (
                                <img
                                  src={img.url}
                                  alt={img.label}
                                  className="w-full h-full object-cover"
                                  referrerPolicy="no-referrer"
                                  onError={() => setImgLoadError(p => ({ ...p, [i]: true }))}
                                />
                              ) : (
                                <div className="w-full h-full bg-neutral-200 dark:bg-white/[0.06] flex items-center justify-center">
                                  <span className="material-symbols-outlined text-[14px] text-neutral-400">broken_image</span>
                                </div>
                              )}
                            </button>
                            {/* Remove button */}
                            <button
                              type="button"
                              onClick={() => handleRemoveImage(i)}
                              className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white hidden group-hover:flex items-center justify-center cursor-pointer z-10"
                            >
                              <span className="material-symbols-outlined text-[10px]">close</span>
                            </button>
                          </div>
                        ))}
                      </div>

                      {/* All image URLs list */}
                      <details className="mt-2">
                        <summary className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 dark:text-white/30 cursor-pointer hover:text-neutral-600 dark:hover:text-white/50 select-none">
                          View all image URLs ▸
                        </summary>
                        <div className="mt-2 space-y-1.5 max-h-48 overflow-y-auto pr-1">
                          {gallery.map((img, i) => (
                            <div key={i} className="flex items-center gap-2 group">
                              <span className="text-[9px] font-bold text-neutral-400 dark:text-white/30 w-20 flex-shrink-0 uppercase truncate">{img.label}</span>
                              <div className="flex-grow min-w-0">
                                <input
                                  className="w-full text-[10px] px-2 py-1.5 rounded-lg bg-neutral-100 dark:bg-white/[0.05] border border-black/[0.06] dark:border-white/[0.06] text-neutral-600 dark:text-white/50 focus:outline-none truncate"
                                  value={img.url}
                                  onChange={e => setGallery(p => { const n = [...p]; n[i] = { ...n[i], url: e.target.value }; return n; })}
                                  readOnly
                                  onClick={e => (e.target as HTMLInputElement).select()}
                                />
                              </div>
                              <button
                                type="button"
                                onClick={() => navigator.clipboard.writeText(img.url)}
                                className="flex-shrink-0 p-1 rounded text-neutral-300 dark:text-white/20 hover:text-neutral-600 dark:hover:text-white/60 transition-colors cursor-pointer"
                                title="Copy URL"
                              >
                                <span className="material-symbols-outlined text-[14px]">content_copy</span>
                              </button>
                            </div>
                          ))}
                        </div>
                      </details>
                    </div>
                  )}

                  {/* AI Image Generate */}
                  <div className="pt-1 space-y-2 border-t border-black/[0.06] dark:border-white/[0.06]">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 dark:text-white/30">AI Image Generation</p>
                    <button
                      type="button"
                      disabled={!title || imageUploading}
                      onClick={handleGenerateImages}
                      className="
                        w-full flex items-center justify-center gap-2
                        py-2.5 rounded-xl text-xs font-bold
                        bg-neutral-900 dark:bg-white text-white dark:text-neutral-900
                        hover:bg-neutral-700 dark:hover:bg-neutral-200
                        disabled:opacity-40 active:scale-[0.98]
                        transition-all cursor-pointer
                      "
                    >
                      <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                      Generate 5 AI Images
                    </button>
                    <p className="text-[9px] text-neutral-400 dark:text-white/25 text-center">
                      Generates 5 angle-specific product shots (front, detail, lifestyle, packaging, in-use)
                    </p>
                  </div>

                  {/* Upload from PC */}
                  <div className="space-y-2 border-t border-black/[0.06] dark:border-white/[0.06] pt-3">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 dark:text-white/30">Upload from Device</p>
                    <label className="
                      w-full flex items-center justify-center gap-2
                      py-2.5 rounded-xl text-xs font-bold cursor-pointer
                      border-2 border-dashed border-black/[0.12] dark:border-white/[0.12]
                      text-neutral-500 dark:text-white/40
                      hover:border-neutral-900 dark:hover:border-white
                      hover:text-neutral-900 dark:hover:text-white
                      transition-all
                    ">
                      <span className="material-symbols-outlined text-[16px]">upload_file</span>
                      Choose Images
                      <input type="file" accept="image/*" multiple className="hidden" onChange={handleLocalUpload} disabled={imageUploading} />
                    </label>
                  </div>

                  {/* Manual URL entry */}
                  <div className="space-y-2 border-t border-black/[0.06] dark:border-white/[0.06] pt-3">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 dark:text-white/30">Add Image by URL</p>
                    <input
                      className={inputCls}
                      placeholder="Image label (e.g. Front View)"
                      value={manualImgLabel}
                      onChange={e => setManualImgLabel(e.target.value)}
                    />
                    <div className="flex gap-2">
                      <input
                        className={inputCls}
                        placeholder="https://..."
                        value={manualImgUrl}
                        onChange={e => setManualImgUrl(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddManualUrl())}
                      />
                      <button type="button" onClick={handleAddManualUrl} className={addBtnCls}>Add</button>
                    </div>
                  </div>

                  {/* Clear all */}
                  {gallery.length > 0 && (
                    <button
                      type="button"
                      onClick={() => { setGallery([]); setActiveImg(0); }}
                      className="w-full py-2 rounded-xl text-xs font-bold text-red-500 border border-red-200 dark:border-red-900/40 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all cursor-pointer"
                    >
                      Clear All Images
                    </button>
                  )}
                </div>
              </Section>

              {/* Publish card */}
              <div className="
                rounded-2xl border border-black/[0.07] dark:border-white/[0.07]
                bg-white dark:bg-white/[0.03] p-5 space-y-3
              ">
                <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 dark:text-white/30">Publish</p>

                <div className="space-y-2 text-xs text-neutral-500 dark:text-white/40">
                  <div className="flex items-center gap-2">
                    <span className={`material-symbols-outlined text-[14px] ${title ? 'text-emerald-500' : 'text-neutral-300'}`}>
                      {title ? 'check_circle' : 'radio_button_unchecked'}
                    </span>
                    Title
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`material-symbols-outlined text-[14px] ${price ? 'text-emerald-500' : 'text-neutral-300'}`}>
                      {price ? 'check_circle' : 'radio_button_unchecked'}
                    </span>
                    Price
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`material-symbols-outlined text-[14px] ${amazonUrl ? 'text-emerald-500' : 'text-neutral-300'}`}>
                      {amazonUrl ? 'check_circle' : 'radio_button_unchecked'}
                    </span>
                    Amazon link
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`material-symbols-outlined text-[14px] ${gallery.length > 0 ? 'text-emerald-500' : 'text-amber-400'}`}>
                      {gallery.length > 0 ? 'check_circle' : 'warning'}
                    </span>
                    Images ({gallery.length})
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={publishStatus === 'loading' || publishStatus === 'success'}
                  className="
                    w-full flex items-center justify-center gap-2
                    py-3.5 rounded-xl text-sm font-bold
                    bg-neutral-900 dark:bg-white text-white dark:text-neutral-900
                    hover:bg-neutral-700 dark:hover:bg-neutral-200
                    disabled:opacity-50 active:scale-[0.98]
                    transition-all duration-200 cursor-pointer
                  "
                >
                  {publishStatus === 'loading' ? (
                    <><span className="material-symbols-outlined animate-spin text-[16px]">sync</span> Saving...</>
                  ) : publishStatus === 'success' ? (
                    <><span className="material-symbols-outlined text-[16px]">check_circle</span> Published!</>
                  ) : (
                    <><span className="material-symbols-outlined text-[16px]">cloud_upload</span> Publish to Catalog</>
                  )}
                </button>
              </div>

            </div>
          </div>
        </form>
      </div>
    </div>
  );
}