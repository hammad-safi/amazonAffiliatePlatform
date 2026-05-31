// export const metadata = {
//   title: 'Privacy Policy — Segma Electronics',
//   description: 'Privacy Policy for Segma Electronics. Learn what data we collect and how we use it.'
// };

// export default function PrivacyPage() {
//   return (
//     <main className="min-h-screen bg-surface/50 dark:bg-zinc-950 py-12">
//       <div className="max-w-4xl mx-auto px-6">
//         <article className="bg-white dark:bg-zinc-900 rounded-2xl shadow p-8">
//           <header className="mb-6">
//             <h1 className="text-3xl font-bold">Privacy Policy</h1>
//             <p className="mt-2 text-sm text-on-surface-variant">Last Updated: May 2026</p>
//           </header>

//           <section className="prose prose-lg dark:prose-invert mb-6">
//             <p>Segma Electronics respects user privacy. This website may collect cookies, analytics information, and contact form submissions to improve user experience.</p>
//           </section>

//           <section className="prose prose-lg dark:prose-invert mb-6">
//             <h2>Third-party Services</h2>
//             <p>Third-party affiliate programs and analytics services may collect anonymous usage information to help us analyze website performance and referral conversions.</p>
//           </section>

//           <section className="prose prose-lg dark:prose-invert mb-6">
//             <h2>Information We May Collect</h2>
//             <p>Information collected may include, but is not limited to:</p>
//             <ul>
//               <li>Browser type</li>
//               <li>Device information</li>
//               <li>Pages visited</li>
//               <li>Contact form data</li>
//             </ul>
//           </section>

//           <section className="prose prose-lg dark:prose-invert mb-6">
//             <h2>Use of Information</h2>
//             <p>We use collected information to improve site functionality, analyze trends, and respond to contact form submissions.</p>
//           </section>

//           <section className="prose prose-lg dark:prose-invert mb-6">
//             <h2>Do We Sell Personal Information?</h2>
//             <p>We do not sell personal information.</p>
//           </section>

//           <section className="prose prose-lg dark:prose-invert mb-6">
//             <h2>Cookies</h2>
//             <p>Cookies may be used for analytics and improving website functionality. You can control cookie settings in your browser.</p>
//           </section>

//           <section className="prose prose-lg dark:prose-invert mb-6">
//             <h2>Agreement</h2>
//             <p>By using this website, users agree to this privacy policy.</p>
//           </section>

//           <section className="prose prose-lg dark:prose-invert mt-8">
//             <h3>Contact</h3>
//             <p>If you have questions about this policy, please contact us at <a href="mailto:support.webzen.tech@gmail.com" className="text-primary">support.webzen.tech@gmail.com</a>.</p>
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
  title: 'Privacy Policy — Segma Electronics',
  description:
    'Privacy Policy for Segma Electronics. Learn what data we collect, how we use it, and how we protect your information.',
};

