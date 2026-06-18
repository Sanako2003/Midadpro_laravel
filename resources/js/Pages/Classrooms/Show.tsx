import AppLayout from '@/Layouts/AppLayout';
import { Badge, PageHeader, TableCard } from '@/Components/UI';
import { Link } from '@inertiajs/react';

interface Teacher {
  id: number;
  name: string;
  specialization: string | null;
  email: string;
}

interface Student {
  id: number;
  name: string;
  email: string;
  birth_date: string | null;
}

interface Classroom {
  id: number;
  name: string;
  description: string | null;
  capacity: number;
  teachers: Teacher[];
  students: Student[];
}

interface Props {
  classroom: Classroom;
}

export default function ClassroomsShow({ classroom }: Props) {
  return (
    <AppLayout title={classroom.name}>
      <PageHeader
        title={classroom.name}
        subtitle={classroom.description ?? undefined}
      />

      <div className="grid grid-cols-3 gap-6 mb-8">
        {[
          { label: 'السعة الاستيعابية', value: classroom.capacity, color: 'indigo' },
          { label: 'عدد الطلاب', value: classroom.students.length, color: 'blue' },
          { label: 'عدد المعلمين', value: classroom.teachers.length, color: 'green' },
        ].map(s => {
          const bgColors = {
            indigo: 'bg-indigo-50',
            blue: 'bg-blue-50',
            green: 'bg-green-50',
          };
          const textColors = {
            indigo: 'text-indigo-700',
            blue: 'text-blue-700',
            green: 'text-green-700',
          };
          return (
            <div key={s.label} className={`bg-white border border-slate-200 rounded-lg p-6 shadow-sm ${bgColors[s.color as keyof typeof bgColors]}`}>
              <p className="text-xs font-medium text-slate-600 mb-2">{s.label}</p>
              <p className={`text-3xl font-bold ${textColors[s.color as keyof typeof textColors]}`}>{s.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">المعلمون</h3>
            <Badge color="green">{classroom.teachers.length}</Badge>
          </div>
          <TableCard>
            {classroom.teachers.length === 0 ? (
              <p className="px-6 py-12 text-center text-sm text-slate-500">لا يوجد معلمون مضافون</p>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-right px-6 py-3 text-xs font-semibold text-slate-600">الاسم</th>
                    <th className="text-right px-6 py-3 text-xs font-semibold text-slate-600">التخصص</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {classroom.teachers.map(t => (
                    <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-semibold text-slate-900">{t.name}</td>
                      <td className="px-6 py-4">
                        <Badge color="amber">{t.specialization ?? '-'}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </TableCard>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">الطلاب</h3>
            <Badge color="blue">{classroom.students.length}</Badge>
          </div>
          <TableCard>
            {classroom.students.length === 0 ? (
              <p className="px-6 py-12 text-center text-sm text-slate-500">لا يوجد طلاب مضافون</p>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-right px-6 py-3 text-xs font-semibold text-slate-600">الاسم</th>
                    <th className="text-right px-6 py-3 text-xs font-semibold text-slate-600">تاريخ الميلاد</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {classroom.students.map(s => (
                    <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-semibold text-slate-900">{s.name}</td>
                      <td className="px-6 py-4 text-slate-600">{s.birth_date ?? '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </TableCard>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-slate-200">
        <Link
          href="/classrooms"
          className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
        >
          ← العودة إلى الصفوف
        </Link>
      </div>
    </AppLayout>
  );
}
