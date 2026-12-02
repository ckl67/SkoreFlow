import { Outlet } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { config } from './../config/config';
import { useState } from 'react';
import TopNavbar from './TopNavbar';
import SideNavbar from './SideNavbar';
import DevPanel from '../dev/DevPanel';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
// Language
import { useTranslation } from 'react-i18next';
// +----------------------+
// | TopNavbar            |
// +----------------------+
// | Side |   Content     |
// | Nav  |               |
// | bar  |   <Bottom>    |
// +----------------------+
// | Footer               |
// +----------------------+

export default function MainLayout() {
  const [isOpen, setIsOpen] = useState(true);

  const { t } = useTranslation('common');
  return (
    <div className="flex flex-col h-screen w-screen">
      {/* ------------------------------------------------------------- */}
      {/*                     +++ TOP BAR HEADER +++                    */}
      {/* ------------------------------------------------------------- */}
      <header className="h-16 border-b shrink-0">
        <TopNavbar
          isOpen={isOpen}
          setIsOpen={setIsOpen}
        />
      </header>

      {/* ------------------------------------------------------------- */}
      {/*                      +++ BODY  +++                            */}
      {/* ------------------------------------------------------------- */}
      <div className="flex flex-1 relative overflow-hidden">
        {/* ------------------------- */}
        {/*     --- SIDEBAR ---       */}
        {/* ------------------------- */}
        {isOpen && (
          <aside
            className="
          flex
          flex-col
          w-16
          shrink-0
          px-2
          pb-6
          border-r
          justify-between
          bg-white"
          >
            <SideNavbar />
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-medium text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
              title={t('buttons.close-sidebar')}
            >
              <PanelLeftClose className="w-5 h-5" />
            </button>
          </aside>
        )}
        {/* ------------------------- */}
        {/*    --- MAIN LAYOUT ---    */}
        {/* ------------------------- */}
        {/* min-h-0 remove the minimum height imposed by the content otherwise scroll would not be possible */}
        <main
          className="
        flex flex-col
        h-full w-full
        min-h-0 overflow-auto
        p-2"
        >
          <Outlet />
        </main>
      </div>

      {/* ------------------------------------------------------------- */}
      {/*                      +++ FOOTER +++                           */}
      {/* ------------------------------------------------------------- */}
      <footer className="shrink-0 h-8 border-t border-gray-200 bg-white px-6 flex items-center justify-between text-xs text-slate-500">
        {/* At the Left */}
        <nav
          aria-label="Footer navigation"
          className="flex items-center gap-5"
        >
          <Link
            to="/terms"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors"
          >
            <span className="lg:hidden">{t('footerShort.terms-of-use')}</span>
            <span className="hidden lg:inline">{t('footer.terms-of-use')}</span>
          </Link>
          <Link
            to="/copyright"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors"
          >
            <span className="lg:hidden">
              {t('footerShort.copyright-policy')}
            </span>
            <span className="hidden lg:inline">
              {t('footer.copyright-policy')}
            </span>
          </Link>
          <Link
            to="/privacy"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors"
          >
            <span className="lg:hidden">{t('footerShort.privacy-policy')}</span>
            <span className="hidden lg:inline">
              {t('footer.privacy-policy')}
            </span>
          </Link>
          <Link
            to="/legal"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors"
          >
            <span className="lg:hidden">{t('footerShort.legal-notice')}</span>
            <span className="hidden lg:inline">{t('footer.legal-notice')}</span>
          </Link>
          <Link
            to="/license"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors"
          >
            <span className="lg:hidden">
              {t('footerShort.software-license')}
            </span>
            <span className="hidden lg:inline">
              {t('footer.software-license')}
            </span>
          </Link>
        </nav>
        {/* On the right */}
        <span className="text-slate-400">
          © {new Date().getFullYear()} SkoreFlow
        </span>
      </footer>
      {/* ------------------------------------------------------------- */}
      {/*                   +++ ACTION BUTTONS ++++                     */}
      {/* ------------------------------------------------------------- */}

      {/* ------------------------- */}
      {/*    --- DEV BUTTON  ---    */}
      {/* ------------------------- */}
      {config.testMode && <DevPanel />}
    </div>
  );
}
