import React from 'react';
import { Helmet } from 'react-helmet-async';
import BreadcrumbSchema from '@/components/SEO/BreadcrumbSchema.jsx';
import { useParams, Link } from 'react-router-dom';
import { Building, Utensils, School, Stethoscope, Hotel, Briefcase, Warehouse, ArrowLeft, Sun, Shield, Sparkles } from 'lucide-react';
import NotFound from '@/pages/NotFound';
import { Button } from '@/components/ui/button';

const industriesData = {
  'office-buildings': {
    title: 'Office Buildings',
    icon: Briefcase,
    content: `In the competitive commercial landscape of Arizona, creating a comfortable and productive work environment is paramount. Window film for office buildings offers a multi-faceted solution to common workplace challenges. By significantly reducing solar heat gain, our films help maintain a consistent and pleasant temperature throughout the day, which can lower your reliance on HVAC systems and lead to substantial energy savings — typically 20–30% on cooling costs.

Glare reduction is a major operational benefit, minimizing eye strain for employees working on computers, reducing headaches, and improving overall workplace comfort and productivity. Studies show that temperature-regulated, glare-free offices directly improve employee output and reduce absenteeism.

Privacy is another key advantage. Frosted and decorative films can be applied to conference room glass and private offices to create confidential spaces without sacrificing natural light. One-way solar films allow employees to see out while preventing outside observers from viewing sensitive work or operations.

Arizona House of Film is licensed ROC #314088 and has completed office installations for single-suite tenants, multi-floor corporate campuses, and Class A commercial towers across Phoenix, Scottsdale, and Tempe. We schedule installations during off-hours to avoid disrupting your team and complete most office projects within 1–2 days.`,
    testimonial: `"Arizona House of Film transformed our office. The reduced glare is a game-changer for our team, and our summer energy bills have noticeably dropped." - Mark T., Phoenix Office Manager`,
  },
  'retail-stores': {
    title: 'Retail Stores',
    icon: Building,
    content: `For retail businesses, presentation and protection are everything. Our specialized window films are designed to address the unique needs of storefronts. One of the most critical benefits is the 99.9% UV radiation blockage, which prevents valuable merchandise in window displays from fading and damage, thereby protecting your inventory and preserving its value over time.

Anti-glare films enhance the customer shopping experience by making it easier to see into your store and view products without distracting reflections. Customers who can see clearly into your space are more likely to enter — making window film a marketing investment as well as a protection strategy.

Anti-graffiti film provides a cost-effective solution for high-traffic retail locations. Instead of replacing etched or tagged glass, the sacrificial film is simply swapped out at a fraction of the replacement cost. Security film is a powerful deterrent against smash-and-grab theft — by holding shattered glass together, it delays forced entry and gives alarm systems time to respond.

Arizona House of Film is licensed ROC #314088 and serves retail environments from boutiques to shopping centers across Phoenix metro and greater Arizona.`,
    testimonial: `"The UV film has saved thousands in potential merchandise damage. Plus, the anti-graffiti layer is a lifesaver in our high-traffic location." - Jessica P., Boutique Owner`,
  },
  'restaurants': {
    title: 'Restaurants',
    icon: Utensils,
    content: `The ambiance of a restaurant is just as important as the food it serves. Window film can dramatically improve the dining experience for your patrons. By controlling heat and glare, especially for tables near windows, you ensure that every seat in the house is a comfortable one, free from intense Arizona sun or blinding afternoon light.

Our ceramic solar films reject heat through infrared blocking, not by darkening the glass — so your dining room maintains its bright, inviting atmosphere while guests at window tables stop complaining about heat and squinting. This is especially important for west and south-facing dining rooms during Arizona's long summer afternoons when the sun is at its most intense.

Decorative films on entrance glass, partitions, and bar fronts can define zones within your restaurant, add a premium aesthetic, and create privacy where needed — all without construction or glass replacement costs.

We offer flexible after-hours installation scheduling to ensure your service operations are never interrupted. Arizona House of Film is licensed ROC #314088 and has served restaurant and hospitality clients across Phoenix, Scottsdale, Tempe, and the greater Arizona market.`,
    testimonial: `"Our customers love the comfortable atmosphere now. No more complaints about glare during lunch service. The decorative film on our entrance looks amazing too!" - Carlos G., Restaurant Owner`,
  },
  'medical-facilities': {
    title: 'Medical Facilities',
    icon: Stethoscope,
    content: `Privacy and safety are non-negotiable in medical and healthcare settings. Our window films provide an effective and HIPAA-supporting solution for enhancing patient confidentiality in waiting rooms, consultation areas, examination rooms, and patient rooms. Frosted, opaque, and one-way privacy films can be applied to glass partitions and exterior windows to obscure views while still allowing natural light to create a healing, open environment.

Safety film is critical in medical settings where glass breakage can create dangerous environments for patients, staff, and visitors. Our safety films hold shattered glass in place, preventing injury from broken windows, accidental impacts, or adverse weather events common in Arizona.

Solar control films protect patient recovery areas and therapy spaces from excessive heat and glare while maintaining the bright, natural light environment that supports healing and patient comfort. UV-blocking film also protects valuable medical equipment, upholstery, and interior finishes from sun damage.

Arizona House of Film is licensed ROC #314088 and understands the operational demands of healthcare facilities. We work in occupied clinical environments using phased installation schedules that minimize disruption to patient care. Full compliance documentation is provided upon request.`,
    testimonial: `"The privacy films were essential for our new clinic to ensure patient confidentiality. The installation was professional and discreet." - Dr. Emily R., Clinic Director`,
  },
  'educational-institutions': {
    title: 'Educational Institutions',
    icon: School,
    content: `Creating a safe and conducive learning environment is the top priority for any educational institution. Window films offer a dual benefit of enhanced security and improved classroom conditions. Our robust safety and security films are a critical component of modern school safety protocols, as they hold shattered glass in place to delay intruders and mitigate injury from impacts or severe weather.

Our films are tested to ANSI Z97.1 and CPSC 16 CFR 1201 standards, meeting the safety glazing certifications required by many Arizona school districts. We provide full compliance documentation with every installation.

In classrooms, anti-glare solar films dramatically improve learning conditions by reducing the washout effect on smartboards, projector screens, and computer monitors — a change that teachers consistently report improves student engagement and attention throughout the school day.

Solar heat control is also an energy efficiency priority for Arizona school districts operating large facilities in extreme heat. Film installations can reduce cooling costs by 20–30%, helping stretch limited public education budgets. Summer break provides an ideal installation window to complete projects before fall semester without any classroom disruption. Arizona House of Film is licensed ROC #314088.`,
    testimonial: `"The security film gives our staff and parents peace of mind. In the classrooms, teachers have reported less glare on smartboards, which is a huge plus." - David Chen, School Principal`,
  },
  'government-buildings': {
    title: 'Government Buildings',
    icon: Briefcase,
    content: `Arizona government facilities — from courthouses and municipal offices to law enforcement buildings and critical infrastructure — have unique and stringent requirements for security, energy efficiency, and privacy. Arizona House of Film is licensed ROC #314088 and has experience working with city, county, and state facility managers across Arizona, including formal government procurement processes.

Our bomb-blast mitigation films are tested to GSA TS01-2003 and UFC 4-010-01 standards, engineered to contain glass fragmentation during explosive events and protect building occupants. These films do not obstruct views or alter the building's external appearance, while dramatically improving occupant safety in courthouses, police stations, and government office buildings.

Energy efficiency is a mandate for government facilities operating under sustainability requirements and taxpayer scrutiny. Our solar control films reduce HVAC cooling loads by 20–30%, helping Arizona government buildings meet energy efficiency targets. We provide full performance documentation compatible with LEED certification, energy audits, and government reporting requirements.

Privacy is essential for sensitive government operations. One-way and frosted films prevent outside observation of workspaces, secure areas, and meeting rooms. We work within standard government procurement frameworks including RFP, sole-source documentation, and cooperative purchasing agreements.`,
    testimonial: `"The blast-mitigation film installation was completed on schedule and met all our procurement specifications. ROC licensed and professional throughout." - City of Phoenix Facilities Manager`,
  },
  'hotels-hospitality': {
    title: 'Hotels & Hospitality',
    icon: Hotel,
    content: `Arizona's extreme summer heat — regularly exceeding 115°F — makes west and south-facing hotel rooms uncomfortable for guests without the right solar protection. Arizona House of Film provides commercial-grade ceramic window film for hotels, resorts, and hospitality properties across Phoenix, Scottsdale, and the broader Arizona market.

Our solar control films reduce room temperatures by 10–15°F on sun-facing exposures, eliminating guest complaints about heat and glare without requiring blackout curtains that block the premium views guests expect. HVAC systems run less frequently, and SRP utility rebate programs may be available for qualifying hotel installations, improving your overall return on investment. APS does not offer a window film rebate. Arizona House of Film gives APS customers a $1 per sq ft credit on the invoice.

For spa facilities, bathrooms, fitness centers, and glass-walled amenity spaces, our decorative frosted and etched films create privacy and a luxury aesthetic while maintaining natural light. Custom patterns can be matched to your existing décor for seamless integration across the property.

We schedule installation around your occupancy — working room by room with advance notification — to minimize any disruption to guests. After-hours scheduling handles common areas, lobbies, and restaurants. UV-blocking films also protect your furniture, carpet, and interior finishes from Arizona sun damage, extending their lifespan between costly refurbishments. Licensed ROC #314088.`,
    testimonial: `"Our west-facing rooms used to be unbearable in summer. After the ceramic film install, guest complaints dropped to zero and our HVAC costs dropped 22%." - Scottsdale Hotel Operations Director`,
  },
  'warehouses': {
    title: 'Warehouses',
    icon: Warehouse,
    content: `Arizona warehouses and distribution centers face a unique challenge: massive sun-exposed skylights and perimeter windows drive interior temperatures well above OSHA comfort guidelines, threatening both worker safety and temperature-sensitive inventory. Arizona House of Film has served industrial clients across Phoenix, Mesa, Gilbert, and Tucson with commercial-grade window film engineered for large-format industrial installations.

Our solar control films block up to 84% of solar heat gain, dramatically reducing the cooling load for large open warehouse spaces where HVAC is a major operating expense. For a 50,000 sq ft distribution center, annual cooling savings typically range from $8,000 to $20,000 — with installation costs recovered in 12–24 months.

Temperature-sensitive products — pharmaceuticals, electronics, food products, and raw materials with strict storage requirements — are protected from afternoon solar heat spikes that can damage inventory and trigger costly waste or product spoilage events.

Our safety films prevent dangerous glass fragmentation in compliance with OSHA 29 CFR 1910.23 glazing requirements, protecting workers near windows and skylights from glass-related injuries. Films are available in configurations compatible with metal-framed industrial windows subject to high thermal expansion in Arizona's extreme heat. Licensed ROC #314088. Contact us for a no-obligation commercial site assessment.`,
    testimonial: `"The warehouse film paid for itself in 14 months through reduced cooling costs alone. Our inventory is no longer at risk from afternoon heat spikes." - Phoenix Distribution Center Manager`,
  },
};

