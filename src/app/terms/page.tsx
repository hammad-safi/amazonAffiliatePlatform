// export const metadata = {
//   title: 'Terms and Conditions — Segma Electronics',
//   description: 'Terms and Conditions for Segma Electronics. Read the rules and responsibilities before using the website.'
// };

// export default function TermsPage() {
//   return (
//     <main className="min-h-screen bg-surface/50 dark:bg-zinc-950 py-12">
//       <div className="max-w-4xl mx-auto px-6">
//         <article className="bg-white dark:bg-zinc-900 rounded-2xl shadow p-8">
//           <header className="mb-6">
//             <h1 className="text-3xl font-bold">Terms &amp; Conditions</h1>
//             <p className="mt-2 text-sm text-on-surface-variant">Last updated: {new Date().toLocaleDateString()}</p>
//           </header>

//           <section className="prose prose-lg dark:prose-invert mb-6">
//             <h2>Scope</h2>
//             <p>All content on Segma Electronics is provided for informational purposes only.</p>
//           </section>

//           <section className="prose prose-lg dark:prose-invert mb-6">
//             <h2>No Guarantee</h2>
//             <p>We do not guarantee product pricing, availability, or third-party services. Prices and availability are subject to change without notice.</p>
//           </section>

//           <section className="prose prose-lg dark:prose-invert mb-6">
//             <h2>User Responsibility</h2>
//             <p>Users are responsible for verifying product details before making purchases. Please check specifications, seller ratings, and return policies where applicable.</p>
//           </section>

//           <section className="prose prose-lg dark:prose-invert mb-6">
//             <h2>Acceptance of Terms</h2>
//             <p>By using this website, users agree to these terms and conditions.</p>
//           </section>

//           <section className="prose prose-lg dark:prose-invert mt-8">
//             <h3>Contact</h3>
//             <p>If you have questions about these Terms, please contact us at <a href="mailto:support.webzen.tech@gmail.com" className="text-primary">support.webzen.tech@gmail.com</a>.</p>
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
  title: 'Terms & Conditions — Segma Electronics',
  description:
    'Terms and Conditions for Segma Electronics. Read the rules, responsibilities, and legal agreements before using our website.',
};

const RELATED = [
  { label: 'Disclaimer', href: '/disclaimer' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Contact Us', href: '/contact' },
];

export default function TermsPage() {
  return (
    <LegalLayout
      badge="Legal"
      title="Terms & Conditions"
      subtitle="These terms govern your use of the Segma Electronics website. Please read them carefully."
      lastUpdated="May 2026"
      relatedLinks={RELATED}
      sections={[
        {
          heading: 'Acceptance of Terms',
          body: (
            <p>
              By accessing or using the Segma Electronics website (<em>"the Site"</em>), you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use the Site. These terms apply to all visitors, users, and others who access or use the Site.
            </p>
          ),
        },
        {
          heading: 'Nature of the Website',
          body: (
            <>
              <p>
                Segma Electronics is an <strong className="text-neutral-800 dark:text-white/80">affiliate product review and comparison website</strong>. We curate and publish information about consumer electronics products available for purchase on Amazon. We do not manufacture, warehouse, ship, or sell products directly.
              </p>
              <p>
                All product purchases are completed through Amazon or its third-party sellers. Segma Electronics acts solely as an intermediary that earns a commission when qualifying purchases are made through our affiliate links.
              </p>
            </>
          ),
        },
        {
          heading: 'Informational Use Only',
          body: (
            <p>
              All content on this Site — including product descriptions, reviews, comparisons, specifications, and pricing information — is provided for <strong className="text-neutral-800 dark:text-white/80">general informational purposes only</strong>. It does not constitute professional, technical, or commercial advice. Users should conduct independent research before making any purchasing decision, particularly for high-value electronics.
            </p>
          ),
        },
        {
          heading: 'No Guarantee of Accuracy',
          body: (
            <>
              <p>
                We make reasonable efforts to ensure that product information is accurate and up to date at the time of publication. However, Segma Electronics <strong className="text-neutral-800 dark:text-white/80">makes no guarantees</strong> regarding:
              </p>
              <ul className="list-none space-y-1.5 mt-2">
                {[
                  'Current pricing — prices are set by Amazon and are subject to change at any time',
                  'Product availability — stock levels are controlled entirely by Amazon and its sellers',
                  'Technical specifications — manufacturers may update products without notice',
                  'Seller ratings or fulfillment quality',
                ].map(item => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-[14px] text-neutral-400 dark:text-white/25 mt-0.5 flex-shrink-0">arrow_right</span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-2">
                Always verify product details on the official Amazon listing before purchasing.
              </p>
            </>
          ),
        },
        {
          heading: 'Affiliate Disclosure',
          body: (
            <p>
              Segma Electronics participates in the <strong className="text-neutral-800 dark:text-white/80">Amazon Associates Program</strong>. Product links on this Site may be affiliate links, meaning we may earn a commission if you purchase through them — at no additional cost to you. This relationship does not influence our editorial recommendations. See our full{' '}
              <a href="/disclaimer" className="text-neutral-900 dark:text-white font-semibold hover:underline">Disclaimer</a> for more detail.
            </p>
          ),
        },
        {
          heading: 'User Responsibilities',
          body: (
            <>
              <p>By using this Site, you agree to:</p>
              <ul className="list-none space-y-1.5 mt-2">
                {[
                  'Use the website for lawful purposes only',
                  'Not attempt to scrape, copy, or reproduce content without permission',
                  'Verify product details independently before making a purchase',
                  'Not misuse the contact form or submit false information',
                  'Respect the intellectual property rights of Segma Electronics',
                ].map(item => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-[14px] text-neutral-400 dark:text-white/25 mt-0.5 flex-shrink-0">arrow_right</span>
                    {item}
                  </li>
                ))}
              </ul>
            </>
          ),
        },
        {
          heading: 'Intellectual Property',
          body: (
            <p>
              All original content on this Site — including written reviews, product descriptions, design elements, and editorial copy — is the intellectual property of Segma Electronics and is protected by applicable copyright law. Product names, logos, and trademarks belong to their respective owners. You may not reproduce, distribute, or republish any content from this Site without express written permission.
            </p>
          ),
        },
        {
          heading: 'Third-Party Links',
          body: (
            <p>
              This Site contains links to Amazon and other third-party websites. These links are provided for convenience only. Segma Electronics has no control over the content, policies, or practices of third-party sites and accepts no responsibility for them. We encourage you to review the terms and privacy policies of any external site you visit.
            </p>
          ),
        },
        {
          heading: 'Limitation of Liability',
          body: (
            <p>
              To the maximum extent permitted by law, Segma Electronics shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising from your use of this Site, reliance on any content published here, or purchases made through affiliate links. Your use of the Site is at your own risk.
            </p>
          ),
        },
        {
          heading: 'Changes to These Terms',
          body: (
            <p>
              We reserve the right to modify these Terms and Conditions at any time. Updates will be posted on this page with a revised date. Continued use of the Site after changes are posted constitutes your acceptance of the updated terms. We recommend reviewing this page periodically.
            </p>
          ),
        },
        {
          heading: 'Contact',
          body: (
            <p>
              If you have questions about these Terms and Conditions, please reach out at{' '}
              <a href="mailto:support.webzen.tech@gmail.com" className="text-neutral-900 dark:text-white font-semibold hover:underline">
                support.webzen.tech@gmail.com
              </a>{' '}
              or visit our{' '}
              <a href="/contact" className="text-neutral-900 dark:text-white font-semibold hover:underline">Contact page</a>.
            </p>
          ),
        },
      ]}
    />
  );
}