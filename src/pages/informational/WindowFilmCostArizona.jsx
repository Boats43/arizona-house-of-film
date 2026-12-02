import { Helmet } from 'react-helmet-async';
import BreadcrumbSchema from '../../components/SEO/BreadcrumbSchema';
import { Link } from 'react-router-dom';
import EstimatorCTA from '../../components/EstimatorCTA';

export default function WindowFilmCostArizona() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How much does residential window tinting cost in Phoenix?",
        "acceptedAnswer": { "@type": "Answer", "text": "$8–$18 per sq ft installed. Most Phoenix homes average $800–$2,500 total depending on film type and window count. Ceramic films run $13–18/sq ft. We provide free on-site estimates — call (480) 788-1591." }
      },
      {
        "@type": "Question",
        "name": "How much does commercial window film cost in Arizona?",
        "acceptedAnswer": { "@type": "Answer", "text": "Commercial projects are quoted by scope and square footage. Small retail or office installs typically start around $3,500. Large commercial perimeters — multi-story buildings, campuses — run $15,000–$45,000+. We provide free commercial estimates with NFRC documentation." }
      },
      {
        "@type": "Question",
        "name": "Does window film qualify for SRP or APS rebates in Arizona?",
        "acceptedAnswer": { "@type": "Answer", "text": "Yes. Qualifying ceramic and spectrally selective films meet SRP Business Solutions energy efficiency rebate requirements. APS does not offer a window film rebate. Arizona House of Film gives APS customers a $1 per sq ft credit on the invoice. We provide the NFRC-rated data sheets required for rebate applications during your free estimate." }
      },
      {
        "@type": "Question",
        "name": "Is ceramic window film worth the higher cost in Arizona?",
        "acceptedAnswer": { "@type": "Answer", "text": "Yes — in Arizona's 115°F heat, ceramic film delivers the best long-term ROI. It rejects up to 84% of infrared heat, lasts 15–25 years, and doesn't interfere with cell or WiFi signals. The higher upfront cost is offset by $250–$725 in annual cooling savings and significantly longer lifespan than dyed or carbon films." }
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>Window Film Cost Arizona 2026 | $8–$22/sqft</title>
        <meta name="description" content="Window film costs $8–$18/sqft for homes, $6–$18/sqft commercial in Arizona. Ceramic from $13/sqft. SRP rebate eligible. Free estimate — (480) 788-1591." />
        <link rel="canonical" href="https://arizonahouseoffilm.com/window-film-cost-arizona" />
        <meta property="og:title" content="Window Tinting Cost Arizona 2026 | $8–$18/sq ft" />
        <meta property="og:description" content="Window film costs $8–$18/sq ft for homes, $6–$18/sq ft for commercial in Arizona. Ceramic from $13/sq ft. SRP rebate eligible. Free estimate." />
        <meta property="og:url" content="https://arizonahouseoffilm.com/window-film-cost-arizona" />
        <meta property="og:image" content="https://arizonahouseoffilm.com/og-image.jpg" />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Window Tinting Cost Arizona 2026 | $8–$18/sq ft" />
        <meta name="twitter:description" content="Window film costs $8–$18/sq ft for homes, $6–$18/sq ft for commercial in Arizona. Ceramic from $13/sq ft. SRP rebate eligible. Free estimate." />
        <meta name="twitter:image" content="https://arizonahouseoffilm.com/og-image.jpg" />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://arizonahouseoffilm.com/' },
        { name: 'Window Film Cost Arizona', url: 'https://arizonahouseoffilm.com/window-film-cost-arizona' }
      ]} />
      <main className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8">Window Film Cost in Arizona — What to Expect in 2026</h1>

        <section className="mb-12">
          <h2 className="text-2xl font-black uppercase tracking-tight mb-4">Residential Window Film Cost in Phoenix</h2>
          <p className="text-lg text-slate-700 mb-4">Residential window film in Phoenix costs <strong>$8–$18 per square foot installed</strong>. Most homes average <strong>$800–$2,500 total</strong> depending on film type, window count, and access difficulty. South and west-facing windows deliver the highest ROI and are where most homeowners start.</p>
          <p className="text-lg text-slate-700">Factors that affect residential pricing include film technology (dyed vs ceramic), number of windows, window size and accessibility, and whether dual-pane glass assessment is required.</p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-black uppercase tracking-tight mb-4">Commercial Window Film Cost in Arizona</h2>
          <p className="text-lg text-slate-700 mb-4">Commercial window film projects range from <strong>$3,500 for small retail or office installs</strong> to <strong>$15,000–$45,000+</strong> for large commercial perimeters including multi-story buildings and campus installations. Commercial projects are quoted per square foot based on scope, film specification, and SHGC/NFRC documentation requirements.</p>
          <p className="text-lg text-slate-700">All commercial estimates include NFRC documentation for COMcheck compliance and energy rebate applications. See <Link to="/commercial-window-tinting-scottsdale" className="text-blue-700 underline hover:text-blue-900">Scottsdale commercial window film pricing</Link> for project-specific ranges in the Scottsdale market.</p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-black uppercase tracking-tight mb-4">Film Type Cost Breakdown</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-slate-300 text-left">
              <thead>
                <tr className="bg-slate-100">
                  <th className="border border-slate-300 px-4 py-3 font-black uppercase text-sm">Film Type</th>
                  <th className="border border-slate-300 px-4 py-3 font-black uppercase text-sm">Cost per Sq Ft</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                <tr><td className="border border-slate-300 px-4 py-3">Dyed Film</td><td className="border border-slate-300 px-4 py-3">$8–$10</td></tr>
                <tr><td className="border border-slate-300 px-4 py-3">Carbon Film</td><td className="border border-slate-300 px-4 py-3">$10–$13</td></tr>
                <tr><td className="border border-slate-300 px-4 py-3">Ceramic Film</td><td className="border border-slate-300 px-4 py-3">$13–$18</td></tr>
                <tr><td className="border border-slate-300 px-4 py-3">Security Film (8 mil)</td><td className="border border-slate-300 px-4 py-3">$15–$22</td></tr>
                <tr><td className="border border-slate-300 px-4 py-3">Decorative Film</td><td className="border border-slate-300 px-4 py-3">$12–$20</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <EstimatorCTA />

        <section className="mb-12">
          <h2 className="text-2xl font-black uppercase tracking-tight mb-4">What Affects the Final Price</h2>
          <ul className="list-disc pl-6 text-lg text-slate-700 space-y-2">
            <li><strong>Glass condition</strong> — older glass may require additional preparation or seal assessment</li>
            <li><strong>Access height</strong> — second-story and above windows require ladder or lift access</li>
            <li><strong>Film specification</strong> — ceramic and security films cost more than dyed or carbon</li>
            <li><strong>Dual-pane assessment</strong> — we verify thermal compatibility before installing on dual-pane windows</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-black uppercase tracking-tight mb-4">SRP Rebates and the APS Credit Can Offset Cost</h2>
          <p className="text-lg text-slate-700 mb-4">Qualifying ceramic and spectrally selective window films meet SRP Business Solutions energy efficiency rebate program requirements. APS does not offer a window film rebate. Arizona House of Film gives APS customers a $1 per sq ft credit on the invoice. We identify rebate-eligible films during your estimate and provide the NFRC-rated data sheets required for rebate applications.</p>
          <p className="text-lg text-slate-700">Combined with annual cooling savings of $250–$725, rebates can significantly reduce the effective cost of window film installation. Learn more in our <Link to="/blog/solar-window-film-phoenix-az" className="text-blue-600 hover:underline">solar window film Phoenix</Link> guide.</p>
        </section>

        <section className="bg-slate-100 p-8 rounded-lg">
          <h2 className="text-2xl font-black uppercase tracking-tight mb-4">Get a Free On-Site Estimate</h2>
          <p className="text-lg text-slate-700 mb-4">Every property is different. We provide free on-site estimates with film samples, glass assessment, and written pricing — no obligation. Licensed ROC #314088.</p>
          <p className="text-lg font-bold mb-4">Call <a href="tel:4807881591" className="text-blue-600 hover:underline">(480) 788-1591</a> or <Link to="/contact" className="text-blue-600 hover:underline">schedule online</Link>.</p>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-black uppercase tracking-tight mb-6">Frequently Asked Questions</h2>
          {faqSchema.mainEntity.map((faq, i) => (
            <div key={i} className="mb-6 border-b border-slate-200 pb-6">
              <h3 className="text-lg font-bold mb-2">{faq.name}</h3>
              <p className="text-slate-700">{faq.acceptedAnswer.text}</p>
            </div>
          ))}
        </section>
      </main>
    </>
  );
}
