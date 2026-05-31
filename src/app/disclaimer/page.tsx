// export const metadata = {
//   title: 'Disclaimer — Segma Electronics',
//   description:
//     'Disclaimer: Some links may be affiliate links. Product info is for informational purposes only and may change without notice.'
// };

// export default function DisclaimerPage() {
//   return (
//     <main className="min-h-screen bg-surface/50 dark:bg-zinc-950 py-12">
//       <div className="max-w-4xl mx-auto px-6">
//         <article className="bg-white dark:bg-zinc-900 rounded-2xl shadow p-8">
//           <header className="mb-6">
//             <h1 className="text-3xl font-bold">Disclaimer</h1>
//             <p className="mt-2 text-sm text-on-surface-variant">Last updated: {new Date().toLocaleDateString()}</p>
//           </header>

//           <section className="prose prose-lg dark:prose-invert mb-6">
//             <p>
//               Some links on this website may be affiliate links. Segma Electronics may earn a commission from qualifying purchases at no additional cost to users.
//             </p>
//           </section>

//           <section className="prose prose-lg dark:prose-invert mb-6">
//             <h2>Prices &amp; Availability</h2>
//             <p>
//               Product prices, availability, and specifications may change without notice. We do our best to keep information up to date, but cannot guarantee accuracy at all times.
//             </p>
//           </section>

//           <section className="prose prose-lg dark:prose-invert mb-6">
//             <h2>Informational Purposes</h2>
//             <p>
//               All product information is provided for informational purposes only. Content on this site is not professional advice and should not be relied upon as the sole basis for purchasing decisions.
//             </p>
//           </section>

//           <section className="prose prose-lg dark:prose-invert mt-8">
//             <h3>Contact</h3>
//             <p>
//               If you have questions about this Disclaimer, contact us at <a href="mailto:support.webzen.tech@gmail.com" className="text-primary">support.webzen.tech@gmail.com</a>.
//             </p>
//           </section>
//         </article>

//         <footer className="mt-6 text-sm text-on-surface-variant text-center">
//           <p>© {new Date().getFullYear()} Segma Electronics. All rights reserved.</p>
//         </footer>
//       </div>
//     </main>
//   );
// }




import LegalLayout from '@/components/LegalLayout';

export const metadata = {
  title: 'Disclaimer — Segma Electronics',
  description:
    'Important disclaimer for Segma Electronics. We are an Amazon affiliate. Product information, prices, and availability may change without notice.',
};

const RELATED = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Contact Us', href: '/contact' },
];

export default function DisclaimerPage() {
  return (
    <LegalLayout
      badge="Legal"
      title="Disclaimer"
      subtitle="Please read this disclaimer carefully before using Segma Electronics."
      lastUpdated="May 2026"
      relatedLinks={RELATED}
      sections={[
        {
          heading: 'Affiliate Link Disclosure',
          body: (
            <>
              <p>
                Segma Electronics is a participant in the <strong className="text-neutral-800 dark:text-white/80">Amazon Associates Program</strong>, an affiliate advertising program designed to provide a means for websites to earn advertising fees by advertising and linking to Amazon.com and related sites.
              </p>
              <p>
                This means that when you click on certain product links on this website and make a qualifying purchase, Segma Electronics may receive a small commission — at <strong className="text-neutral-800 dark:text-white/80">absolutely no additional cost to you</strong>. These commissions help us maintain and improve the website, curate better product recommendations, and keep our service free for all users.
              </p>
              <p>
                We only recommend products we genuinely believe offer value to our readers. Our editorial opinions are not influenced by affiliate relationships.
              </p>
            </>
          ),
        },
        {
          heading: 'Prices & Product Availability',
          body: (
            <>
              <p>
                Product prices, availability, and specifications displayed on this website are sourced from Amazon and are accurate at the time of publication. However, <strong className="text-neutral-800 dark:text-white/80">prices and availability can change at any time without notice</strong> at the sole discretion of Amazon and its sellers.
              </p>
              <p>
                Segma Electronics does not control pricing, stock levels, shipping times, or seller policies. We strongly recommend verifying all product details directly on Amazon before completing any purchase.
              </p>
            </>
          ),
        },
        {
          heading: 'Informational Purposes Only',
          body: (
            <>
              <p>
                All product reviews, comparisons, and recommendations published on Segma Electronics are provided for <strong className="text-neutral-800 dark:text-white/80">general informational purposes only</strong>. They do not constitute professional advice, and should not be treated as the sole basis for any purchasing or financial decision.
              </p>
              <p>
                We encourage users to conduct their own research, read customer reviews on Amazon, and consult manufacturer documentation before making a purchase — especially for high-value electronics.
              </p>
            </>
          ),
        },
        {
          heading: 'Accuracy of Information',
          body: (
            <p>
              While we make every effort to ensure the accuracy of specifications, features, and descriptions on this website, Segma Electronics <strong className="text-neutral-800 dark:text-white/80">makes no warranties or representations</strong> of any kind regarding the completeness, accuracy, or reliability of the information provided. Product specifications may vary by region, seller, or model variant. Always verify specs with the manufacturer or on the official Amazon product listing.
            </p>
          ),
        },
        {
          heading: 'Third-Party Websites',
          body: (
            <p>
              This website contains links to third-party websites including Amazon. These links are provided for your convenience. Segma Electronics has no control over the content, privacy practices, or policies of those sites and accepts no responsibility for them. We encourage you to review the privacy policy and terms of any third-party site you visit.
            </p>
          ),
        },
        {
          heading: 'Changes to This Disclaimer',
          body: (
            <p>
              We reserve the right to update or modify this disclaimer at any time. Any changes will be reflected on this page with an updated date. Continued use of the website following any changes constitutes your acceptance of the revised disclaimer.
            </p>
          ),
        },
        {
          heading: 'Contact',
          body: (
            <p>
              If you have any questions about this disclaimer or our affiliate relationships, please contact us at{' '}
              <a href="mailto:support.webzen.tech@gmail.com" className="text-neutral-900 dark:text-white font-semibold hover:underline">
                support.webzen.tech@gmail.com
              </a>{' '}
              or visit our{' '}
              <a href="/contact" className="text-neutral-900 dark:text-white font-semibold hover:underline">
                Contact page
              </a>.
            </p>
          ),
        },
      ]}
    />
  );
}
