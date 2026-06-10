import { useParams, Navigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const PAGES: Record<string, { title: string; icon: string; sections: { heading: string; body: string }[] }> = {
  legal: {
    title: 'Legal Notice',
    icon: '⚖️',
    sections: [
      {
        heading: 'Company Information',
        body: `STREAKZ RESTAURANT Ltd is a company registered in England and Wales. Registered office: 12 Royal Court, Mayfair, London W1K 4AB. Company registration number: 12345678. VAT registration number: GB 123 4567 89.`,
      },
      {
        heading: 'Intellectual Property',
        body: `All content on this website, including but not limited to text, graphics, logos, photographs, and software, is the property of STREAKZ RESTAURANT Ltd and is protected by applicable intellectual property laws. Unauthorised use of any content from this website is strictly prohibited.`,
      },
      {
        heading: 'Liability',
        body: `STREAKZ RESTAURANT Ltd makes every effort to ensure the accuracy of information on this website, but cannot guarantee that all information is current or error-free. We accept no liability for any loss or damage arising from your use of this website or reliance on its content.`,
      },
      {
        heading: 'Governing Law',
        body: `These terms and conditions are governed by the laws of England and Wales. Any disputes arising from your use of this website will be subject to the exclusive jurisdiction of the courts of England and Wales.`,
      },
    ],
  },
  terms: {
    title: 'Terms of Use',
    icon: '📋',
    sections: [
      {
        heading: 'Acceptance of Terms',
        body: `By accessing and using this website, you accept and agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use this website.`,
      },
      {
        heading: 'Use of the Website',
        body: `This website is provided for your personal, non-commercial use only. You may not use this website for any unlawful purpose or in any way that could damage, disable, or impair the site. You must not attempt to gain unauthorised access to any part of the website.`,
      },
      {
        heading: 'Online Ordering',
        body: `Orders placed through this website are subject to confirmation by STREAKZ RESTAURANT. We reserve the right to refuse or cancel any order. Prices displayed are inclusive of VAT where applicable and are subject to change without notice.`,
      },
      {
        heading: 'User Conduct',
        body: `You agree not to post, upload, or transmit any content that is unlawful, harmful, threatening, abusive, harassing, defamatory, or otherwise objectionable. STREAKZ RESTAURANT reserves the right to remove any such content and terminate access where appropriate.`,
      },
      {
        heading: 'Changes to Terms',
        body: `STREAKZ RESTAURANT reserves the right to modify these terms at any time. Continued use of the website following any changes constitutes your acceptance of the new terms. It is your responsibility to review these terms periodically.`,
      },
    ],
  },
  privacy: {
    title: 'Privacy & Data Protection Policy',
    icon: '🔒',
    sections: [
      {
        heading: 'Data We Collect',
        body: `We collect information you provide directly to us, such as when you contact us via our contact form (name, email address, message), or when you place an order (table number, items ordered). We also collect usage data such as browser type, pages visited, and time spent on pages.`,
      },
      {
        heading: 'How We Use Your Data',
        body: `We use the information we collect to process your orders, respond to your enquiries, improve our services, and communicate with you about promotions and updates (only where you have consented). We do not sell your personal data to third parties.`,
      },
      {
        heading: 'Data Retention',
        body: `We retain your personal data only for as long as necessary to fulfil the purposes outlined in this policy, or as required by law. Order data is retained for 7 years for financial and tax purposes.`,
      },
      {
        heading: 'Your Rights',
        body: `Under UK GDPR, you have the right to access, rectify, or erase your personal data; to restrict or object to processing; and to data portability. To exercise these rights, please contact us at privacy@streakz.co.uk.`,
      },
      {
        heading: 'Data Security',
        body: `We implement appropriate technical and organisational measures to protect your personal data against unauthorised or unlawful processing, accidental loss, destruction, or damage.`,
      },
      {
        heading: 'Contact',
        body: `For any data protection enquiries, please contact our Data Protection Officer at privacy@streakz.co.uk or write to STREAKZ RESTAURANT Ltd, 12 Royal Court, Mayfair, London W1K 4AB.`,
      },
    ],
  },
  'quality-policy': {
    title: 'Quality & Environmental Policy',
    icon: '🌿',
    sections: [
      {
        heading: 'Our Quality Commitment',
        body: `STREAKZ RESTAURANT is committed to delivering the highest standards of food quality and customer service across all seven of our restaurants. We conduct regular quality audits, maintain rigorous food hygiene standards, and hold five-star ratings across all our branches.`,
      },
      {
        heading: 'Sourcing Standards',
        body: `We source ingredients from trusted British producers who share our commitment to quality and ethics. All our suppliers are regularly audited to ensure compliance with our standards for freshness, traceability, and animal welfare.`,
      },
      {
        heading: 'Environmental Responsibility',
        body: `We are committed to reducing our environmental impact. We minimise food waste through careful menu planning and composting programmes, use energy-efficient equipment throughout our kitchens, and source seasonal, local ingredients to reduce food miles.`,
      },
      {
        heading: 'Packaging & Waste',
        body: `All our takeaway packaging is made from recycled or sustainably sourced materials. We are working towards eliminating single-use plastics from all our branches by 2027. Food waste is separated for composting at all locations.`,
      },
      {
        heading: 'Continuous Improvement',
        body: `We regularly review our quality and environmental performance and set targets for improvement. Our team members receive ongoing training in food safety, quality standards, and environmental best practices.`,
      },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    icon: '🍪',
    sections: [
      {
        heading: 'What Are Cookies',
        body: `Cookies are small text files placed on your device when you visit our website. They help us understand how you use our site, remember your preferences, and improve your experience.`,
      },
      {
        heading: 'Types of Cookies We Use',
        body: `Essential cookies are necessary for the website to function (such as remembering your cart items and branch selection). Analytical cookies help us understand how visitors interact with the site so we can improve it. We do not use advertising or tracking cookies.`,
      },
      {
        heading: 'Managing Cookies',
        body: `You can control and delete cookies through your browser settings. Please note that disabling essential cookies may affect the functionality of our website, such as your ability to place orders.`,
      },
      {
        heading: 'Third-Party Cookies',
        body: `Our website includes an embedded Google Maps feature which may set cookies from Google. These are governed by Google's own privacy policy, available at policies.google.com.`,
      },
      {
        heading: 'Updates to This Policy',
        body: `We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated revision date.`,
      },
    ],
  },
};

export default function LegalPage({ page }: { page?: string }) {
  const params = useParams<{ page: string }>();
  const key = page ?? params.page ?? '';
  const content = PAGES[key];

  if (!content) return <Navigate to="/" />;

  return (
    <div style={{ minHeight: '100vh', background: '#1a0a00', color: '#f5e6d3' }}>
      <Navbar />

      <div style={{ marginTop: 60, padding: '60px 80px', maxWidth: 860, margin: '60px auto 0' }}>
        <div style={{ paddingTop: 40 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>{content.icon}</div>
          <h1 style={{ color: '#d4a017', fontSize: 40, marginBottom: 8 }}>{content.title}</h1>
          <p style={{ color: '#7a5a3a', fontSize: 14, marginBottom: 48 }}>
            Last updated: January 2026 · STREAKZ RESTAURANT Ltd
          </p>

          {content.sections.map((s) => (
            <div key={s.heading} style={{ marginBottom: 40 }}>
              <h2 style={{ color: '#d4a017', fontSize: 22, marginBottom: 14, paddingBottom: 10, borderBottom: '1px solid #2d1500' }}>
                {s.heading}
              </h2>
              <p style={{ color: '#c9b99a', fontSize: 15, lineHeight: 1.9, margin: 0 }}>{s.body}</p>
            </div>
          ))}

          <div style={{ background: '#2d1500', border: '1px solid #3d2500', borderRadius: 12, padding: 24, marginTop: 40 }}>
            <p style={{ color: '#9e7e5e', margin: 0, fontSize: 14 }}>
              Questions? Contact us at{' '}
              <a href="mailto:hello@streakz.co.uk" style={{ color: '#d4a017' }}>hello@streakz.co.uk</a>
              {' '}or write to STREAKZ RESTAURANT Ltd, 12 Royal Court, Mayfair, London W1K 4AB.
            </p>
          </div>
        </div>
      </div>

      <div style={{ height: 60 }} />
      <Footer />
    </div>
  );
}
