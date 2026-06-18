import { Link } from '@inertiajs/react';
import { ReactNode } from 'react';
import { AlertCircle, Check, Info, AlertTriangle } from 'lucide-react';

type BadgeColor = 'indigo' | 'blue' | 'amber' | 'slate' | 'red' | 'green';

const badgeStyles: Record<BadgeColor, string> = {
  indigo: 'bg-indigo-50 text-indigo-700 border border-indigo-200',
  blue: 'bg-blue-50 text-blue-700 border border-blue-200',
  amber: 'bg-amber-50 text-amber-700 border border-amber-200',
  slate: 'bg-slate-100 text-slate-600 border border-slate-200',
  red: 'bg-red-50 text-red-600 border border-red-200',
  green: 'bg-green-50 text-green-700 border border-green-200',
};

export function Badge({ children, color = 'slate' }: { children: ReactNode; color?: BadgeColor }) {
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${badgeStyles[color]}`}>
      {children}
    </span>
  );
}

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="flex items-start justify-between mb-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
        {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
      </div>
      {action && (
        <Link
          href={action.href}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 active:bg-indigo-800 transition-colors shadow-sm hover:shadow-md"
        >
          + {action.label}
        </Link>
      )}
    </div>
  );
}

export function TableCard({ children }: { children: ReactNode }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      {children}
    </div>
  );
}

export function EmptyState({ label, href }: { label: string; href: string }) {
  return (
    <div className="py-20 flex flex-col items-center gap-4 text-center">
      <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center">
        <AlertCircle className="w-8 h-8 text-slate-400" />
      </div>
      <div>
        <p className="text-slate-500 text-sm font-medium">لا توجد بيانات بعد</p>
        <p className="text-slate-400 text-xs mt-1">ابدأ بإضافة عنصر جديد</p>
      </div>
      <Link
        href={href}
        className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors mt-2"
      >
        + {label}
      </Link>
    </div>
  );
}

export function RowActions({
  editHref,
  deleteHref,
  showHref,
}: {
  editHref: string;
  deleteHref: string;
  showHref?: string;
}) {
  return (
    <div className="flex items-center gap-2">
      {showHref && (
        <Link
          href={showHref}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-200 rounded-md text-slate-600 bg-white hover:bg-slate-50 hover:border-slate-300 transition-colors"
        >
          <Info className="w-3.5 h-3.5" />
          عرض
        </Link>
      )}
      <Link
        href={editHref}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-200 rounded-md text-slate-600 bg-white hover:bg-slate-50 hover:border-slate-300 transition-colors"
      >
        تعديل
      </Link>
      <Link
        href={deleteHref}
        method="delete"
        as="button"
        onBefore={() => confirm('هل أنت متأكد من الحذف؟')}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-red-200 rounded-md text-red-600 bg-white hover:bg-red-50 hover:border-red-300 transition-colors"
      >
        حذف
      </Link>
    </div>
  );
}

export function FormCard({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-2xl bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
      {children}
    </div>
  );
}

export function Field({
  label,
  error,
  children,
  required,
}: {
  label: string;
  error?: string;
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <div className="mb-6">
      <label className="block text-sm font-semibold text-slate-700 mb-2">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {children}
      {error && (
        <div className="mt-2 flex items-center gap-1.5 text-xs text-red-600">
          <AlertCircle className="w-3.5 h-3.5" />
          {error}
        </div>
      )}
    </div>
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-800 bg-white placeholder-slate-400
        focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all
        disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed
        ${props.className ?? ''}`}
    />
  );
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={`w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-800 bg-white placeholder-slate-400
        focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none
        disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed
        ${props.className ?? ''}`}
    />
  );
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={`w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-800 bg-white
        focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all
        disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed
        ${props.className ?? ''}`}
    />
  );
}

export function FormActions({ cancelHref }: { cancelHref: string }) {
  return (
    <div className="flex items-center gap-3 mt-8 pt-6 border-t border-slate-100">
      <button
        type="submit"
        className="inline-flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 active:bg-indigo-800 transition-colors shadow-sm hover:shadow-md"
      >
        <Check className="w-4 h-4" />
        حفظ
      </button>
      <Link
        href={cancelHref}
        className="px-6 py-2.5 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 hover:border-slate-300 transition-colors"
      >
        إلغاء
      </Link>
    </div>
  );
}

export function Alert({
  type = 'info',
  title,
  message,
}: {
  type?: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
}) {
  const styles = {
    success: 'bg-green-50 border-green-200 text-green-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-amber-50 border-amber-200 text-amber-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
  };

  const icons = {
    success: <Check className="w-5 h-5" />,
    error: <AlertCircle className="w-5 h-5" />,
    warning: <AlertTriangle className="w-5 h-5" />,
    info: <Info className="w-5 h-5" />,
  };

  return (
    <div className={`flex items-start gap-3 p-4 border rounded-lg ${styles[type]}`}>
      {icons[type]}
      <div>
        <p className="font-semibold text-sm">{title}</p>
        <p className="text-xs mt-1 opacity-90">{message}</p>
      </div>
    </div>
  );
}

export function StatCard({
  label,
  value,
  icon: Icon,
  color = 'indigo',
}: {
  label: string;
  value: string | number;
  icon?: React.ComponentType<{ className?: string }>;
  color?: 'indigo' | 'blue' | 'green' | 'amber';
}) {
  const bgColors = {
    indigo: 'bg-indigo-50',
    blue: 'bg-blue-50',
    green: 'bg-green-50',
    amber: 'bg-amber-50',
  };

  const textColors = {
    indigo: 'text-indigo-700',
    blue: 'text-blue-700',
    green: 'text-green-700',
    amber: 'text-amber-700',
  };

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-slate-600 text-sm font-medium">{label}</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">{value}</p>
        </div>
        {Icon && (
          <div className={`w-12 h-12 rounded-lg ${bgColors[color]} flex items-center justify-center`}>
            <Icon className={`w-6 h-6 ${textColors[color]}`} />
          </div>
        )}
      </div>
    </div>
  );
}
