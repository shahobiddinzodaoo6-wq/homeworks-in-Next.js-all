import React from 'react';
import {Link} from '../../../i18n/routing';
import {useTranslations} from 'next-intl';

export default function ServicePage() {
  const t = useTranslations('Service');
  
  const services = [
    { title: t('srv_1'), desc: t('srv_1_desc') },
    { title: t('srv_2'), desc: t('srv_2_desc') },
    { title: t('srv_3'), desc: t('srv_3_desc') }
  ];

  return (
    <div className="w-full">
      {/* 1. HERO */}
      <section className="w-full pt-[180px] pb-[100px] px-6 md:px-12 bg-[#0a0a0a] text-white">
        <div className="max-w-[1400px] mx-auto">
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter mb-6 relative z-10">
            {t('hero_title_1')} <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">{t('hero_title_2')}</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-[600px] mb-10">
            {t('hero_desc')}
          </p>
        </div>
      </section>

      {/* 2. SERVICES LISTING INTRO */}
      <section className="w-full py-[100px] px-6 md:px-12 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="text-3xl font-bold border-b border-black pb-4 mb-16">{t('list_title')}</h2>
        </div>
      </section>

      {/* 3, 4, 5. SERVICES DETAILED ROWS */}
      {services.map((srv, idx) => (
        <section key={idx} className={`w-full py-[80px] px-6 md:px-12 ${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
          <div className={`max-w-[1400px] mx-auto flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-16`}>
            <div className="w-full md:w-1/2">
              <h3 className="text-4xl md:text-5xl font-black mb-6">{srv.title}</h3>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                {srv.desc} {idx === 0 && t('srv_1_txt')}
              </p>
              {idx === 0 && (
                <ul className="space-y-3 font-semibold text-sm mb-8">
                  <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-black"></span> {t('srv_1_li_1')}</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-black"></span> {t('srv_1_li_2')}</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-black"></span> {t('srv_1_li_3')}</li>
                </ul>
              )}
            </div>
            <div className="w-full md:w-1/2 overflow-hidden rounded-3xl h-[500px]">
              <img src={idx === 1 ? '/images/interior.png' : '/images/hero.png'} alt="Service" className="w-full h-full object-cover hover:scale-110 transition-transform duration-[2s]" />
            </div>
          </div>
        </section>
      ))}

      {/* 6. OUR PROCESS (STEPS) */}
      <section className="w-full py-[140px] px-6 md:px-12 bg-[#0a0a0a] text-white">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="text-4xl md:text-6xl font-black mb-16 text-center">{t('meth_title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {['meth_1', 'meth_2', 'meth_3', 'meth_4'].map((step, i) => (
              <div key={i} className="border-t-2 border-gray-700 pt-6">
                <div className="text-5xl font-black text-gray-800 mb-4">0{i+1}</div>
                <h4 className="text-2xl font-bold mb-3">{t(step as any)}</h4>
                {i === 0 && (
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {t('meth_dl')}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="w-full py-[120px] px-6 md:px-12 bg-white text-center">
        <div className="max-w-[800px] mx-auto border border-gray-200 p-16 rounded-[40px] bg-gray-50 shadow-sm">
          <h2 className="text-4xl font-black mb-4">{t('cta_title')}</h2>
          <p className="text-gray-500 mb-8">{t('cta_desc')}</p>
          <Link href="#" className="bg-[#0a0a0a] text-white px-10 py-4 rounded-full font-bold hover:bg-black transition-transform hover:scale-105 inline-block">
            {t('cta_btn')}
          </Link>
        </div>
      </section>
    </div>
  );
}