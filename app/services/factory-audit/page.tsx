import type { Metadata } from 'next'
import { pageMetadata } from '../../lib/meta'
import { SITE_URL } from '../../lib/site'

export const metadata: Metadata = pageMetadata(
  '/services/factory-audit',
  'Factory Audit in China: On-Site Inspection & Supplier Verification',
  'Factory audit in China: legal entity, capacity, equipment, quality system and working conditions verified on site, with a photo report in Chinese and English.',
)

const FAQS: { q: string; a: string }[] = [
  {
    q: 'What is a factory audit?',
    a: 'A factory audit is an on-site assessment of a supplier before you place an order, or of an existing supplier at intervals. An auditor visits the site, verifies the legal entity against its licence, walks the production lines, checks equipment, the quality system and the workforce, photographs the evidence, and reports what is actually there rather than what the sales office says is there.',
  },
  {
    q: 'How is a factory audit different from a supplier verification?',
    a: 'A supplier verification usually confirms identity and existence: the company is registered, the address is real, and someone answers. A factory audit goes further and judges capability: what the site can produce, on what equipment, with what quality controls and what capacity. Verification answers whether the supplier is real; an audit answers whether it can do your order.',
  },
  {
    q: 'Do you issue ISO certificates?',
    a: 'No. We observe and report whether a quality management system is in place and whether it is followed in practice, but we are not a certification body and do not issue ISO 9001 or any other certificate. If a supplier claims a certificate, we record the certificate number and issuer and note whether the scope matches what they actually produce.',
  },
  {
    q: 'Can you audit a trading company?',
    a: 'Yes, but the report has to be clear about what was audited. A trading company may have an office and no production line, in which case the audit covers its sourcing, supplier control and inspection arrangements, and states that no manufacturing was observed. If production is outsourced, tell us at booking so the audit can be scoped to the right site.',
  },
  {
    q: 'What does the report look like?',
    a: 'It contains the site details, the legal entity and licence evidence, photos of the premises, production lines and equipment, a section-by-section findings table with each finding classified, and a photo appendix with dated images. Reports can be issued in Chinese, English, or both in one document, so the buyer and the supplier can read the same evidence.',
  },
  {
    q: 'Do you audit outside China?',
    a: 'No. At present we only carry out factory audits inside mainland China. If your supplier is outside China, this service is not available.',
  },
  {
    q: 'Can a factory audit be done by live video?',
    a: 'It can cover part of the ground and none of the evidence. A live video walk can show that a line exists and that people are working, but the frame is controlled by the person holding the phone: the licence is shown only if the host chooses to show it, and the warehouse corners, scrap area, calibration labels and incoming inspection records are not inspected unless the host walks to them. An audit assumes the opposite, because the auditor chooses the route, opens the cabinets and photographs what is there. Video is useful as a screening step, not as a substitute for an on-site report.',
  },
  {
    q: 'Is a factory audit the same as a pre-shipment inspection?',
    a: 'No. An audit judges the supplier and the site, before the first order or between orders. A pre-shipment inspection judges one lot of finished goods against an AQL sampling plan before the balance is paid. A supplier can pass an audit and still produce a failing lot, and a factory can fail an audit and still ship one acceptable order, so most importers use both at different points in the same order.',
  },
  {
    q: 'What if the factory refuses an audit?',
    a: 'That is itself a finding. A supplier who will not allow an independent audit before the first order is asking you to carry the risk without evidence. A refused or restricted audit is reported as refused or restricted, and the report states what the factory would not allow. Some refusals are practical, such as a customer line that cannot be photographed or a confidentiality agreement; those are normally resolved by agreeing the scope with the factory before the visit.',
  },
]

