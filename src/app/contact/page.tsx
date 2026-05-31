// "use client";

// import React, { useState } from 'react';

// export default function ContactPage() {
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [subject, setSubject] = useState('');
//   const [message, setMessage] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const validate = () => {
//     if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
//       setError('Please fill all required fields.');
//       return false;
//     }
//     // basic email regex
//     const re = /^\S+@\S+\.\S+$/;
//     if (!re.test(email)) {
//       setError('Please enter a valid email address.');
//       return false;
//     }
//     setError(null);
//     return true;
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!validate()) return;
//     setLoading(true);
//     setSuccess(false);

//     try {
//       const res = await fetch('/api/contact', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ name, email, subject, message })
//       });

//       if (!res.ok) {
//         const j = await res.json().catch(() => ({}));
//         throw new Error(j?.error || 'Failed to send message.');
//       }

//       setSuccess(true);
//       setName(''); setEmail(''); setSubject(''); setMessage('');
//     } catch (err: any) {
//       setError(err.message || 'Failed to send message.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-surface/50 dark:bg-zinc-950 py-12">
//       <div className="max-w-6xl mx-auto px-6">
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Contact Card */}
//           <div className="lg:col-span-2 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm p-8">
//             <h1 className="text-3xl font-bold mb-1">Contact Segma Electronics</h1>
//             <p className="text-sm text-on-surface-variant mb-6">Have a question or need support? Send us a message and we’ll get back to you shortly.</p>

//             <form onSubmit={handleSubmit} className="space-y-4" id="contact-form">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <label className="flex flex-col">
//                   <span className="text-sm font-medium">Full Name</span>
//                   <input value={name} onChange={e => setName(e.target.value)} className="mt-2 px-4 py-3 rounded-xl border border-outline-variant/30 bg-surface text-sm outline-none" placeholder="Your full name" required />
//                 </label>
//                 <label className="flex flex-col">
//                   <span className="text-sm font-medium">Email</span>
//                   <input value={email} onChange={e => setEmail(e.target.value)} className="mt-2 px-4 py-3 rounded-xl border border-outline-variant/30 bg-surface text-sm outline-none" placeholder="your@email.com" type="email" required />
//                 </label>
//               </div>

//               <label className="flex flex-col">
//                 <span className="text-sm font-medium">Subject</span>
//                 <input value={subject} onChange={e => setSubject(e.target.value)} className="mt-2 px-4 py-3 rounded-xl border border-outline-variant/30 bg-surface text-sm outline-none" placeholder="Subject" required />
//               </label>

//               <label className="flex flex-col">
//                 <span className="text-sm font-medium">Message</span>
//                 <textarea value={message} onChange={e => setMessage(e.target.value)} rows={6} className="mt-2 px-4 py-3 rounded-xl border border-outline-variant/30 bg-surface text-sm outline-none" placeholder="Write your message here..." required />
//               </label>

//               {error && <p className="text-sm text-red-500">{error}</p>}
//               {success && <p className="text-sm text-emerald-600">Message sent — we will contact you soon.</p>}

//               <div className="flex items-center gap-3">
//                 <button type="submit" className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-2xl font-semibold disabled:opacity-70" disabled={loading}>
//                   {loading ? (
//                     <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
//                       <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
//                       <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
//                     </svg>
//                   ) : null}
//                   <span>{loading ? 'Sending...' : 'Send Message'}</span>
//                 </button>

