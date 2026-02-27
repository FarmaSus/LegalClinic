import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import type { ComponentType } from 'react';
import {
  LayoutDashboard,
  TrendingUp,
  Users,
  Briefcase,
  Calendar,
  CheckSquare,
  FileText,
  FileSignature,
  DollarSign,
  BarChart3,
  Settings,
  Shield,
  Scale,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { clsx } from 'clsx';
import { useSidebarStore } from '@/store/sidebarStore';
import { useAuthStore } from '@/store/authStore';
import { SIDEBAR_EXPANDED, SIDEBAR_COLLAPSED } from './MainLayout';

const mainNavItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/leads', icon: TrendingUp, label: 'Leads' },
  { to: '/clients', icon: Users, label: 'Clientes' },
  { to: '/cases', icon: Briefcase, label: 'Casos' },
  { to: '/deadlines', icon: Calendar, label: 'Prazos & Agenda' },
  { to: '/tasks', icon: CheckSquare, label: 'Tarefas' },
  { to: '/documents', icon: FileText, label: 'Documentos' },
  { to: '/contracts', icon: FileSignature, label: 'Contratos' },
  { to: '/financial', icon: DollarSign, label: 'Financeiro' },
  { to: '/reports', icon: BarChart3, label: 'Relatórios' },
] as const;

const bottomNavItems = [
  { to: '/settings', icon: Settings, label: 'Configurações' },
  { to: '/audit', icon: Shield, label: 'Auditoria' },
] as const;

interface NavItemProps {
  to: string;
  icon: ComponentType<{ className?: string }>;
  label: string;
  collapsed: boolean;
}

function NavItem({ to, icon: Icon, label, collapsed }: NavItemProps) {
  const { closeMobile } = useSidebarStore();

  return (
    <NavLink
      to={to}
      end={to === '/'}
      onClick={closeMobile}
      className={({ isActive }) =>
        clsx(
          'group relative flex items-center rounded-lg transition-all duration-200 overflow-hidden',
          collapsed ? 'justify-center h-10 w-10 mx-auto' : 'gap-3 px-3 h-10',
          isActive
            ? 'bg-white/[0.12] text-white font-medium'
            : 'text-white/60 hover:bg-white/[0.07] hover:text-white/90'
        )
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <motion.div
              layoutId="sidebar-active"
              className="absolute left-0 top-1 bottom-1 w-[3px] bg-[#D4AF37] rounded-r-full"
              transition={{ type: 'spring', stiffness: 500, damping: 35 }}
            />
          )}
          <Icon
            className={clsx(
              'size-[18px] shrink-0 transition-colors',
              isActive ? 'text-[#D4AF37]' : 'text-white/60 group-hover:text-white/90'
            )}
          />
          {!collapsed && (
            <span className="text-[13px] truncate whitespace-nowrap">{label}</span>
          )}
        </>
      )}
    </NavLink>
  );
}

export function Sidebar() {
  const { isCollapsed, isMobileOpen, toggle, closeMobile } = useSidebarStore();
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    closeMobile();
    navigate('/login');
  };

  const width = isMobileOpen
    ? SIDEBAR_EXPANDED
    : isCollapsed
      ? SIDEBAR_COLLAPSED
      : SIDEBAR_EXPANDED;

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMobile}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px] lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        style={{ width }}
        className={clsx(
          'fixed left-0 top-0 z-50 h-screen flex flex-col overflow-hidden',
          'bg-gradient-to-b from-[#0B2A5B] via-[#0A2550] to-[#071D3F]',
          'transition-all duration-300 ease-out',
          'lg:translate-x-0',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Logo */}
        <div className={clsx('flex items-center shrink-0 h-16 border-b border-white/[0.08]', isCollapsed && !isMobileOpen ? 'justify-center px-2' : 'px-5')}>
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex items-center justify-center size-9 rounded-lg bg-[#D4AF37]/20 shrink-0">
              <Scale className="size-5 text-[#D4AF37]" />
            </div>
            {(!isCollapsed || isMobileOpen) && (
              <div className="min-w-0">
                <span className="text-[15px] font-bold text-white tracking-tight block">LegalClinic</span>
                <div className="h-[2px] w-10 bg-gradient-to-r from-[#D4AF37] to-transparent mt-0.5 rounded-full" />
              </div>
            )}
          </div>
        </div>

        {/* Main nav */}
        <nav className={clsx('flex-1 overflow-y-auto py-4 space-y-0.5', isCollapsed && !isMobileOpen ? 'px-2' : 'px-3')}>
          {mainNavItems.map((item) => (
            <NavItem
              key={item.to}
              to={item.to}
              icon={item.icon}
              label={item.label}
              collapsed={isCollapsed && !isMobileOpen}
            />
          ))}
        </nav>

        {/* Divider */}
        <div className="px-4"><div className="h-px bg-white/[0.08]" /></div>

        {/* Bottom nav */}
        <nav className={clsx('py-3 space-y-0.5', isCollapsed && !isMobileOpen ? 'px-2' : 'px-3')}>
          {bottomNavItems.map((item) => (
            <NavItem
              key={item.to}
              to={item.to}
              icon={item.icon}
              label={item.label}
              collapsed={isCollapsed && !isMobileOpen}
            />
          ))}
        </nav>

        {/* User area */}
        <div className={clsx('border-t border-white/[0.08] py-3', isCollapsed && !isMobileOpen ? 'px-2' : 'px-3')}>
          {(!isCollapsed || isMobileOpen) ? (
            <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-white/[0.05]">
              <div className="size-8 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8891A] flex items-center justify-center shrink-0">
                <span className="text-xs font-bold text-white">
                  {user?.name?.split(' ').map((n) => n[0]).join('').slice(0, 2) ?? 'U'}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-medium text-white truncate">{user?.name ?? 'Usuário'}</p>
                <p className="text-[11px] text-white/50 capitalize">{user?.role ?? 'admin'}</p>
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="size-8 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8891A] flex items-center justify-center">
                <span className="text-xs font-bold text-white">
                  {user?.name?.split(' ').map((n) => n[0]).join('').slice(0, 2) ?? 'U'}
                </span>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={handleLogout}
            className={clsx(
              'flex items-center rounded-lg text-white/50 hover:bg-white/[0.07] hover:text-white/80 transition-all mt-2',
              isCollapsed && !isMobileOpen ? 'justify-center h-9 w-9 mx-auto' : 'gap-2 w-full px-3 h-9'
            )}
          >
            <LogOut className="size-4 shrink-0" />
            {(!isCollapsed || isMobileOpen) && <span className="text-[13px]">Sair</span>}
          </button>
        </div>

        {/* Collapse toggle - desktop only */}
        <button
          type="button"
          onClick={toggle}
          className="hidden lg:flex items-center justify-center h-8 border-t border-white/[0.08] text-white/40 hover:text-white/70 hover:bg-white/[0.05] transition-colors"
        >
          {isCollapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
        </button>
      </aside>
    </>
  );
}
