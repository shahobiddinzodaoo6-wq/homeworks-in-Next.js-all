import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { Globe, Share2, ArrowRight } from "lucide-react";
import {NextIntlClientProvider} from 'next-intl';
import {getMessages, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing} from '../../i18n/routing';
import {Link} from '../../i18n/routing';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import {useTranslations} from 'next-intl';


export const metadata: Metadata = {
  title: "ArchStudio | Modern Architecture",
  description: "Premium Digital Aesthetics for Architecture",
};

export default async function RootLayout(props: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const { locale } = await props.params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className="scroll-smooth">
      <body className="bg-white text-black font-sans antialiased overflow-x-hidden">
        <NextIntlClientProvider messages={messages}>
          <LayoutContent>{props.children}</LayoutContent>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

function LayoutContent({ children }: { children: React.ReactNode }) {
  const t = useTranslations('Layout');
  return (
    <>
      <header className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/80 border-b border-gray-100 transition-all duration-300">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between py-4 px-6 md:px-12">
          <Link href="/" className="text-xl md:text-2xl font-black tracking-tighter">
            ARCH<span className="text-gray-400">STUDIO.</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-10 text-[13px] font-semibold text-gray-500 uppercase tracking-widest">
            <Link href="/" className="hover:text-black transition-colors">{t('nav_home')}</Link>
            <Link href="/Service" className="hover:text-black transition-colors">{t('nav_service')}</Link>
            <Link href="/About" className="hover:text-black transition-colors">{t('nav_about')}</Link>
          </nav>

          <div className="hidden md:flex items-center gap-6">
            <LanguageSwitcher />
            <button className="flex items-center gap-2 bg-[#0a0a0a] hover:bg-gray-800 text-white px-6 py-2.5 rounded-full text-[13px] font-semibold transition-all">
              <span>{t('get_in_touch')}</span>
              <ArrowRight size={16} />
            </button>
          </div>

          <button className="md:hidden p-2 text-black">
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
          </button>
        </div>
      </header>

      <main className="pt-[72px] min-h-screen">
        {children}
      </main>

      <footer className="w-full bg-[#0a0a0a] text-white pt-[100px] pb-[40px] px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-[100px]">
            <div className="col-span-1 md:col-span-2">
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-6">
                ARCH<span className="text-gray-600">STUDIO.</span>
              </h2>
              <p className="text-gray-400 max-w-sm text-sm leading-relaxed">
                {t('footer_desc')}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold tracking-widest text-[#555] mb-6 uppercase">{t('footer_explore')}</h3>
              <ul className="flex flex-col gap-4 text-sm font-medium text-gray-400">
                <li><Link href="/" className="hover:text-white transition-colors">{t('nav_home')}</Link></li>
                <li><Link href="/Service" className="hover:text-white transition-colors">{t('nav_service')}</Link></li>
                <li><Link href="/About" className="hover:text-white transition-colors">{t('nav_about')}</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">{t('footer_portfolio')}</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold tracking-widest text-[#555] mb-6 uppercase">{t('footer_connect')}</h3>
              <ul className="flex flex-col gap-4 text-sm font-medium text-gray-400">
                <li><Link href="#" className="hover:text-white transition-colors">Instagram</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">LinkedIn</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">{t('footer_privacy')}</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">{t('footer_terms')}</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
            <p>{t('footer_rights')}</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <Globe size={16} className="hover:text-white cursor-pointer transition-colors" />
              <Share2 size={16} className="hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}












