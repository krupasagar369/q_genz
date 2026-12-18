import type { Metadata } from 'next';
import './globals.css';
const title = 'QGENZ DESIGN | Staffing, Executive Search & Business Solutions';
const description = 'QGENZ DESIGN provides permanent staffing, contract staffing, executive search, digital marketing, content creation and market research services.';
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
export const metadata: Metadata = { title, description, ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: '/' } } : {}), openGraph: { title, description, type: 'website', siteName: 'QGENZ DESIGN' }, twitter: { card: 'summary_large_image', title, description }, icons: { icon: '/brand/q-symbol.png' } };
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "QGENZ DESIGN",
    "slogan": "Engineer. Empower. Evolve.",
    "description": "QGENZ DESIGN provides permanent staffing, contract staffing, executive search, digital marketing, content creation and market research services.",
    "knowsAbout": [
      "Permanent staffing services",
      "Contract staffing solutions",
      "Content creation services",
      "Market research services",
      "Executive search services",
      "Digital marketing services"
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": [
      {
        "@type": "Service",
        "name": "Permanent Staffing",
        "description": "Connect with qualified full-time professionals who align with your company’s vision, goals and culture. Candidates are hired directly by your organization under your payroll.",
        "provider": {
          "@type": "Organization",
          "name": "QGENZ DESIGN"
        }
      },
      {
        "@type": "Service",
        "name": "Contract Staffing",
        "description": "Find qualified professionals for temporary projects, short-term roles and flexible workforce needs, hired directly by your organization.",
        "provider": {
          "@type": "Organization",
          "name": "QGENZ DESIGN"
        }
      },
      {
        "@type": "Service",
        "name": "Executive Search",
        "description": "Find experienced executives and senior leaders who can drive innovation, strategic direction and business growth.",
        "provider": {
          "@type": "Organization",
          "name": "QGENZ DESIGN"
        }
      },
      {
        "@type": "Service",
        "name": "Digital Marketing",
        "description": "Enhance your online presence and support business growth through tailored email marketing, content marketing and social media marketing strategies.",
        "provider": {
          "@type": "Organization",
          "name": "QGENZ DESIGN"
        }
      },
      {
        "@type": "Service",
        "name": "Content Creation",
        "description": "Engage your target audience through professional social media content, video production and graphic design that reflects your brand.",
        "provider": {
          "@type": "Organization",
          "name": "QGENZ DESIGN"
        }
      },
      {
        "@type": "Service",
        "name": "Market Research",
        "description": "Make informed business decisions through actionable market research, customer analysis, competitive analysis and industry trend analysis.",
        "provider": {
          "@type": "Organization",
          "name": "QGENZ DESIGN"
        }
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What services does QGENZ DESIGN offer?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "QGENZ DESIGN offers permanent staffing, contract staffing, executive search, digital marketing, content creation and market research services."
        }
      },
      {
        "@type": "Question",
        "name": "What talent sourcing solutions do you provide?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We provide permanent staffing, contract staffing and executive search tailored to your workforce requirements."
        }
      },
      {
        "@type": "Question",
        "name": "Can QGENZ DESIGN help businesses find leadership talent?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Our executive search services help businesses identify experienced leaders and senior-level professionals."
        }
      },
      {
        "@type": "Question",
        "name": "What is the difference between permanent and contract staffing?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Permanent staffing supports direct full-time hiring under your payroll, while contract staffing supports direct hiring for temporary and project-based roles."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide executive search services?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Our executive search services focus on identifying senior-level professionals and leadership talent aligned with business objectives."
        }
      },
      {
        "@type": "Question",
        "name": "Can QGENZ DESIGN help improve our digital presence?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our digital marketing and content creation services support businesses through email marketing, social media marketing, content marketing, video production and graphic design."
        }
      },
      {
        "@type": "Question",
        "name": "What market research services are available?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our market research services include customer analysis, competitive analysis and industry trend analysis."
        }
      },
      {
        "@type": "Question",
        "name": "How can I discuss my business requirements?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Submit your requirements through the website contact form to connect with the QGENZ DESIGN team."
        }
      }
    ]
  }
];
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
 return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet"/></head><body>{schemas.map((schema,i)=><script key={i} type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>)}{children}</body></html>;
}

