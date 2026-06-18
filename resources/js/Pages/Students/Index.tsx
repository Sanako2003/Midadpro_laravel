import AppLayout from '@/Layouts/AppLayout';
import { Badge, EmptyState, PageHeader, RowActions, TableCard } from '@/Components/UI';

interface Classroom {
  id: number;
  name: string;
}

interface Student {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  birth_date: string | null;
  classroom: Classroom | null;
}

interface Props {
  students: Student[];
}

export default function StudentsIndex({ students }: Props) {
  return (
    <AppLayout title="الطلاب">
      <PageHeader
        title="الطلاب"
        subtitle="إدارة بيانات الطلاب ومعلوماتهم"
        action={{ label: 'طالب جديد', href: '/students/create' }}
      />

      {students.length === 0 ? (
        <EmptyState label="طالب جديد" href="/students/create" />
      ) : (
        <TableCard>
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-right px-6 py-4 text-xs font-semibold text-slate-600">الاسم</th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-slate-600">البريد الإلكتروني</th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-slate-600">الهاتف</th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-slate-600">تاريخ الميلاد</th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-slate-600">الصف</th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-slate-600">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {students.map(s => (
                <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-slate-900">{s.name}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{s.email}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{s.phone ?? '-'}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{s.birth_date ?? '-'}</td>
                  <td className="px-6 py-4 text-sm">
                    {s.classroom
                      ? <Badge color="indigo">{s.classroom.name}</Badge>
                      : <span className="text-slate-400">-</span>}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <RowActions
                      editHref={`/students/${s.id}/edit`}
                      deleteHref={`/students/${s.id}`}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableCard>
      )}
    </AppLayout>
  );
}
