import AppLayout from '@/Layouts/AppLayout';
import { Link } from '@inertiajs/react';
import { BookOpen, Users, GraduationCap } from 'lucide-react';

const cards = [
  { label: 'الصفوف الدراسية', href: '/classrooms', icon: BookOpen, desc: 'إدارة الصفوف والشعب', color: 'indigo' },
  { label: 'المعلمون', href: '/teachers', icon: Users, desc: 'إدارة بيانات المعلمين', color: 'blue' },
  { label: 'الطلاب', href: '/students', icon: GraduationCap, desc: 'إدارة بيانات الطلاب', color: 'green' },
];

export default function Dashboard() {
  return (
    <AppLayout title="لوحة التحكم">
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-slate-900">أهلاً بك 👋</h1>
        <p className="text-slate-600 mt-2">اختر أحد الأقسام للبدء في إدارة المدرسة</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map(card => {
          const Icon = card.icon;
          const bgColors = {
            indigo: 'bg-indigo-50 hover:bg-indigo-100',
            blue: 'bg-blue-50 hover:bg-blue-100',
            green: 'bg-green-50 hover:bg-green-100',
          };
          const iconColors = {
            indigo: 'text-indigo-600',
            blue: 'text-blue-600',
            green: 'text-green-600',
          };

          return (
            <Link
              key={card.href}
              href={card.href}
              className={`group block p-8 bg-white border border-slate-200 rounded-xl transition-all hover:shadow-lg hover:border-slate-300 ${bgColors[card.color as keyof typeof bgColors]}`}
            >
              <div className={`w-14 h-14 rounded-lg ${bgColors[card.color as keyof typeof bgColors]} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <Icon className={`w-7 h-7 ${iconColors[card.color as keyof typeof iconColors]}`} />
              </div>
              <p className="text-lg font-bold text-slate-900">{card.label}</p>
              <p className="text-sm text-slate-600 mt-2">{card.desc}</p>
              <div className="mt-4 flex items-center gap-2 text-indigo-600 font-medium text-sm group-hover:gap-3 transition-all">
                <span>الذهاب</span>
                <span>←</span>
              </div>
            </Link>
          );
        })}
      </div>
    </AppLayout>
  );
}
