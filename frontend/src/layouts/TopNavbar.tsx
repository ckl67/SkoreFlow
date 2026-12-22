import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/auth/useAuth';
import AvatarMenu from './AvatarMenu';
import { User } from 'lucide-react';
import { PanelLeftOpen } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { APP_VERSION, APP_COMMIT, APP_BUILD_DATE } from '../config/version';

type TopNavbarProps = {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
};

export default function TopNavbar({ isOpen, setIsOpen }: TopNavbarProps) {
  const { isAuthenticated } = useAuth();

  const { t } = useTranslation('common');
  return (
    <div className="flex items-center justify-between px-4 h-full">
      {/* Left-hand group: Sidebar button + Logo */}
      <div className="flex items-center gap-3">
        {!isOpen && (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="text-slate-400 hover:text-indigo-500 transition-colors duration-200 p-2 rounded-full hover:bg-slate-100"
            title={t('buttons.open-sidebar')}
          >
            <PanelLeftOpen className="w-5 h-5" />
          </button>
        )}
        <Link to="/">
          <img
            src="/images/linear-300x64.png"
            alt="SkoreFlow"
            className="h-8 w-auto cursor-pointer"
          />
        </Link>
        <i className="text-xs text-gray-400">
          {' '}
          - Demo Version :{APP_VERSION} {'  --  '} Date {APP_BUILD_DATE}
        </i>
      </div>

      {/* Right-hand group: Auth / Avatar */}
      <div className="flex items-center">
        {!isAuthenticated ? (
          <Link
            to="/login"
            className="text-slate-400 hover:text-indigo-500 transition-colors duration-200 p-2 rounded-full hover:bg-slate-100"
            title={t('buttons.sign-in')}
          >
            <User className="w-6 h-6" />
          </Link>
        ) : (
          <AvatarMenu />
        )}
      </div>
    </div>
  );
}