const faqsBySlug = {
  'office-buildings': [
    { question: 'How much can window film reduce office cooling costs?', answer: 'High-performance ceramic window films can reduce HVAC cooling loads by 20–30% in Arizona office buildings. For a 5,000 sq ft office suite, that typically translates to $1,500–$3,500 in annual savings depending on sun exposure and window coverage.' },
    { question: 'Will film affect natural light in our workspace?', answer: 'No. Modern ceramic films reject solar heat through infrared blocking, not by darkening the glass. Your workspace retains full natural light while employees benefit from dramatically reduced glare and heat at their workstations.' },
    { question: 'Can you install without disrupting office operations?', answer: 'Absolutely. We schedule installations around your business hours — evenings, weekends, or during low-occupancy periods. Most office suites are completed within 1–2 days with no need to vacate the space.' },
  ],
  'retail-stores': [
    { question: 'How does window film protect merchandise from fading?', answer: 'Our films block 99.9% of UV radiation, the primary cause of merchandise fading. Display window products, clothing, and artwork that previously degraded in weeks will maintain their color and value significantly longer, protecting your inventory investment.' },
    { question: 'What is anti-graffiti film and how does it work?', answer: 'Anti-graffiti film is a sacrificial clear layer applied to the exterior of glass. When tagged with markers or spray paint, only the film is removed and replaced — protecting the underlying glass and eliminating costly glass replacement bills.' },
    { question: 'Can film be applied to storefront doors as well?', answer: 'Yes. We apply film to all glass surfaces including entry doors, sidelights, transoms, and glass fixtures. Door film must allow sufficient visibility for safety and code compliance, which we assess during the free site evaluation.' },
  ],
  'restaurants': [
    { question: 'Will tinting make our dining room too dark?', answer: 'No. We use ceramic solar films that reject heat through infrared technology, not by reducing visible light transmission. Your dining room feels cooler without appearing darker — guests near windows will simply be more comfortable.' },
    { question: 'Can you install after restaurant hours?', answer: 'Yes. We regularly schedule restaurant installations after close or before open. Most dining rooms and bar areas can be completed within a single overnight session to ensure zero impact on your service day.' },
    { question: 'Do films help with outdoor patio heat as well?', answer: 'Films are most effective on enclosed glazed glass. For semi-enclosed patios with glass or polycarbonate overhead panels, our solar films are highly effective. For fully open-air patios, we offer UV shade film solutions for overhead glazing.' },
  ],
  'medical-facilities': [
    { question: 'Are privacy films HIPAA compliant?', answer: 'Our frosted and one-way privacy films prevent unauthorized viewing of patient areas and confidential information displays, directly supporting HIPAA physical safeguard requirements. We provide installation documentation for your compliance records.' },
    { question: 'Do films affect the healing light environment for patients?', answer: 'Our films are specifically selected to maximize visible light transmission while blocking UV and excessive heat. Patient rooms retain a bright, natural light quality — we avoid films that create a clinical or dimly-lit appearance.' },
    { question: 'How long does installation take in an operating facility?', answer: 'We work section by section during off-peak hours to minimize disruption. A typical medical clinic is completed in 1–3 days; larger facilities are phased over a longer schedule to ensure continuous operation throughout.' },
  ],
  'educational-institutions': [
    { question: 'Do safety films meet school security code requirements?', answer: 'Our safety and security films are tested to ANSI Z97.1 and CPSC 16 CFR 1201 standards. Many Arizona school districts require these certifications for glazing upgrades. We provide full compliance documentation with every installation.' },
    { question: 'Can films reduce glare on smartboards and screens?', answer: 'Yes. Anti-glare window films significantly reduce indirect glare that causes washout on smartboards, projector screens, and computer monitors. Teachers consistently report improved classroom engagement and reduced eye strain after installation.' },
    { question: 'Is summer break the best time for installation?', answer: 'Summer is ideal for school installations — empty classrooms allow our crews to work efficiently without disrupting the academic schedule. We partner with facilities departments to complete projects before fall semester.' },
  ],
  'government-buildings': [
    { question: 'Do you hold any government procurement certifications?', answer: 'Arizona House of Film is licensed ROC #314088, bonded, and insured. We can work within standard government procurement and RFP processes and have direct experience with city, county, and state facility managers across Arizona.' },
    { question: 'What blast-mitigation film standards do you meet?', answer: 'We install GSA-compliant blast-mitigation window films tested to GSA TS01-2003 and UFC 4-010-01 standards. These films contain glass fragmentation during explosive events, protecting building occupants in courthouses and government offices.' },
    { question: 'Do you work with city purchasing departments?', answer: 'Yes. We regularly work through formal purchasing processes including sole-source documentation, cooperative purchasing agreements, and standard bid processes. Contact our commercial team to discuss your procurement requirements.' },
  ],
  'hotels-hospitality': [
    { question: 'Can film be installed without disturbing hotel guests?', answer: 'Yes. We phase installation room by room, typically during checkout hours or with advance notification to affected guests. Common area film — lobby, restaurant, fitness center — is handled overnight to avoid any service disruption.' },
    { question: 'What film is best for west-facing guest rooms in Arizona?', answer: 'We recommend high-rejection ceramic films in the 40–55% SHGC range for west-facing Arizona hotel rooms. These block up to 74% of solar heat while maintaining the views and natural light that guests expect.' },
    { question: 'Do decorative films work for spa and bathroom glass?', answer: 'Absolutely. Frosted and etched-pattern films are a popular solution for spa treatment rooms, bathroom partitions, and pool enclosures. They provide complete privacy while maintaining natural light and a high-end appearance.' },
  ],
  'warehouses': [
    { question: 'What is the ROI on window film for large warehouse spaces?', answer: 'Most Arizona warehouse installations recover the investment in 12–24 months through reduced cooling costs alone. A 50,000 sq ft distribution facility typically saves $8,000–$20,000 annually on cooling. We provide ROI estimates as part of every commercial proposal.' },
    { question: 'Do films meet OSHA glass safety requirements?', answer: 'Yes. Our safety films are tested to ANSI Z97.1 and CPSC 16 CFR 1201 standards. When installed on warehouse skylights or glass panels, they prevent dangerous glass fragmentation in compliance with OSHA 29 CFR 1910.23 glazing requirements.' },
    { question: 'Can film handle the thermal stress of metal-framed industrial windows?', answer: "Metal-framed windows experience significant thermal expansion in Arizona's extreme heat. We select films with appropriate solar heat gain coefficients for your glass type and frame to prevent thermal stress cracking, assessing all specifications before installation." },
  ],
};

