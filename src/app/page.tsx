import { Footer } from "@/components/Footer";
import { StickyBar } from "@/components/StickyBar";
import { Header } from "@/components/Header";
import { sections } from "@/components/Sections";
import { site } from "@/config/site.config";

export default function Page() {
  const ld = { "@context": "https://schema.org", "@type": "LocalBusiness", name: site.name, description: site.description, url: site.url, telephone: site.phone, email: site.email, founder: site.founder, areaServed: site.areas, address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.region }, sameAs: site.social.map((s) => s.href) };
  return (
    <>
      <a href="#main" className="sr-only z-50 rounded-full bg-primary px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>
      <Header />
      <main id="main"><div id="top" />{site.order.map((id) => { const S = sections[id]; return <S key={id} />; })}</main>
      <Footer />
      <StickyBar />
    </>
  );
}
