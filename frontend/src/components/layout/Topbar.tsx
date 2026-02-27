import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Menu,
  Search,
  Bell,
  User,
  Settings,
  LogOut,
  X,
} from 'lucide-react';
import { useSidebarStore } from '@/store/sidebarStore';
import { useAuthStore } from '@/store/authStore';

const routeTitles: Record<string, string> = {
  '/': 'Dashboard',
  '/leads': 'Leads',
  '/clients': 'Clientes',
  '/cases': 'Casos',
  '/deadlines': 'Prazos & Agenda',
  '/tasks': 'Tarefas',
  '/documents': 'Documentos',
  '/contracts': 'Contratos',
  '/financial': 'Financeiro',
  '/reports': 'Relatórios',
  '/settings': 'Configurações',
  '/audit': 'Auditoria',
};

function getPageTitle(pathname: string): string {
  if (pathname === '/') return 'Dashboard';
  if (pathname.startsWith('/clients/')) return 'Detalhe do Cliente';
  if (pathname.startsWith('/cases/')) return 'Detalhe do Caso';
  if (pathname.startsWith('/contracts/')) return 'Detalhe do Contrato';
  return routeTitles[pathname] ?? 'LegalClinic';
}

export interface TopbarProps {
  title?: string;
}

export function Topbar({ title }: TopbarProps) {
  const { pathname } = useLocation();
  const { toggle, toggleMobile } = useSidebarStore();
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const pageTitle = title ?? getPageTitle(pathname);

  const handleSidebarToggle = () => {
    if (window.innerWidth >= 1024) toggle();
    else toggleMobile();
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-14 sm:h-16 px-3 sm:px-5 lg:px-8 bg-white border-b border-gray-200/80">
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleSidebarToggle}
          className="p-2 -ml-2 rounded-lg text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-colors"
        >
          <Menu className="size-5" />
        </button>
        <h1 className="text-lg font-semibold text-gray-900 tracking-tight">{pageTitle}</h1>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Search */}
        <div className="relative">
          {searchOpen ? (
            <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 w-48 sm:w-64">
              <Search className="size-4 text-gray-400 shrink-0" />
              <input
                ref={searchRef}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Buscar..."
                className="flex-1 bg-transparent text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => { setSearchOpen(false); setSearchValue(''); }}
                className="p-0.5 rounded text-gray-400 hover:text-gray-600"
              >
                <X className="size-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="p-2 rounded-lg text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-colors"
            >
              <Search className="size-5" />
            </button>
          )}
        </div>

        {/* Notifications */}
        <button
          type="button"
          className="relative p-2 rounded-lg text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-colors"
        >
          <Bell className="size-5" />
          <span className="absolute top-1.5 right-1.5 size-2 bg-[#D4AF37] rounded-full ring-2 ring-white" />
        </button>

        {/* User */}
        <div ref={userMenuRef} className="relative ml-1">
          <button
            type="button"
            onClick={() => setUserMenuOpen((v) => !v)}
            className="flex items-center gap-2 pl-3 border-l border-gray-200 cursor-pointer hover:opacity-90 transition-opacity"
          >
            <div className="size-8 rounded-full bg-gradient-to-br from-[#0B2A5B] to-[#1E63D6] flex items-center justify-center">
              <span className="text-[11px] font-bold text-white">
                {user?.name?.split(' ').map((n) => n[0]).join('').slice(0, 2) ?? 'U'}
              </span>
            </div>
            <span className="hidden sm:block text-sm font-medium text-gray-700 max-w-[120px] truncate">
              {user?.name ?? 'Usuário'}
            </span>
          </button>

          <AnimatePresence>
            {userMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -4, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-2 w-48 py-1 bg-white rounded-lg shadow-lg border border-gray-200 z-50"
              >
                <button
                  type="button"
                  onClick={() => { navigate('/settings'); setUserMenuOpen(false); }}
                  className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <User className="size-4" /> Perfil
                </button>
                <button
                  type="button"
                  onClick={() => { navigate('/settings'); setUserMenuOpen(false); }}
                  className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <Settings className="size-4" /> Configurações
                </button>
                <div className="h-px bg-gray-100 my-1" />
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  <LogOut className="size-4" /> Sair
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
