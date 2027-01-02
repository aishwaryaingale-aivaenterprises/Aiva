import Link from 'next/link';
import SEO from '@/components/SEO';

export const metadata = {
  title: 'Privacy Policy | AIVA Enterprises',
  description: 'Privacy Policy for AIVA Enterprises covering B2B export inquiry data, sample requests, analytics, and communication practices.',
  alternates: {
    canonical: '/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <SEO jsonLd={[{ "@context": "https://schema.org", "@type": "WebPage", "name": "Privacy Policy | AIVA Enterprises", "url": "https://www.aivaenterprises.com/privacy-policy" }]} />
      <section className="section-padding dark-section" style={{ paddingTop: '150px', minHeight: '100vh' }}>
        <div className="container" style={{ maxWidth: '860px', margin: '0 auto' }}>
          <h1 className="section-title text-light" style={{ fontSize: '2.5rem', marginBottom: '20px' }}>
            Privacy Policy
          </h1>
          <p className="text-light-dim" style={{ lineHeight: 1.75, marginBottom: '24px' }}>
            AIVA Enterprises (CBD Belapur, Navi Mumbai, Maharashtra, India) respects the privacy of our global B2B
            buyers, food manufacturers, and website visitors. This policy explains how we handle information submitted
            through our website and export inquiry channels.
          </p>
          <h2 className="text-light" style={{ fontSize: '1.35rem', marginBottom: '10px' }}>1. Information We Collect</h2>
          <p className="text-light-dim" style={{ lineHeight: 1.75, marginBottom: '20px' }}>
            When you request a bulk quotation, product specification sheet, Certificate of Analysis (COA), or sample,
            we collect the business contact details you voluntarily provide—such as your name, company name, business
            email, phone/WhatsApp number, destination port, and product requirements.
          </p>
          <h2 className="text-light" style={{ fontSize: '1.35rem', marginBottom: '10px' }}>2. How We Use Information</h2>
          <p className="text-light-dim" style={{ lineHeight: 1.75, marginBottom: '20px' }}>
            Your information is used solely to respond to B2B export inquiries, prepare FOB/CIF/CFR quotations, dispatch
            product samples, and coordinate international shipping documentation. We do not sell or rent your contact
            details to third parties.
          </p>
          <h2 className="text-light" style={{ fontSize: '1.35rem', marginBottom: '10px' }}>3. Analytics &amp; Cookies</h2>
          <p className="text-light-dim" style={{ lineHeight: 1.75, marginBottom: '28px' }}>
            We use Google Analytics 4 to understand aggregate website traffic and improve our product documentation.
            For privacy questions or data requests, contact{' '}
            <a href="mailto:enquire@aivaenterprises.com" style={{ color: 'var(--c-mango)' }}>enquire@aivaenterprises.com</a>.
          </p>
          <Link href="/contact" className="btn btn-primary">Contact Export Desk</Link>
        </div>
      </section>
    </>
  );
}