const seoOverrides = {
  'government-buildings': {
    pageTitle: 'Government Building Window Film Phoenix AZ | Blast Mitigation | GSA Spec | ROC #314088',
    metaDescription: 'Licensed window film installation for government buildings in Arizona. Blast mitigation, GSA/UFC compliance, LEED energy efficiency, privacy film. Serving Phoenix, Scottsdale, Mesa. ROC #314088. Free estimate.',
    h1: 'Government Building Window Film — Blast Mitigation & GSA Compliance',
  },
  'office-buildings': {
    pageTitle: 'Office Building Window Film Phoenix AZ | Conference Room Privacy | ROC #314088',
    metaDescription: 'Window film installation for Phoenix office buildings — solar control, Casper cloaking for conference rooms, glare reduction, privacy film. Licensed & insured. ROC #314088. Free estimate.',
    h1: 'Office Building Window Film Phoenix AZ — Solar Control & Conference Room Privacy',
  },
  'retail-stores': {
    pageTitle: 'Retail Store Window Film Phoenix AZ | Smash-and-Grab Protection | ROC #314088',
    metaDescription: 'Window film for retail stores in Phoenix AZ — smash-and-grab security, UV merch protection, anti-graffiti film. Serving strip malls, storefronts, chain retail. ROC #314088. Free estimate.',
    h1: 'Retail Store Window Film Phoenix AZ — Security & Merchandise Protection',
  },
  'restaurants': {
    pageTitle: 'Restaurant Window Film Phoenix AZ | Heat & Glare Control | ROC #314088',
    metaDescription: 'Window film installation for Phoenix restaurants — ceramic solar control for dining rooms, decorative films for partitions and bar fronts, after-hours scheduling. ROC #314088. Free estimate.',
    h1: 'Restaurant Window Film Phoenix AZ — Comfort & Ambiance Without the Heat',
  },
  'medical-facilities': {
    pageTitle: 'Medical Facility Window Film Phoenix AZ | HIPAA Privacy Film | ROC #314088',
    metaDescription: 'Window film for Arizona medical facilities — HIPAA-supporting privacy film, safety glazing, UV blocking for patient areas. Phased installation in occupied clinical environments. ROC #314088. Free estimate.',
    h1: 'Medical Facility Window Film Phoenix AZ — Privacy, Safety & Patient Comfort',
  },
  'educational-institutions': {
    pageTitle: 'School Window Film Phoenix AZ | Safety & Security Film | ANSI Z97.1 | ROC #314088',
    metaDescription: 'Window film for Arizona schools and universities — ANSI Z97.1 safety film, anti-glare for smartboards, 20–30% cooling cost reduction. Summer break installation available. ROC #314088. Free estimate.',
    h1: 'School & University Window Film Phoenix AZ — Safety, Glare Control & Energy Savings',
  },
  'hotels-hospitality': {
    pageTitle: 'Hotel Window Film Phoenix AZ | Guest Comfort & Energy Savings | ROC #314088',
    metaDescription: 'Window film for Arizona hotels — 10–15°F room temperature reduction, decorative spa and amenity films, SRP rebate eligible, phased installation around occupancy. ROC #314088. Free estimate.',
    h1: 'Hotel & Hospitality Window Film Phoenix AZ — Guest Comfort Without Blackout Curtains',
  },
  'warehouses': {
    pageTitle: 'Warehouse Window Film Phoenix AZ | 84% Heat Rejection | OSHA Compliant | ROC #314088',
    metaDescription: 'Window film for Arizona warehouses — 84% solar heat gain blocked, $8K–$20K annual savings for 50K sq ft, OSHA 29 CFR 1910.23 compliant, inventory protection. ROC #314088. Free estimate.',
    h1: 'Warehouse Window Film Phoenix AZ — Heat Rejection, OSHA Compliance & ROI',
  },
};