const RELATED = [
  { label: 'Disclaimer', href: '/disclaimer' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Contact Us', href: '/contact' },
];

export default function PrivacyPage() {
  return (
    <LegalLayout
      badge="Legal"
      title="Privacy Policy"
      subtitle="Your privacy matters to us. This policy explains what we collect and how we use it."
      lastUpdated="May 2026"
      relatedLinks={RELATED}
      sections={[
        {
          heading: 'Overview',
          body: (
            <p>
              Segma Electronics (<em>"we"</em>, <em>"us"</em>, or <em>"our"</em>) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard information when you visit our website. By using Segma Electronics, you agree to the practices described in this policy.
            </p>
          ),
        },
        {
          heading: 'Information We Collect',
          body: (
            <>
              <p>We may collect the following types of information:</p>
              <ul className="list-none space-y-2 mt-2">
                {[
                  { label: 'Contact Form Data', desc: 'Your name, email address, and message when you submit our contact form.' },
                  { label: 'Usage Analytics', desc: 'Pages visited, time spent, referral source, browser type, and device type — collected anonymously.' },
                  { label: 'Cookies', desc: 'Small text files stored on your device to improve site performance and user experience.' },
                  { label: 'Affiliate Referral Data', desc: 'Click and conversion data passed to Amazon via affiliate links to track commissions.' },
                ].map(({ label, desc }) => (
                  <li key={label} className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-[14px] text-neutral-400 dark:text-white/25 mt-0.5 flex-shrink-0">arrow_right</span>
                    <span><strong className="text-neutral-800 dark:text-white/80">{label}:</strong> {desc}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2">
                We do <strong className="text-neutral-800 dark:text-white/80">not</strong> collect payment information. All purchases are handled directly by Amazon.
              </p>
            </>
          ),
        },
        {
          heading: 'How We Use Your Information',
          body: (
            <>
              <p>Information we collect is used solely to:</p>
              <ul className="list-none space-y-1.5 mt-2">
                {[
                  'Respond to contact form submissions and support requests',
                  'Analyze website traffic and improve user experience',
                  'Track affiliate referral conversions for commission purposes',
                  'Identify and fix technical issues on the website',
                ].map(item => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-[14px] text-emerald-500 mt-0.5 flex-shrink-0">check_circle</span>
                    {item}
                  </li>
                ))}
              </ul>
            </>
          ),
        },
        {
          heading: 'Cookies & Analytics',
          body: (
            <>
              <p>
                We use cookies and similar tracking technologies to monitor website usage and improve performance. Analytics data is collected anonymously and does not personally identify you.
              </p>
              <p>
                Third-party services such as Google Analytics may place cookies on your device. You can control or disable cookies through your browser settings at any time. Note that disabling cookies may affect some website functionality.
              </p>
            </>
          ),
        },
        {
          heading: 'Third-Party Services & Amazon',
          body: (
            <>
              <p>
                Segma Electronics participates in the <strong className="text-neutral-800 dark:text-white/80">Amazon Associates Program</strong>. When you click an affiliate link, you are redirected to Amazon's website. Amazon may use cookies and collect data independently under their own{' '}
                <a href="https://www.amazon.com/privacy" target="_blank" rel="noreferrer" className="text-neutral-900 dark:text-white font-semibold hover:underline">Privacy Policy</a>.
              </p>
              <p>
                We are not responsible for the data practices of Amazon or any other third-party sites linked from this website.
              </p>
            </>
          ),
        },
        {
          heading: 'Do We Sell Your Data?',
          body: (
            <p>
              <strong className="text-neutral-800 dark:text-white/80">No. We do not sell, trade, or rent your personal information to any third party.</strong> Contact form data is used exclusively to respond to your inquiry and is never shared for marketing purposes.
            </p>
          ),
        },
        {
          heading: 'Data Retention',
          body: (
            <p>
              Contact form submissions are retained only as long as necessary to respond to your inquiry. Analytics data is retained in aggregate, anonymized form. We do not store personally identifiable information beyond what is needed for the purpose it was collected.
            </p>
          ),
        },
        {
          heading: 'Your Rights',
          body: (
            <>
              <p>Depending on your location, you may have the right to:</p>
              <ul className="list-none space-y-1.5 mt-2">
                {[
                  'Request access to any personal data we hold about you',
                  'Request correction or deletion of your personal data',
                  'Opt out of any analytics or tracking',
                  'Withdraw consent at any time',
                ].map(item => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-[14px] text-neutral-400 dark:text-white/25 mt-0.5 flex-shrink-0">arrow_right</span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-2">
                To exercise any of these rights, contact us at{' '}
                <a href="mailto:support.webzen.tech@gmail.com" className="text-neutral-900 dark:text-white font-semibold hover:underline">support.webzen.tech@gmail.com</a>.
              </p>
            </>
          ),
        },
        {
          heading: 'Changes to This Policy',
          body: (
            <p>
              We reserve the right to update this Privacy Policy at any time. Changes will be posted on this page with an updated date. Continued use of the website after changes are posted constitutes acceptance of the revised policy.
            </p>
          ),
        },
      ]}
    />
  );
}