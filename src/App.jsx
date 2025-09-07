import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ThermometerSun, ShowerHead, FileChartColumn, Building2, ClipboardCheck, Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';

const Section = ({ id, title, children, subtitle }) => (
  <section id={id} className='max-w-6xl mx-auto px-4 sm:px-6 py-16'>
    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
      <h2 className='text-3xl sm:text-4xl font-bold text-slate-800'>{title}</h2>
      {subtitle && <p className='mt-2 text-slate-600 text-lg'>{subtitle}</p>}
      <div className='mt-8'>{children}</div>
    </motion.div>
  </section>
);

export default function App() {
  return (
    <div className='min-h-screen bg-white text-slate-800'>
      <header className='sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-200'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <img src='/logo.png' alt='KC Legionella Consultants logo' className='w-10 h-10 rounded' />
            <div>
              <div className='text-xl font-bold tracking-tight text-slate-900'>KC Legionella Consultants</div>
              <div className='text-xs text-slate-500'>Specialists in Legionella Compliance & Risk Assessment</div>
            </div>
          </div>
          <nav className='hidden md:flex items-center gap-6 text-sm'>
            <a href='#services' className='hover:text-blue-700'>Services</a>
            <a href='#compliance' className='hover:text-blue-700'>Compliance</a>
            <a href='#sectors' className='hover:text-blue-700'>Sectors</a>
            <a href='#about' className='hover:text-blue-700'>About</a>
            <a href='#contact' className='hover:text-blue-700'>Contact</a>
          </nav>
          <a href='#contact' className='ml-4 hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-2xl shadow-sm bg-blue-600 text-white hover:bg-blue-700 transition'>Get a Quote</a>
        </div>
      </header>

      <section className='relative overflow-hidden'>
        <div className='pointer-events-none absolute inset-0 bg-gradient-to-b from-blue-50 via-white to-white' />
        <div className='max-w-6xl mx-auto px-4 sm:px-6 py-20 lg:py-28 relative z-10'>
          <div className='grid lg:grid-cols-2 gap-10 items-center'>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h1 className='text-4xl sm:text-5xl font-extrabold leading-tight text-slate-900'>
                Legionella Risk Assessments that keep you <span className='text-blue-700'>compliant</span>
              </h1>
              <p className='mt-4 text-lg text-slate-600'>
                We help landlords, facilities managers, and duty holders meet HSE guidance with clear reports, action plans, and ongoing monitoring.
              </p>
              <div className='mt-6 flex flex-wrap gap-3'>
                <a href='#contact' className='px-5 py-3 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 shadow-md'>Request an Assessment</a>
                <a href='#services' className='px-5 py-3 rounded-2xl border border-slate-300 hover:border-slate-400'>View Services</a>
              </div>
              <div className='mt-6 flex items-center gap-3 text-sm text-slate-500'>
                <CheckCircle2 className='w-5 h-5 text-blue-600' /> UK-based • Rapid turnaround • Clear, actionable reports
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className='justify-self-center'>
              <div className='relative p-6 rounded-2xl bg-white shadow-xl ring-1 ring-slate-100 w-full max-w-md'>
                <div className='absolute -top-8 left-1/2 -translate-x-1/2 bg-white rounded-full p-3 shadow'>
                  <img src='/logo.png' alt='KC logo' className='w-14 h-14 rounded' />
                </div>
                <h3 className='mt-8 text-center text-xl font-semibold'>What we deliver</h3>
                <ul className='mt-4 space-y-3 text-slate-600'>
                  <li className='flex gap-3'><ShieldCheck className='w-5 h-5 text-blue-700 mt-0.5'/> ACOP L8 & HSG274 aligned assessments</li>
                  <li className='flex gap-3'><FileChartColumn className='w-5 h-5 text-blue-700 mt-0.5'/> Action plans with priority & timescales</li>
                  <li className='flex gap-3'><ThermometerSun className='w-5 h-5 text-blue-700 mt-0.5'/> Temperature & flushing regimes</li>
                  <li className='flex gap-3'><ShowerHead className='w-5 h-5 text-blue-700 mt-0.5'/> Practical hygiene controls</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Section id='services' title='Services' subtitle='End-to-end Legionella compliance support'>
        <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-6'>
          {[
            { icon: <ClipboardCheck className='w-6 h-6'/>, title: 'Risk Assessments', desc: 'On-site surveys, schematic review, and clear risk ratings.' },
            { icon: <ThermometerSun className='w-6 h-6'/>, title: 'Monitoring & Testing', desc: 'Temperature checks, flushing logs, and sampling where required.' },
            { icon: <ShowerHead className='w-6 h-6'/>, title: 'Remedial Guidance', desc: 'Practical fixes—dead legs removal, insulation, valve upgrades.' },
            { icon: <FileChartColumn className='w-6 h-6'/>, title: 'Documentation & Training', desc: 'Logbooks, procedures, and toolbox talks for duty holders.' },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}
              className='rounded-2xl p-5 bg-white shadow-sm ring-1 ring-slate-200 hover:shadow-md transition'>
              <div className='w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-700 mb-3'>{s.icon}</div>
              <h3 className='font-semibold text-lg'>{s.title}</h3>
              <p className='mt-1 text-slate-600 text-sm'>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id='compliance' title='Compliance & Standards' subtitle='We align with key UK guidance to keep you compliant'>
        <div className='grid md:grid-cols-3 gap-6'>
          {[
            { title: 'HSE ACOP L8', body: 'Approved Code of Practice for Legionella control. Our assessments follow the management framework.', href: '#' },
            { title: 'HSG274 Parts 1–3', body: 'Technical guidance for hot & cold water systems, cooling towers, and other risk systems.', href: '#' },
            { title: 'BS 8580-1', body: 'Risk assessment methodology for Legionella—evidence-based, proportionate controls.', href: '#' },
          ].map((c, i) => (
            <div key={i} className='rounded-2xl p-6 bg-white shadow-sm ring-1 ring-slate-200'>
              <h4 className='font-semibold text-slate-900'>{c.title}</h4>
              <p className='mt-2 text-slate-600 text-sm'>{c.body}</p>
              <a href={c.href} className='inline-block mt-3 text-blue-700 text-sm underline decoration-from-font'>Learn more</a>
            </div>
          ))}
        </div>
        <p className='mt-6 text-sm text-slate-500'>*We provide pragmatic, risk‑based recommendations suitable for domestic and commercial premises.*</p>
      </Section>

      <Section id='sectors' title='Sectors We Support' subtitle='From single lets to multi‑site portfolios'>
        <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-6'>
          {[
            { icon: <Building2 className='w-6 h-6'/>, title: 'Landlords & Letting Agents' },
            { icon: <Building2 className='w-6 h-6'/>, title: 'Care & Healthcare' },
            { icon: <Building2 className='w-6 h-6'/>, title: 'Gyms & Leisure' },
            { icon: <Building2 className='w-6 h-6'/>, title: 'Education & Offices' },
          ].map((s, i) => (
            <div key={i} className='rounded-2xl p-5 bg-white shadow-sm ring-1 ring-slate-200 flex items-center gap-3'>
              <div className='w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-700'>{s.icon}</div>
              <div className='font-medium'>{s.title}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section id='about' title='About KC Legionella Consultants' subtitle='Clear reports. Practical advice. Fast turnaround.'>
        <div className='grid lg:grid-cols-2 gap-8 items-start'>
          <div className='prose prose-slate max-w-none'>
            <p>KC Legionella Consultants deliver straightforward, ACOP L8 compliant Legionella risk assessments and monitoring for domestic and commercial clients. We focus on clarity and practicality—so you know exactly what to do next.</p>
            <ul className='list-none space-y-2 mt-4'>
              <li className='flex gap-2 items-start'><CheckCircle2 className='w-5 h-5 text-blue-600 mt-0.5'/> Professional reports with schematics & action plans</li>
              <li className='flex gap-2 items-start'><CheckCircle2 className='w-5 h-5 text-blue-600 mt-0.5'/> Proportionate, risk‑based recommendations</li>
              <li className='flex gap-2 items-start'><CheckCircle2 className='w-5 h-5 text-blue-600 mt-0.5'/> Support for duty holders, landlords, and FM teams</li>
            </ul>
          </div>
          <div className='rounded-2xl p-6 bg-gradient-to-br from-blue-50 to-slate-50 ring-1 ring-slate-200'>
            <h4 className='font-semibold text-slate-900'>Typical Process</h4>
            <ol className='mt-3 space-y-2 text-slate-700 text-sm'>
              <li>1. Brief call to scope your property and needs</li>
              <li>2. On-site assessment & temperature checks</li>
              <li>3. Draft report with risk ratings & actions</li>
              <li>4. Final report and walk‑through call</li>
              <li>5. Optional ongoing monitoring support</li>
            </ol>
          </div>
        </div>
      </Section>

      <Section id='contact' title='Get a Quote' subtitle='Tell us about your property or portfolio'>
        <div className='grid lg:grid-cols-2 gap-8'>
          <form className='rounded-2xl p-6 bg-white shadow-sm ring-1 ring-slate-200'>
            <div className='grid sm:grid-cols-2 gap-4'>
              <div>
                <label className='text-sm text-slate-600'>Name</label>
                <input type='text' className='mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600' placeholder='Your name'/>
              </div>
              <div>
                <label className='text-sm text-slate-600'>Email</label>
                <input type='email' className='mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600' placeholder='you@example.com'/>
              </div>
              <div className='sm:col-span-2'>
                <label className='text-sm text-slate-600'>Property Type</label>
                <input type='text' className='mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600' placeholder='e.g., 3‑bed house, HMO, office, care home'/>
              </div>
              <div className='sm:col-span-2'>
                <label className='text-sm text-slate-600'>Message</label>
                <textarea className='mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 h-28 focus:outline-none focus:ring-2 focus:ring-blue-600' placeholder='Tell us what you need'/>
              </div>
            </div>
            <button type='button' className='mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 shadow'>Send Enquiry</button>
            <p className='mt-3 text-xs text-slate-500'>This demo form doesn’t send yet. Hook it up to your email or forms tool.</p>
          </form>
          <div className='rounded-2xl p-6 bg-white shadow-sm ring-1 ring-slate-200 space-y-4'>
            <div className='flex items-start gap-3'><Phone className='w-5 h-5 text-blue-700'/><span>+44 1234 367 990</span></div>
            <div className='flex items-start gap-3'><Mail className='w-5 h-5 text-blue-700'/><span>info@kclegionella.com</span></div>
            <div className='flex items-start gap-3'><MapPin className='w-5 h-5 text-blue-700'/><span>United Kingdom</span></div>
            <div className='pt-4 border-t border-slate-200 text-sm text-slate-600'>Prefer email? Send us your property details and we’ll reply with a fixed quote.</div>
          </div>
        </div>
      </Section>

      <footer className='mt-8 py-10 bg-slate-50 border-t border-slate-200'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4'>
          <div className='flex items-center gap-3'>
            <img src='/logo.png' alt='KC logo' className='w-8 h-8 rounded' />
            <div className='text-sm'>© {new Date().getFullYear()} KC Legionella Consultants. All rights reserved.</div>
          </div>
          <div className='text-sm flex gap-6'>
            <a href='#compliance' className='hover:text-blue-700'>Compliance</a>
            <a href='#services' className='hover:text-blue-700'>Services</a>
            <a href='#contact' className='hover:text-blue-700'>Get a Quote</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
