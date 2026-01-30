import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { Language } from '../types';
import { Globe, Plus, LayoutGrid } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-indigo-600 hover:text-indigo-700 transition-colors">
            <LayoutGrid className="w-6 h-6" />
            <span>{t('appTitle')}</span>
          </Link>

          <div className="flex items-center gap-4">
            <Link 
              to="/add" 
              className={`hidden md:flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                location.pathname === '/add' 
                  ? 'bg-indigo-100 text-indigo-700' 
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md hover:shadow-lg'
              }`}
            >
              <Plus className="w-4 h-4" />
              {t('addProject')}
            </Link>

            <div className="relative group">
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-slate-100 text-slate-600 font-medium text-sm transition-colors">
                <Globe className="w-4 h-4" />
                <span>{language}</span>
              </button>
              
              <div className="absolute right-0 top-full mt-2 w-32 bg-white rounded-xl shadow-xl border border-slate-100 p-1 hidden group-hover:block animate-in fade-in slide-in-from-top-2">
                {Object.values(Language).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm ${
                      language === lang ? 'bg-indigo-50 text-indigo-600 font-medium' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {lang === Language.JP ? '日本語' : lang === Language.UZ ? 'O‘zbek' : 'Русский'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        {children}
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
        <div className="container mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} JDU Student Showcase. All rights reserved.</p>
        </div>
      </footer>

      {/* Mobile Floating Action Button */}
      <Link 
        to="/add" 
        className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-indigo-600 text-white rounded-full shadow-xl flex items-center justify-center hover:bg-indigo-700 transition-colors z-50"
        aria-label="Add Project"
      >
        <Plus className="w-6 h-6" />
      </Link>
    </div>
  );
};