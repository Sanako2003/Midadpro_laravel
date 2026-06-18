import { Link, usePage } from '@inertiajs/react';
import { ReactNode } from 'react';
import { PageProps } from '@/types';
import { LayoutDashboard, BookOpen, Users, GraduationCap, LogOut, Menu } from 'lucide-react';
import { useState } from 'react';

interface Props {
  children: ReactNode;
  title?: string;
}

const navItems = [
  { href: '/dashboard', label: 'لوحة التحكم', icon: LayoutDashboard },
  { href: '/classrooms', label: 'الصفوف الدراسية', icon: BookOpen },
  { href: '/teachers', label: 'المعلمون', icon: Users },
  { href: '/students', label: 'الطلاب', icon: GraduationCap },
];

export default function AppLayout({ children, title }: Props) {
  const { url, props } = usePage<PageProps>();
  const user = props.auth.user;
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-slate-50 font-sans" dir="rtl">
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white border-l border-slate-200 flex flex-col shrink-0 transition-all duration-300 shadow-sm`}>
        <div className="px-6 py-6 border-b border-slate-100">
          <div className="flex items-center justify-between">
            <div className={`${sidebarOpen ? 'block' : 'hidden'}`}>
              <h1 className="text-base font-bold text-slate-900">🏫 المدرسة</h1>
              <p className="text-xs text-slate-500 mt-1">نظام الإدارة الذكي</p>
            </div>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5 text-slate-600" />
            </button>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map(item => {
            const active = url.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  active
                    ? 'bg-indigo-50 text-indigo-700 shadow-sm'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                {sidebarOpen && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-sm font-bold text-white shrink-0">
              {user.name.charAt(0).toUpperCase()}
            </div>
            {sidebarOpen && (
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-slate-900 truncate">{user.name}</p>
                <Link
                  href="/logout"
                  method="post"
                  as="button"
                  className="text-xs text-slate-500 hover:text-red-600 transition-colors mt-1 block text-right"
                >
                  تسجيل الخروج
                </Link>
              </div>
            )}
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        {title && (
          <header className="px-8 py-5 bg-white border-b border-slate-100 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">{title}</h2>
          </header>
        )}
        <div className="flex-1 overflow-y-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
