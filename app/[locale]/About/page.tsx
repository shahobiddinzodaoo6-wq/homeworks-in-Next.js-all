import React from 'react';
import {Link} from '../../../i18n/routing';
import {useTranslations} from 'next-intl';

export default function AboutPage() {
  const t = useTranslations('About');

  return (
    <div className="w-full">
      {/* 1. HERO SECTION */}
      <section className="w-full pt-[150px] pb-[80px] px-6 md:px-12 bg-gray-50">
        <div className="max-w-[1400px] mx-auto text-center">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-[#0a0a0a] mb-6">
            {t('hero_title_1')} <span className="text-gray-400">{t('hero_title_2')}</span>
          </h1>
          <p className="text-xl text-gray-500 max-w-[700px] mx-auto leading-relaxed">
            {t('hero_desc')}
          </p>
        </div>
      </section>

      {/* 2. OUR VISION / MISSION */}
      <section className="w-full py-[120px] px-6 md:px-12 bg-white">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="relative rounded-3xl overflow-hidden h-[500px]">
            <img src="/images/hero.png" alt="Architecture" className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="text-4xl font-black mb-6">{t('vis_title')}</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              {t('vis_desc_1')}
            </p>
            <p className="text-gray-600 text-lg leading-relaxed border-l-4 border-black pl-6 italic">
              "{t('vis_desc_2')}"
            </p>
          </div>
        </div>
      </section>

      {/* 3. CORE VALUES */}
      <section className="w-full py-[120px] bg-[#0a0a0a] text-white px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-16">{t('values_title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {['val_1', 'val_2', 'val_3'].map((v, i) => (
              <div key={i} className="bg-[#151515] p-10 rounded-3xl border border-gray-800 hover:border-gray-600 transition-colors">
                <h3 className="text-2xl font-bold mb-4">{t(v as any)}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {t('val_desc')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. THE TEAM */}
      <section className="w-full py-[120px] px-6 md:px-12 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="text-4xl font-black mb-16 text-center">{t('team_title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="text-center group">
                <div className="w-full aspect-square bg-gray-200 rounded-full mb-6 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop" alt="Team member" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <h3 className="font-bold text-xl mb-1">Architect Name</h3>
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">{t('team_role')}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. AWARDS/RECOGNITIONS */}
      <section className="w-full py-[100px] bg-gray-50 px-6 md:px-12 border-y border-gray-200">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          <h2 className="text-3xl font-black w-full md:w-1/3" dangerouslySetInnerHTML={{ __html: t('award_title').replace(' ', '<br/>') }}></h2>
          <div className="w-full md:w-2/3 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Logos mockup */}
            <div className="text-2xl font-black text-center">{t('award_mock')} 1</div>
            <div className="text-2xl font-black text-center">{t('award_mock')} 2</div>
            <div className="text-2xl font-black text-center">{t('award_mock')} 3</div>
            <div className="text-2xl font-black text-center">{t('award_mock')} 4</div>
          </div>
        </div>
      </section>

      {/* 6. OUR STUDIO (IMAGE FULL) */}
      <section className="relative w-full h-[600px] overflow-hidden">
        <img src="/images/hero.png" alt="Studio" className="w-full h-full object-cover opacity-80" />
        <div className="absolute inset-0 bg-black/40 flex items-center p-12">
          <h2 className="text-white text-5xl md:text-7xl font-black max-w-2xl">{t('studio_title')}</h2>
        </div>
      </section>

      {/* 7. ABOUT CTA */}
      <section className="w-full py-[120px] px-6 md:px-12 bg-white text-center">
        <div className="max-w-[800px] mx-auto">
          <h2 className="text-4xl md:text-5xl font-black mb-6">{t('cta_title')}</h2>
          <p className="text-gray-500 mb-8 text-lg">{t('cta_desc')}</p>
          <Link href="#" className="border-2 border-black px-10 py-4 rounded-full font-bold hover:bg-black hover:text-white transition-colors">
            {t('cta_btn')}
          </Link>
        </div>
      </section>
    </div>
  );
}