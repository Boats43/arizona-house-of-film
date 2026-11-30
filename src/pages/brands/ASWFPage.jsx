import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BreadcrumbSchema from '@/components/SEO/BreadcrumbSchema.jsx';
import EstimatorCTA from '../../components/EstimatorCTA';
import { Button } from '@/components/ui/button';
import { aswfSeries, aswfProducts, aswfNfrcUrl } from '@/data/aswfFilms';

const ASWFPage = () => {
  const pageTitle = 'ASWF Window Film Arizona | American Standard Window Films | ROC #314088';
  const metaDescription = 'ASWF (American Standard Window Films) architectural, solar, safety, anti-graffiti and design films, plus Reflect Guard turf-burn film. Made in the USA. Installed and supplied across Arizona. ROC #314088.';
  const canonicalUrl = 'https://arizonahouseoffilm.com/brands/aswf';
  const ogImage = 'https://arizonahouseoffilm.com/og-image.jpg';

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'ASWF Window Film Installation and Supply Arizona',
    serviceType: 'Window Film Installation',
    provider: {
      '@type': 'LocalBusiness',
      '@id': 'https://arizonahouseoffilm.com',
      name: 'Arizona House of Film',
    },
    areaServed: { '@type': 'State', name: 'Arizona' },
    description: metaDescription,
    url: canonicalUrl,
  };

  const faqData = [
    {
      question: 'What is ASWF window film?',
      answer: 'ASWF stands for American Standard Window Films. The films are manufactured in Las Vegas, Nevada and made in the USA. The range covers Exclusive, Dual Reflective, Solar and Design series, clear and solar safety film, anti-graffiti film, and Reflect Guard, an exterior turf-burn film.',
    },
    {
      question: 'Does Arizona House of Film install and supply ASWF films?',
      answer: 'Yes. We install and supply ASWF films across Arizona under ROC #314088. Supply-only and drop-ship orders are available — contact us at (480) 788-1591 or through our quote form.',
    },
    {
      question: 'What is Reflect Guard film?',
      answer: 'Reflect Guard is an ASWF exterior film for turf burn — damage to artificial turf and other surfaces caused by sunlight reflected off windows. It is a 4 mil film with 70% visible light transmission, 40% absorption and low interior and exterior reflectivity, and carries a 3-year limited warranty. It is safe on the exterior of Low-E and laminated glass.',
    },
    {
      question: 'Can I add interior window film over Reflect Guard?',
      answer: 'Not without consequences. Any interior film added later voids the Reflect Guard warranty. If you also want interior heat or privacy film, tell us up front so we can plan the glass as a whole.',
    },
    {
      question: 'Which safety standards apply to ASWF Crystal Guard safety film?',
      answer: 'ASWF Crystal Guard safety film comes in 4, 7, 8, 12, 16, 18, 21 and 24 mil. The 8 and 12 mil films are listed to ANSI Z97, the 16 mil to UL 972, and the 21 and 24 mil to ASTM F3561 Level 2.',
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqData.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  const reflectGuard = aswfProducts.find((p) => p.name === 'Reflect Guard');

  const warrantyItems = [
    'Residential: lifetime (original owner) on Exclusive, Dual Reflective, Solar (except Moonlight), Safety and Solar Safety films.',
    'Commercial: 15 years for Aurora, Nature, Horizon and Reflection; 10 years for Twilight, Illusion, Daydream, Sky, Legacy, Firewall, Safety and Solar Safety.',
    '5 years residential and commercial: Moonlight and Design series.',
    'Anti-Graffiti: 4-year limited (product and labor years 1-2, product only years 3-4).',
    'Reflect Guard: 3-year limited.',
    'Exterior versions of Crystal Guard, Nature, Legacy and Reflection: 3 years.',
    'Thermal shock fracture and seal failure coverage is available on qualifying films and glass; limits and deductibles apply.',
  ];

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={ogImage} />
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <BreadcrumbSchema items={[
        { name: 'Home', path: '/' },
        { name: 'Brands', path: '/brands' },
        { name: 'ASWF Window Film', path: '/brands/aswf' },
      ]} />

      <main id="main-content" className="bg-slate-950 min-h-screen">
        {/* HERO */}
        <section className="py-24 bg-slate-950 border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <span className="inline-block px-4 py-1 bg-green-500 text-slate-950 font-black text-xs mb-6 uppercase tracking-widest">
              Made in the USA &bull; ROC #314088
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 uppercase leading-[0.85] tracking-tighter">
              ASWF Window Film &mdash; Arizona
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mb-10 leading-relaxed font-medium">
              ASWF films we install and supply across Arizona. American Standard Window Films are manufactured in Las Vegas, Nevada. Supply-only and drop-ship orders available &mdash; contact us.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white px-10 h-16 text-xl font-black rounded-none transition-all shadow-xl"
              >
                <Link to="/get-a-quote">Get a Quote &rarr;</Link>
              </Button>
              <a
                href="tel:480-788-1591"
                className="flex items-center gap-3 px-8 h-16 border-2 border-white text-white font-black hover:bg-white hover:text-slate-950 transition-all text-lg"
              >
                Call 480-788-1591
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-black text-slate-950 uppercase tracking-tighter mb-6">
              About ASWF
            </h2>
            <p className="text-slate-700 text-lg leading-relaxed max-w-4xl mb-4">
              ASWF is American Standard Window Films, manufactured in Las Vegas, Nevada and made in the USA. The range covers Exclusive, Dual Reflective, Solar and Design series, clear and solar safety film, anti-graffiti film, and Reflect Guard, an exterior film for turf burn.
            </p>
            <p className="text-slate-700 text-lg leading-relaxed max-w-4xl">
              ASWF films we install and supply across Arizona. Homeowners, property managers and contractors can request installation, or supply-only and drop-ship orders. Call <a href="tel:480-788-1591" className="text-green-700 font-bold">480-788-1591</a> or use the <Link to="/get-a-quote" className="text-green-700 font-bold underline">quote form</Link>.
            </p>
          </div>
        </section>

        {/* REFLECT GUARD */}
        <section className="py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-black text-slate-950 uppercase tracking-tighter mb-6">
              Reflect Guard &mdash; Exterior Turf-Burn Film
            </h2>
            <p className="text-slate-700 text-lg leading-relaxed max-w-4xl mb-8">
              Sunlight reflected off windows can melt or discolor artificial turf and other surfaces. Reflect Guard is applied to the exterior of the glass to reduce that reflection.
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mb-6">
              {reflectGuard.specs.map((s) => (
                <li key={s} className="border-l-4 border-green-500 p-4 bg-white text-slate-800 font-semibold text-sm">{s}</li>
              ))}
            </ul>
            <p className="text-slate-600 text-sm">Spec sheet available on request.</p>
          </div>
        </section>

        {/* PRODUCT TABLE */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-black text-slate-950 uppercase tracking-tighter mb-6">
              ASWF Product Lines
            </h2>
            <p className="text-slate-700 text-lg leading-relaxed max-w-4xl mb-8">
              Every ASWF film we install and supply, with shade, thickness and measured performance. Spec sheets available on request.
            </p>
            <div className="overflow-x-auto max-w-full border border-slate-200 rounded-lg">
              <table className="w-full min-w-[1100px] text-sm border-collapse bg-white">
                <thead>
                  <tr className="bg-slate-900 text-white text-left">
                    <th className="px-4 py-3 font-black uppercase text-xs tracking-wider whitespace-nowrap">Series</th>
                    <th className="px-4 py-3 font-black uppercase text-xs tracking-wider whitespace-nowrap sticky left-0 z-10 bg-slate-900">Film</th>
                    <th className="px-4 py-3 font-black uppercase text-xs tracking-wider">Shade</th>
                    <th className="px-4 py-3 font-black uppercase text-xs tracking-wider">Thickness</th>
                    <th className="px-4 py-3 font-black uppercase text-xs tracking-wider">Measured VLT %</th>
                    <th className="px-4 py-3 font-black uppercase text-xs tracking-wider">TSER %</th>
                    <th className="px-4 py-3 font-black uppercase text-xs tracking-wider">Glare Reduction %</th>
                    <th className="px-4 py-3 font-black uppercase text-xs tracking-wider">SHGC</th>
                    <th className="px-4 py-3 font-black uppercase text-xs tracking-wider">Exterior Reflectance %</th>
                    <th className="px-4 py-3 font-black uppercase text-xs tracking-wider">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {aswfProducts.map((p, i) => {
                    const series = aswfSeries.find((x) => x.id === p.series);
                    return (
                      <tr key={p.series + '-' + p.name + '-' + p.shade + '-' + p.mil + '-' + i} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                        <td className="px-4 py-3 text-slate-500 font-semibold whitespace-nowrap">{series.name}</td>
                        <td className={'px-4 py-3 font-bold text-slate-900 whitespace-nowrap sticky left-0 z-10 ' + (i % 2 === 0 ? 'bg-white' : 'bg-slate-50')}>{p.name}</td>
                        <td className="px-4 py-3 text-slate-700">{p.shade ?? '—'}</td>
                        <td className="px-4 py-3 text-slate-700">{p.mil} mil</td>
                        {p.perf ? (
                          <>
                            <td className="px-4 py-3 text-slate-700">{p.perf.vlt}</td>
                            <td className="px-4 py-3 text-slate-700">{p.perf.tser}</td>
                            <td className="px-4 py-3 text-slate-700">{p.perf.glare}</td>
                            <td className="px-4 py-3 text-slate-700">{p.perf.shgc}</td>
                            <td className="px-4 py-3 text-slate-700">{p.perf.ext}</td>
                          </>
                        ) : (
                          <td colSpan={5} className="px-4 py-3 text-slate-500 italic">{p.perfText || 'Spec sheet on request'}</td>
                        )}
                        <td className="px-4 py-3 text-slate-700">{p.note || '—'}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="text-slate-600 text-sm mt-4">Performance data from ASWF, measured on 1/4-inch clear glass, for comparison purposes.</p>
            <p className="text-sm mt-2"><a href={aswfNfrcUrl} target="_blank" rel="noopener noreferrer" className="text-green-700 font-bold underline">ASWF NFRC certified films</a></p>
          </div>
        </section>

        {/* WARRANTY */}
        <section className="py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-black text-slate-950 uppercase tracking-tighter mb-6">
              ASWF Warranty
            </h2>
            <ul className="space-y-3 max-w-4xl mb-8">
              {warrantyItems.map((w) => (
                <li key={w} className="border-l-4 border-green-500 p-4 bg-white text-slate-800 text-sm font-semibold">{w}</li>
              ))}
            </ul>
            <p className="max-w-4xl border-2 border-slate-900 bg-white p-5 text-slate-900 font-black">
              ASWF&rsquo;s warranty applies only when the film is installed by a professional installer. Supply-only orders installed by the buyer are not covered by the manufacturer&rsquo;s warranty.
            </p>
          </div>
        </section>

        <EstimatorCTA />

        {/* FAQ */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-black text-slate-950 uppercase tracking-tighter mb-8">
              Frequently Asked Questions &mdash; ASWF Window Film
            </h2>
            <div className="space-y-6 max-w-4xl">
              {faqData.map((faq, i) => (
                <div key={i} className="border-b border-slate-200 pb-6">
                  <h3 className="font-black text-slate-900 text-lg mb-2">{faq.question}</h3>
                  <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-slate-950 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-6">
              Get an ASWF Quote
            </h2>
            <p className="text-slate-300 text-lg font-medium max-w-2xl mx-auto mb-10">
              Installation, supply-only and drop-ship orders available across Arizona. Licensed ROC #314088.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                asChild
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white px-10 h-16 text-xl font-black rounded-none transition-all shadow-xl"
              >
                <Link to="/get-a-quote">Request Quote</Link>
              </Button>
              <a
                href="tel:480-788-1591"
                className="flex items-center gap-3 px-8 h-16 border-2 border-white text-white font-black hover:bg-white hover:text-slate-950 transition-all text-lg"
              >
                Call 480-788-1591
              </a>
            </div>
          </div>
        </section>

        {/* INTERNAL LINKS */}
        <section className="mt-10 border-t border-slate-200 pt-6 pb-4">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4">Related Resources</p>
            <div className="flex flex-wrap gap-3 text-sm">
              <Link to="/brands" className="text-green-700 underline">All Film Brands</Link>
              <Link to="/security-window-film-phoenix" className="text-green-700 underline">Security Window Film</Link>
              <Link to="/anti-graffiti-film-phoenix" className="text-green-700 underline">Anti-Graffiti Film</Link>
              <Link to="/glare-reduction-window-film-phoenix" className="text-green-700 underline">Glare Reduction Film</Link>
              <Link to="/window-film-distributor-phoenix" className="text-green-700 underline">Window Film Distributor Phoenix</Link>
              <Link to="/ai-window-film-estimator" className="text-green-700 underline">AI Estimator</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default ASWFPage;
