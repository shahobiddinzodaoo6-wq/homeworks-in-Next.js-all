"use client";

import { usePathname, useRouter } from '../i18n/routing';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { useLocale } from 'next-intl';
import { useState, useRef, useEffect } from 'react';

export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const changeLocale = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale });
    setIsOpen(false);
  };

  // Close dropdown when clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const languages = [
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'ru', label: 'Русский', flag: '🇷🇺' },
    { code: 'tj', label: 'Тоҷикӣ', flag: '🇹🇯' },
  ];

  return (
    <div className="relative" ref={dropdownRef}>
      {/* TRIGGER BUTTON */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 border focus:outline-none ${
          isOpen 
            ? 'bg-gray-100 border-gray-200 shadow-inner' 
            : 'bg-white border-transparent hover:bg-gray-50 hover:border-gray-200'
        }`}
      >
        <Globe size={18} className={`text-gray-700 transition-transform duration-700 ease-in-out ${isOpen ? 'rotate-180 scale-110' : 'rotate-0'}`} />
        <span className="uppercase text-[13px] font-black text-gray-800 tracking-widest">
          {locale}
        </span>
        <ChevronDown size={14} className={`text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`} />
      </button>

      {/* DROPDOWN MENU */}
      <div 
        className={`absolute top-full right-0 mt-3 bg-white/90 backdrop-blur-xl border border-gray-100 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] rounded-2xl w-[170px] overflow-hidden transition-all duration-400 origin-top-right z-50 ${
          isOpen 
            ? 'opacity-100 scale-100 translate-y-0 visible' 
            : 'opacity-0 scale-95 -translate-y-4 invisible'
        }`}
      >
        <div className="p-2 flex flex-col gap-1">
          {languages.map((lang) => (
            <button 
              key={lang.code}
              onClick={() => changeLocale(lang.code)} 
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 group ${
                locale === lang.code 
                  ? 'bg-black text-white shadow-lg' 
                  : 'hover:bg-gray-100/80 text-gray-600 hover:text-black'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-lg group-hover:scale-125 transition-transform duration-300 origin-center">{lang.flag}</span>
                <span className="tracking-wide">{lang.label}</span>
              </div>
              {locale === lang.code && (
                <Check size={16} className="text-white animate-in zoom-in duration-300" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