const IndustriesPage = () => {
  const { slug } = useParams();
  const industry = industriesData[slug];

  if (!industry) return <NotFound />;

  const { title, icon: Icon, content, testimonial } = industry;
  const seo = seoOverrides[slug];
  const pageTitle = seo?.pageTitle || `${title} Window Tinting | Arizona House of Film`;
  const metaDescription = seo?.metaDescription || `Specialized window tinting for ${title.toLowerCase()} in Arizona. Comfort, security, and energy efficiency. ROC #314088. Free estimates: (480) 788-1591.`;
  const h1 = seo?.h1 || `Solutions for Every Industry: ${title}`;
  const canonicalUrl = `https://arizonahouseoffilm.com/industries/${slug}`;
  const ogImage = "https://arizonahouseoffilm.com/og-image.jpg";

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: pageTitle,
    description: metaDescription,
    url: canonicalUrl,
    provider: {
      "@type": "LocalBusiness",
      "@id": "https://arizonahouseoffilm.com",
      name: "Arizona House of Film",
    }
  };

  const faqSchema = faqsBySlug[slug] ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqsBySlug[slug].map(q => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer }
    }))
  } : null;

  const relatedServices = [
    { name: 'Solar Films', icon: Sun, link: '/energy-saving-window-films' },
    { name: 'Security Films', icon: Shield, link: '/safety' },
    { name: 'Decorative Films', icon: Sparkles, link: '/decorative-window-films' },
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
        {faqSchema && <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>}
      </Helmet>
      <BreadcrumbSchema items={[
        { name: 'Home', path: '/' },
        { name: 'Industries', path: '/industries' },
        { name: title, path: `/industries/${slug}` },
      ]} />
      <div className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <div className="mb-4 text-center">
              <Link to="/industries" className="text-blue-600 hover:underline flex items-center justify-center">
                <ArrowLeft className="w-4 h-4 mr-2" /> All Industries
              </Link>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Icon className="w-12 h-12 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">{h1}</h1>
              <p className="text-lg text-gray-600 mb-12 whitespace-pre-line leading-relaxed text-left">{content}</p>
            </div>
            {testimonial && (
              <div className="my-12 bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                <p className="text-gray-600 italic">"{testimonial}"</p>
              </div>
            )}

            {/* Complete Guide Link for Medical Facilities */}
            {slug === 'medical-facilities' && (
              <div className="my-8 text-center">
                <Link
                  to="/window-film-for-medical-facilities-arizona"
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 font-semibold text-lg hover:underline"
                >
                  Read the complete guide → Window Film for Medical Facilities Arizona
                </Link>
              </div>
            )}

            {/* Complete Guide Links for Office Buildings */}
            {slug === 'office-buildings' && (
              <div className="my-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Conference Room & Office Privacy:</strong>{' '}
                  See our complete guide to{' '}
                  <Link to="/office-privacy-window-film" className="underline font-semibold hover:text-blue-900">
                    office privacy window film
                  </Link>
                  {' '}and{' '}
                  <Link to="/blog/window-film-for-offices-phoenix" className="underline font-semibold hover:text-blue-900">
                    2026 Phoenix office window film guide
                  </Link>.
                </p>
              </div>
            )}

            {/* FAQ Section */}
            {faqsBySlug[slug] && (
              <div className="my-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Frequently Asked Questions</h2>
                <div className="space-y-6">
                  {faqsBySlug[slug].map((faq, i) => (
                    <div key={i} className="bg-white p-6 rounded-lg border border-gray-200">
                      <h3 className="font-bold text-gray-900 mb-2">{faq.question}</h3>
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Recommended Film Types</h2>
              <div className="flex justify-center gap-4 flex-wrap">
                {relatedServices.map(service => (
                  <Button asChild variant="outline" key={service.name}>
                    <Link to={service.link}><service.icon className="w-4 h-4 mr-2" />{service.name}</Link>
                  </Button>
                ))}
              </div>
            </div>
            <div className="mt-16 bg-blue-50 p-8 rounded-lg text-center">
              <h3 className="text-2xl font-bold text-blue-800">Get a Tailored Quote</h3>
              <p className="mt-2 text-blue-700">Contact us for a free consultation on the best window film solution for your {title.toLowerCase()}.</p>
              <Button asChild size="lg" className="mt-6"><Link to="/contact">Request My Free Estimate</Link></Button>
              <p className="mt-4 text-sm text-blue-600 font-medium">
                Licensed · Bonded · ROC #314088 |{' '}
                <a href="tel:4807881591" className="hover:underline font-bold">(480) 788-1591</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default IndustriesPage;
