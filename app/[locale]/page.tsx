import React from 'react';
import {Link} from '../../i18n/routing';
import { ArrowUpRight, Building2, PaintBucket, Maximize } from 'lucide-react';
import {useTranslations} from 'next-intl';

export default function Home() {
  const t = useTranslations('Home');

  return (
    <div className="w-full">
      {/* SECTION 1: HERO */}
      <section className="relative w-full h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <img src="/images/hero.png" alt="Architecture" className="w-full h-full object-cover opacity-90 scale-105 duration-1000 ease-out" />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-black/30"></div>
        </div>
        <div className="relative z-10 text-center max-w-[1000px] px-6 mt-20">
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-[#0a0a0a] drop-shadow-2xl mb-6" dangerouslySetInnerHTML={{ __html: t('hero_title').replace('.', '.<br/>') }}>
          </h1>
          <p className="text-lg md:text-2xl text-gray-800 font-medium max-w-2xl mx-auto mb-10 bg-white/60 backdrop-blur-sm p-4 rounded-xl">
            {t('hero_desc')}
          </p>
          <Link href="/Service" className="inline-flex items-center gap-2 bg-[#0a0a0a] text-white px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-gray-800 hover:scale-105 transition-all">
            {t('hero_btn')} <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      {/* SECTION 2: INTRO */}
      <section className="w-full py-[120px] px-6 md:px-12 bg-white">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-bold text-gray-400 tracking-[0.2em] mb-4 uppercase">{t('intro_tag')}</h2>
            <h3 className="text-4xl md:text-5xl font-black tracking-tighter text-[#0a0a0a] leading-[1.1] mb-6">
              {t('intro_title')}
            </h3>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              {t('intro_desc')}
            </p>
            <Link href="/About" className="text-lg font-bold border-b-2 border-black pb-1 hover:text-gray-600 transition-colors">
              {t('intro_link')}
            </Link>
          </div>
          <div className="relative h-[600px] w-full rounded-3xl overflow-hidden group">
            <img src="/images/interior.png" alt="Interior" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]" />
          </div>
        </div>
      </section>

      {/* SECTION 3: CORE SERVICES GRID */}
      <section className="w-full py-[120px] bg-gray-50 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-4">{t('exp_title')}</h2>
        </div>
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Building2, desc: t('exp_srv1_desc'), title: t('exp_srv1') },
            { icon: PaintBucket, desc: t('exp_srv2_desc'), title: t('exp_srv2') },
            { icon: Maximize, desc: t('exp_srv3_desc'), title: t('exp_srv3') }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-12 rounded-3xl group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-black group-hover:text-white transition-colors">
                <item.icon size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: STATISTICS */}
      <section className="w-full py-[120px] bg-[#0a0a0a] text-white px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center divide-x divide-gray-800">
          {[
            { num: "150+", label: t('stat_1_lbl') },
            { num: "25+", label: t('stat_2_lbl') },
            { num: "10", label: t('stat_3_lbl') },
            { num: "100%", label: t('stat_4_lbl') }
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center justify-center px-4">
              <h4 className="text-5xl md:text-7xl font-black mb-2">{stat.num}</h4>
              <p className="text-sm text-gray-400 font-bold tracking-widest uppercase">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: FEATURED PORTFOLIO */}
      <section className="w-full py-[120px] px-6 md:px-12 bg-white">
        <div className="max-w-[1400px] mx-auto flex justify-between items-end mb-16">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter" dangerouslySetInnerHTML={{ __html: t('port_title').replace(' ', '<br/>') }}></h2>
          <Link href="#" className="hidden md:flex items-center gap-2 font-bold hover:gap-4 transition-all">
            {t('port_view_all')} <ArrowUpRight size={20} />
          </Link>
        </div>
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="relative group overflow-hidden rounded-3xl h-[600px]">
            <img src="/images/hero.png" alt="Project 1" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-10 flex flex-col justify-end">
              <h3 className="text-white text-3xl font-bold">{t('port_1_title')}</h3>
              <p className="text-gray-300">{t('port_1_desc')}</p>
            </div>
          </div>
          <div className="relative group overflow-hidden rounded-3xl h-[600px]">
            <img src="/images/interior.png" alt="Project 2" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-10 flex flex-col justify-end">
              <h3 className="text-white text-3xl font-bold">{t('port_2_title')}</h3>
              <p className="text-gray-300">{t('port_2_desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: TESTIMONIALS */}
      <section className="w-full py-[120px] bg-gray-50 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="text-3xl font-black tracking-tighter text-center mb-16">{t('test_title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-[1000px] mx-auto">
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 relative">
              <div className="text-6xl text-gray-200 absolute top-4 left-6">"</div>
              <p className="text-lg text-gray-600 italic mb-8 relative z-10 pt-4">
                "{t('test_1_txt')}"
              </p>
              <h4 className="font-bold text-lg">{t('test_1_name')}</h4>
              <p className="text-sm text-gray-500">{t('test_1_role')}</p>
            </div>
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 relative">
              <div className="text-6xl text-gray-200 absolute top-4 left-6">"</div>
              <p className="text-lg text-gray-600 italic mb-8 relative z-10 pt-4">
                "{t('test_2_txt')}"
              </p>
              <h4 className="font-bold text-lg">{t('test_2_name')}</h4>
              <p className="text-sm text-gray-500">{t('test_2_role')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: CTA */}
      <section className="w-full py-[150px] px-6 md:px-12 bg-white text-center">
        <div className="max-w-[800px] mx-auto">
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">{t('cta_title')}</h2>
          <p className="text-xl text-gray-500 mb-10">{t('cta_desc')}</p>
          <Link href="/About" className="inline-block bg-[#0a0a0a] text-white px-10 py-5 rounded-full text-lg font-bold hover:bg-gray-800 hover:-translate-y-1 transition-all shadow-xl">
            {t('cta_btn')}
          </Link>
        </div>
      </section>
    </div>
  );
}