//                 <a href="https://wa.me/923145660928" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl border border-outline-variant/20 hover:bg-surface transition">
//                   {/* WhatsApp icon inline */}
//                   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" className="text-emerald-600"><path fill="currentColor" d="M20.52 3.48A11.94 11.94 0 0012 0C5.373 0 .02 5.353.02 12c0 2.11.552 4.177 1.6 6.02L0 24l6.2-1.58A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12 0-3.2-1.246-6.2-3.48-8.52zM12 21.5c-1.82 0-3.58-.48-5.12-1.38l-.37-.22-3.68.94.98-3.64-.25-.37A8.5 8.5 0 013.5 12 8.5 8.5 0 1112 21.5zM17.1 14.3c-.25-.12-1.48-.73-1.71-.81-.23-.07-.4-.12-.57.12-.18.25-.72.81-.88.98-.16.18-.32.2-.59.07-.27-.12-1.15-.42-2.19-1.35-.81-.72-1.36-1.61-1.52-1.88-.16-.27-.02-.42.12-.54.12-.11.27-.28.41-.42.14-.14.18-.24.27-.4.09-.16.05-.3-.02-.42-.07-.12-.57-1.37-.78-1.87-.2-.5-.41-.43-.56-.44-.14 0-.3-.01-.46-.01-.16 0-.42.06-.64.3-.22.24-.86.83-.86 2.03s.88 2.36 1.01 2.52c.12.16 1.74 2.66 4.22 3.73 2.47 1.07 2.47.72 2.91.67.44-.05 1.44-.59 1.65-1.15.21-.56.21-1.04.15-1.15-.06-.12-.23-.19-.48-.31z"/></svg>
//                   <span className="text-sm">WhatsApp</span>
//                 </a>
//               </div>
//             </form>
//           </div>

//           {/* Sidebar: Business Info + FAQ */}
//           <aside className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm p-6 flex flex-col gap-6">
//             <div>
//               <h3 className="text-lg font-semibold">Business Contact</h3>
//               <p className="text-sm text-on-surface-variant mt-2">Segma Electronics</p>
//               <p className="text-sm mt-2">WhatsApp: <a href="https://wa.me/923145660928" className="text-emerald-600">+92 314 5660928</a></p>
//               <p className="text-sm mt-1">Email: <a href="mailto:hello@segma-electronics.com" className="text-primary">hello@segma-electronics.com</a></p>
//               <p className="text-sm mt-1">Hours: Mon–Fri 9:00–18:00</p>
//             </div>

//             <div>
//               <h4 className="font-semibold">FAQ</h4>
//               <div className="mt-3 space-y-3 text-sm">
//                 <details className="group">
//                   <summary className="cursor-pointer font-medium">How long until I get a reply?</summary>
//                   <p className="mt-2 text-on-surface-variant">We aim to reply within 24 hours on business days.</p>
//                 </details>
//                 <details className="group">
//                   <summary className="cursor-pointer font-medium">Do you ship internationally?</summary>
//                   <p className="mt-2 text-on-surface-variant">Yes — shipping options vary by product and destination.</p>
//                 </details>
//                 <details className="group">
//                   <summary className="cursor-pointer font-medium">Can I request product sourcing?</summary>
//                   <p className="mt-2 text-on-surface-variant">Yes — share details in the message and we’ll follow up.</p>
//                 </details>
//               </div>
//             </div>
//           </aside>
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";

import React, { useState } from 'react';