export default function FactoryAudit() {
  const pageUrl = `${SITE_URL}/services/factory-audit`
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Factory Audit',
    name: 'Factory Audit in China',
    description:
      'On-site factory audit in China covering legal entity, production capacity, equipment, quality system and working conditions, with a photo report in Chinese and English.',
    provider: { '@type': 'Organization', name: 'Muzhuo Inspection', url: SITE_URL },
    areaServed: { '@type': 'Country', name: 'China' },
    url: pageUrl,
  }
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
      { '@type': 'ListItem', position: 3, name: 'Factory Audit', item: pageUrl },
    ],
  }

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <section className="bg-slate-900 text-white py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <nav className="flex mb-8 text-sm text-slate-400" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-2">
              <li><a href="/" className="hover:text-white">Home</a></li>
              <li><span className="mx-2">/</span></li>
              <li><a href="/services" className="hover:text-white">Services</a></li>
              <li><span className="mx-2">/</span></li>
              <li className="text-slate-300">Factory Audit</li>
            </ol>
          </nav>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6 leading-none">
            Factory Audit & Inspection in China
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed max-w-3xl">
            Before you wire a deposit, you want to know what is actually behind the quotation. We
            visit the site, verify the entity, walk the line, check the quality system and photograph
            the evidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <a href="/order?service=factory-audit" className="rounded-full bg-primary-600 px-8 py-4 font-black uppercase tracking-widest text-sm hover:bg-primary-700 transition-colors text-center">
              Book an Audit
            </a>
            <a href="/contact" className="rounded-full border border-white/40 px-8 py-4 font-black uppercase tracking-widest text-sm hover:bg-white/10 transition-colors text-center">
              Get a Quote
            </a>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="prose max-w-none text-slate-700 space-y-6">
            <p className="text-lg leading-8">
              A factory audit is a decision tool, not a certificate. It tells you whether the company
              exists as described, whether the site can produce your product at the volume you need,
              whether the quality controls are real or only written down, and what you would be
              relying on if you placed the order. The output is evidence: licence details, photographs,
              observations and findings you can act on.
            </p>

            <h2 className="text-2xl font-bold pt-4">When an audit makes sense</h2>
            <h3 className="text-xl font-bold pt-2">A new supplier</h3>
            <p>
              The most common case. A quotation, a website and a few product photos are not evidence
              of a factory. An audit before the first deposit separates a real manufacturer from a
              trading company with a rented office, and gives you a baseline to compare later.
            </p>
            <h3 className="text-xl font-bold pt-2">An existing supplier</h3>
            <p>
              Suppliers change: equipment is sold, key staff leave, a second workshop opens, volume is
              pushed onto a line that was never designed for it. A periodic audit is a check that the
              supplier you qualified is still the supplier you are buying from.
            </p>
            <h3 className="text-xl font-bold pt-2">A triggered audit</h3>
            <p>
              Repeated quality failures, a sudden price drop, a change of address, a new subcontractor,
              or a certificate that does not match the product are all reasons to look rather than
              argue. An audit turns a suspicion into a documented finding.
            </p>

            <h2 className="text-2xl font-bold pt-4">What we check</h2>

            <h3 className="text-xl font-bold pt-2">1. Legal entity and ownership</h3>
            <p>
              Business licence, registered name, address, legal representative, registered capital,
              scope of business and operating status. The licence is photographed, and the name on the
              licence is compared with the name on the quotation and the bank account. Mismatches are
              recorded, because paying a company that is not the company you contracted is a common
              and expensive mistake.
            </p>

            <h3 className="text-xl font-bold pt-2">2. Premises and production capacity</h3>
            <p>
              The site is inspected for size, layout, ownership or lease, warehouse space, loading
              access and the number of production lines. Capacity is assessed from the equipment and
              the shift pattern, not from a number in a brochure. Where a supplier claims a capacity
              that the site cannot support, the report says so and shows the basis.
            </p>

            <h3 className="text-xl font-bold pt-2">3. Equipment and maintenance</h3>
            <p>
              Machines are listed by type and condition; key equipment is checked for maintenance
              records, calibration where relevant, and whether it is actually in use. Idle or
              dismantled equipment is noted, since a factory that once had a line is not a factory
              that currently runs it.
            </p>

            <h3 className="text-xl font-bold pt-2">4. Quality system and incoming inspection</h3>
            <p>
              We look for a documented quality system and, more importantly, for evidence that it is
              followed: incoming material checks, in-process checks, final inspection records, defect
              logs, calibration records, corrective actions and traceability. A folder of procedures
              with no records behind it is reported as exactly that.
            </p>

            <h3 className="text-xl font-bold pt-2">5. Workforce and key processes</h3>
            <p>
              Staff numbers by function, whether production is in-house or subcontracted, and how the
              key processes for your product are actually performed. For products where a process
              cannot be verified by looking at the finished item — welding, heat treatment, plating,
              assembly torque — the audit records who does it and how it is controlled.
            </p>

            <h3 className="text-xl font-bold pt-2">6. Working conditions and environment</h3>
            <p>
              Observable conditions are recorded: safety exits, protective equipment, chemical storage,
              waste handling, lighting and housekeeping. This is an observation, not a social compliance
              certification. It matters because poor conditions tend to correlate with poor process
              control, and because your own customers may ask you about them.
            </p>

            <h2 className="text-2xl font-bold pt-4">What happens on the day of the audit</h2>
            <p>
              An audit is neither a surprise visit nor an interview. The auditor works from a fixed
              sequence, so that the same evidence is collected at every site and two audits can be
              compared:
            </p>
            <ol className="list-decimal pl-8 space-y-2">
              <li><strong>Opening.</strong> The factory states who is present and hands over the business licence and the documents it wants considered. The auditor explains what will be photographed.</li>
              <li><strong>Entity check first.</strong> The name on the licence is compared with the quotation, the bank account and the sign at the gate before anything else is discussed.</li>
              <li><strong>Site walk.</strong> Warehouse, incoming material, production lines, in-process work, finished goods and packing. The route is chosen by the auditor, not by the host, and it includes the areas a tour usually skips.</li>
              <li><strong>Records sampling.</strong> Recent incoming inspections, in-process checks, final inspection records, the defect log and calibration certificates, read against the goods actually on the floor.</li>
              <li><strong>Process and workforce questions.</strong> Who performs the key process for your product, what happens when it goes wrong, and who signs it off.</li>
              <li><strong>Closing.</strong> Findings are read back to the factory while the auditor is still on site, and anything that could not be verified is written down as not verified rather than assumed.</li>
            </ol>
            <p>
              That last point is the one buyers underrate. A report that says what was seen, and
              separately what could not be seen, is more useful than a report that fills every section.
            </p>

            <h2 className="text-2xl font-bold pt-4">Factory audit, supplier verification and pre-shipment inspection</h2>
            <p>
              Three different checks get sold under similar names, and they answer three different
              questions. Buying the wrong one wastes a fee and, worse, creates a false sense of cover.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b-2 border-slate-300">
                    <th className="py-2 pr-4 font-bold">&nbsp;</th>
                    <th className="py-2 pr-4 font-bold">Factory audit</th>
                    <th className="py-2 pr-4 font-bold">Supplier verification</th>
                    <th className="py-2 font-bold">Pre-shipment inspection</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-200 align-top">
                    <td className="py-3 pr-4 font-semibold">Answers</td>
                    <td className="py-3 pr-4">Can this site make my order, at my volume, under control?</td>
                    <td className="py-3 pr-4">Is this supplier a real, registered company at this address?</td>
                    <td className="py-3">Is this lot of finished goods acceptable?</td>
                  </tr>
                  <tr className="border-b border-slate-200 align-top">
                    <td className="py-3 pr-4 font-semibold">Used</td>
                    <td className="py-3 pr-4">Before the first order, or periodically on an existing supplier</td>
                    <td className="py-3 pr-4">Before paying a deposit to a supplier you have not met</td>
                    <td className="py-3">After production, before the balance is paid</td>
                  </tr>
                  <tr className="border-b border-slate-200 align-top">
                    <td className="py-3 pr-4 font-semibold">On site</td>
                    <td className="py-3 pr-4">Full walk of premises, records and equipment, with photographs</td>
                    <td className="py-3 pr-4">Address, entity and contact confirmed</td>
                    <td className="py-3">Sample drawn from finished goods and inspected against an AQL plan</td>
                  </tr>
                  <tr className="border-b border-slate-200 align-top">
                    <td className="py-3 pr-4 font-semibold">Output</td>
                    <td className="py-3 pr-4">Findings by section, classified critical, major or minor</td>
                    <td className="py-3 pr-4">Confirmation of existence and identity</td>
                    <td className="py-3">Accept or reject, with the defect list and photos</td>
                  </tr>
                  <tr className="align-top">
                    <td className="py-3 pr-4 font-semibold">Not a substitute for</td>
                    <td className="py-3 pr-4">A product test, or an inspection of the order itself</td>
                    <td className="py-3 pr-4">An audit of capability</td>
                    <td className="py-3">Production control between inspections</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              In practice they are bought in sequence: verify the company, audit the site, then inspect
              the goods you are about to pay for. The <a href="/services/psi" className="underline hover:text-primary-600">pre-shipment inspection</a> page
              covers the third step in detail, and a <a href="/sample-report" className="underline hover:text-primary-600">sample inspection report</a> shows
              what the output of any of these checks looks like before you buy one.
            </p>

            <h2 className="text-2xl font-bold pt-4">Can a factory audit be done by live video?</h2>
            <p>
              Buyers ask this often, usually after a supplier has offered a video call instead of a
              visit. A live video walk is genuinely useful for some things, and it is not an audit.
            </p>
            <p>What a video call can show you: that a production line exists, that people are working on it, roughly how large the site is, and whether the product on the line looks like the product you ordered.</p>
            <p>What it cannot show you, because the host controls the frame:</p>
            <ul className="list-disc pl-8 space-y-2">
              <li>Whether the name on the business licence matches the company you are paying — the certificate appears only if someone chooses to hold it up.</li>
              <li>The warehouse corners, the scrap and rework area, or a second workshop the host does not walk to.</li>
              <li>Calibration labels, maintenance logs and incoming inspection records at a resolution you can actually read.</li>
              <li>Whether the machine on screen is the machine that will run your order, or a neighbour's.</li>
              <li>Whether the building, the staff and the stock belong to the company at all.</li>
            </ul>
            <p>
              An audit is built on the opposite assumption: the auditor decides the route, opens the
              cabinets and photographs what is there, including what the host would rather not show. A
              video is a reasonable screening step before you spend on an audit, and a reasonable way to
              keep an eye on a running order. It is not a substitute for a report that states what an
              independent person saw on site.
            </p>

            <h2 className="text-2xl font-bold pt-4">What audits usually turn up</h2>
            <p>
              The findings are rarely fraud. More often they are gaps between what a supplier believes
              about its own operation and what the site shows:
            </p>
            <ul className="list-disc pl-8 space-y-2">
              <li><strong>A licence that does not cover the activity.</strong> The company is registered, but the scope does not include the process being sold.</li>
              <li><strong>No incoming inspection records.</strong> Materials are accepted on the supplier's word, so a material change is invisible until the finished goods fail.</li>
              <li><strong>Calibration expired or absent.</strong> Measuring equipment is in use but cannot be shown to be accurate.</li>
              <li><strong>Capacity sold beyond the line.</strong> The order book assumes a second shift or a subcontractor that does not exist.</li>
              <li><strong>Undisclosed subcontracting.</strong> A key process leaves the site and comes back, with no incoming check when it returns.</li>
            </ul>

            <h2 className="text-2xl font-bold pt-4">How findings are reported</h2>
            <p>
              Each finding is classified as critical, major or minor, with a photograph and a factual
              description of what was seen. Critical findings are the ones that would stop you placing
              an order — a different legal entity, no production line for the product, a licence that
              does not cover the activity. Major findings affect capability or control and need a
              corrective action before or during production. Minor findings are improvements. The
              classification is agreed at booking so the report matches your risk appetite.
            </p>

            <h2 className="text-2xl font-bold pt-4">The report</h2>
            <p>
              The report contains site and entity details, a company profile, the audit findings by
              section, the photo appendix with dated images, and a summary that states the auditor's
              conclusion and the limits of what was verified. Reports are normally issued within 24
              hours of the audit, and can be written in Chinese, English, or both in one document. Photos are part of the report, not decoration: they are the
              evidence behind each finding.
            </p>

            <h2 className="text-2xl font-bold pt-4">What a factory audit is not</h2>
            <p>
              It is not an ISO certification, not a financial or credit report, and not a product test.
              It does not guarantee future quality, and it does not replace a pre-shipment inspection
              of the actual order. It also does not verify the supplier's customers or export history
              beyond what the site can show. If you need those, they are separate checks.
            </p>

            <h2 className="text-2xl font-bold pt-4">Where we audit</h2>
            <p>
              Anywhere in mainland China — the main industrial belts and the more remote provinces
              alike. We do not currently provide audits outside China. If production is split across
              several factories, each site is scoped and quoted separately.
            </p>

            <h2 className="text-2xl font-bold pt-4">What to send when you book</h2>
            <p>
              Audits are normally booked one to three days ahead, so the site can be confirmed and the
              auditor assigned. Remote sites are attended too; send the full address and any travel
              arrangement is confirmed in the quotation.
            </p>
            <ul className="list-disc pl-8 space-y-2">
              <li>The supplier's registered name, address and contact</li>
              <li>The product and process you intend to buy, and the expected order volume</li>
              <li>Any specific concern you want the auditor to test</li>
              <li>Whether the supplier is a manufacturer, a trading company or both</li>
              <li>Any checklist or customer requirement the audit must follow</li>
            </ul>

            <div className="bg-primary-50 p-8 rounded-xl border-l-4 border-primary-600 mt-8">
              <h4 className="font-bold mb-2">Service details</h4>
              <p className="mb-4">Standard factory audit: $299 USD. Multi-site, follow-up or programme audits are quoted separately.</p>
              <a href="/order?service=factory-audit" className="inline-block bg-primary-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-primary-700">Book Audit Now</a>
            </div>

            <h2 className="text-2xl font-bold pt-8">Frequently asked questions</h2>
            <div className="space-y-6">
              {FAQS.map((f) => (
                <div key={f.q}>
                  <h3 className="text-lg font-bold">{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>

            <p className="pt-6">
              Related reading: <a href="/blog/factory-audit-china-importers-guide" className="underline hover:text-primary-600">factory audit guide for importers</a>,{' '}
              <a href="/blog/how-to-choose-quality-inspection-company-china-red-flags" className="underline hover:text-primary-600">how to choose an inspection company</a>, and{' '}
              <a href="/blog/quality-control-vs-quality-assurance-importers" className="underline hover:text-primary-600">quality control vs quality assurance</a>. For the step that follows an audit, see the <a href="/services/psi" className="underline hover:text-primary-600">pre-shipment inspection service</a> and a <a href="/sample-report" className="underline hover:text-primary-600">sample report</a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