export default function ContactPage() {
  const [name, setName]       = useState('');
  const [email, setEmail]     = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError]     = useState<string | null>(null);

  const validate = () => {
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError('Please fill in all required fields.');
      return false;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Please enter a valid email address.');
      return false;
    }
    setError(null);
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setSuccess(false);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j?.error || 'Failed to send message.');
      }
      setSuccess(true);
      setName(''); setEmail(''); setSubject(''); setMessage('');
    } catch (err: any) {
      setError(err.message || 'Failed to send message.');
    } finally {
      setLoading(false);
    }
  };

  const inputCls = `
    w-full px-4 py-3 rounded-xl text-sm
    bg-neutral-50 dark:bg-white/[0.04]
    border border-black/[0.09] dark:border-white/[0.09]
    text-neutral-900 dark:text-white
    placeholder:text-neutral-400 dark:placeholder:text-white/25
    focus:outline-none focus:ring-2 focus:ring-neutral-900/20 dark:focus:ring-white/20
    focus:border-neutral-900/30 dark:focus:border-white/25
    transition-all duration-150
  `;

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 py-10 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Page header */}
        <div className="mb-10 sm:mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-neutral-400 dark:text-white/30 mb-2">Support</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Get in Touch
          </h1>
          <p className="mt-2 text-base text-neutral-500 dark:text-white/40 max-w-xl">
            Questions about a product, affiliate partnership, or just want to say hello? We typically reply within one business day.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* ── Contact Form ── */}
          <div className="lg:col-span-2 bg-white dark:bg-white/[0.03] rounded-2xl border border-black/[0.07] dark:border-white/[0.07] p-6 sm:p-8">

            {success ? (
              <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[28px] text-emerald-600 dark:text-emerald-400">check_circle</span>
                </div>
                <div>
                  <p className="text-lg font-bold text-neutral-900 dark:text-white">Message sent!</p>
                  <p className="text-sm text-neutral-500 dark:text-white/40 mt-1">
                    We'll get back to you at <span className="font-semibold text-neutral-700 dark:text-white/60">{email || 'your email'}</span> within 24 hours.
                  </p>
                </div>
                <button
                  onClick={() => setSuccess(false)}
                  className="mt-2 text-xs font-bold uppercase tracking-wider text-neutral-400 dark:text-white/30 hover:text-neutral-700 dark:hover:text-white/60 transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-lg font-bold text-neutral-900 dark:text-white mb-1">Send a Message</h2>
                <p className="text-sm text-neutral-500 dark:text-white/40 mb-6">
                  Fill in the form below and our team at Segma Electronics will respond promptly.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 dark:text-white/40">
                        Full Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        className={inputCls}
                        placeholder="John Doe"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 dark:text-white/40">
                        Email Address <span className="text-red-400">*</span>
                      </label>
                      <input
                        className={inputCls}
                        placeholder="john@email.com"
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 dark:text-white/40">
                      Subject <span className="text-red-400">*</span>
                    </label>
                    <input
                      className={inputCls}
                      placeholder="e.g. Product question, Partnership inquiry, Technical issue"
                      value={subject}
                      onChange={e => setSubject(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 dark:text-white/40">
                      Message <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      className={inputCls}
                      rows={6}
                      placeholder="Describe your question or request in detail. The more context you provide, the faster we can help."
                      value={message}
                      onChange={e => setMessage(e.target.value)}
                      required
                    />
                  </div>

                  {error && (
                    <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40 text-sm text-red-600 dark:text-red-400">
                      <span className="material-symbols-outlined text-[16px]">error</span>
                      {error}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={loading}
                      className="
                        flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold
                        bg-neutral-900 dark:bg-white text-white dark:text-neutral-900
                        hover:bg-neutral-700 dark:hover:bg-neutral-200
                        disabled:opacity-50 active:scale-[0.97]
                        transition-all cursor-pointer
                      "
                    >
                      {loading ? (
                        <span className="material-symbols-outlined animate-spin text-[16px]">sync</span>
                      ) : (
                        <span className="material-symbols-outlined text-[16px]">send</span>
                      )}
                      {loading ? 'Sending...' : 'Send Message'}
                    </button>

                    <a
                      href="https://wa.me/923145660928"
                      target="_blank"
                      rel="noreferrer"
                      className="
                        flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold
                        border border-black/[0.09] dark:border-white/[0.09]
                        text-neutral-700 dark:text-white/60
                        hover:bg-neutral-50 dark:hover:bg-white/[0.05]
                        hover:border-emerald-400 hover:text-emerald-600
                        dark:hover:text-emerald-400
                        transition-all cursor-pointer
                      "
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" className="text-emerald-500 flex-shrink-0">
                        <path fill="currentColor" d="M20.52 3.48A11.94 11.94 0 0012 0C5.373 0 .02 5.353.02 12c0 2.11.552 4.177 1.6 6.02L0 24l6.2-1.58A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12 0-3.2-1.246-6.2-3.48-8.52zM12 21.5c-1.82 0-3.58-.48-5.12-1.38l-.37-.22-3.68.94.98-3.64-.25-.37A8.5 8.5 0 013.5 12 8.5 8.5 0 1112 21.5zM17.1 14.3c-.25-.12-1.48-.73-1.71-.81-.23-.07-.4-.12-.57.12-.18.25-.72.81-.88.98-.16.18-.32.2-.59.07-.27-.12-1.15-.42-2.19-1.35-.81-.72-1.36-1.61-1.52-1.88-.16-.27-.02-.42.12-.54.12-.11.27-.28.41-.42.14-.14.18-.24.27-.4.09-.16.05-.3-.02-.42-.07-.12-.57-1.37-.78-1.87-.2-.5-.41-.43-.56-.44-.14 0-.3-.01-.46-.01-.16 0-.42.06-.64.3-.22.24-.86.83-.86 2.03s.88 2.36 1.01 2.52c.12.16 1.74 2.66 4.22 3.73 2.47 1.07 2.47.72 2.91.67.44-.05 1.44-.59 1.65-1.15.21-.56.21-1.04.15-1.15-.06-.12-.23-.19-.48-.31z"/>
                      </svg>
                      Chat on WhatsApp
                    </a>
                  </div>
                </form>
              </>
            )}
          </div>

          {/* ── Sidebar ── */}
          <aside className="space-y-5">

            {/* Contact info card */}
            <div className="bg-white dark:bg-white/[0.03] rounded-2xl border border-black/[0.07] dark:border-white/[0.07] p-6">
              <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 dark:text-white/30 mb-4">Contact Details</p>

              <div className="space-y-4">
                {[
                  {
                    icon: 'storefront',
                    label: 'Business',
                    value: 'Segma Electronics',
                  },
                  {
                    icon: 'chat',
                    label: 'WhatsApp',
                    href: 'https://wa.me/923145660928',
                    value: '+92 314 5660928',
                    color: 'text-emerald-600 dark:text-emerald-400',
                  },
                  {
                    icon: 'mail',
                    label: 'Email',
                    href: 'mailto:support.webzen.tech@gmail.com ',
                    value: 'support.webzen.tech@gmail.com ',
                    color: 'text-blue-600 dark:text-blue-400',
                  },
                  {
                    icon: 'schedule',
                    label: 'Business Hours',
                    value: 'Mon – Fri, 9:00 AM – 6:00 PM',
                  },
                  {
                    icon: 'timer',
                    label: 'Response Time',
                    value: 'Within 24 hours',
                  },
                ].map(({ icon, label, value, href, color }) => (
                  <div key={label} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[16px] text-neutral-400 dark:text-white/25 mt-0.5 flex-shrink-0">{icon}</span>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 dark:text-white/25">{label}</p>
                      {href ? (
                        <a href={href} className={`text-sm font-semibold ${color} hover:underline`}>{value}</a>
                      ) : (
                        <p className="text-sm font-medium text-neutral-700 dark:text-white/70">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* What to expect card */}
            <div className="bg-white dark:bg-white/[0.03] rounded-2xl border border-black/[0.07] dark:border-white/[0.07] p-6">
              <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 dark:text-white/30 mb-4">What We Can Help With</p>
              <ul className="space-y-2.5">
                {[
                  'Product recommendations & comparisons',
                  'Affiliate link or pricing questions',
                  'Technical support & spec inquiries',
                  'Partnership & collaboration requests',
                  'Reporting incorrect product info',
                ].map(item => (
                  <li key={item} className="flex items-start gap-2 text-sm text-neutral-600 dark:text-white/50">
                    <span className="material-symbols-outlined text-[14px] text-emerald-500 mt-0.5 flex-shrink-0">check_circle</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* FAQ */}
            <div className="bg-white dark:bg-white/[0.03] rounded-2xl border border-black/[0.07] dark:border-white/[0.07] p-6">
              <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 dark:text-white/30 mb-4">Quick FAQ</p>
              <div className="space-y-3">
                {[
                  {
                    q: 'How long until I get a reply?',
                    a: 'We aim to reply within 24 hours on business days. Urgent matters can be handled via WhatsApp.',
                  },
                  {
                    q: 'Do you ship products directly?',
                    a: 'Segma Electronics is an affiliate website. All purchases are fulfilled through Amazon and their sellers.',
                  },
                  {
                    q: 'Can I request a product review?',
                    a: 'Yes — describe the product in your message and we\'ll prioritize adding it to our catalog.',
                  },
                ].map(({ q, a }) => (
                  <details key={q} className="group">
                    <summary className="cursor-pointer text-sm font-semibold text-neutral-700 dark:text-white/70 hover:text-neutral-900 dark:hover:text-white transition-colors list-none flex items-start gap-2">
                      <span className="material-symbols-outlined text-[14px] text-neutral-400 dark:text-white/25 mt-0.5 flex-shrink-0 group-open:rotate-90 transition-transform">chevron_right</span>
                      {q}
                    </summary>
                    <p className="mt-2 ml-5 text-xs text-neutral-500 dark:text-white/40 leading-relaxed">{a}</p>
                  </details>
                ))}
              </div>
            </div>

          </aside>
        </div>
      </div>
    </div>
  );
}