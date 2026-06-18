import AppLayout from '@/Layouts/AppLayout';
import { Badge, EmptyState, PageHeader, RowActions, TableCard } from '@/Components/UI';

interface Classroom {
  id: number;
  name: string;
}

interface Teacher {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  specialization: string | null;
  classroom: Classroom | null;
}

interface Props {
  teachers: Teacher[];
}

export default function TeachersIndex({ teachers }: Props) {
  return (
    <AppLayout title="المعلمون">
      <PageHeader
        title="المعلمون"
        subtitle="إدارة بيانات المعلمين والمعلومات الأكاديمية"
        action={{ label: 'معلم جديد', href: '/teachers/create' }}
      />

      {teachers.length === 0 ? (
        <EmptyState label="معلم جديد" href="/teachers/create" />
      ) : (
        <TableCard>
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-right px-6 py-4 text-xs font-semibold text-slate-600">الاسم</th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-slate-600">البريد الإلكتروني</th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-slate-600">الهاتف</th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-slate-600">التخصص</th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-slate-600">الصف</th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-slate-600">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {teachers.map(t => (
                <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-slate-900">{t.name}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{t.email}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{t.phone ?? '-'}</td>
                  <td className="px-6 py-4 text-sm">
                    {t.specialization
                      ? <Badge color="amber">{t.specialization}</Badge>
                      : <span className="text-slate-400">-</span>}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    {t.classroom
                      ? <Badge color="indigo">{t.classroom.name}</Badge>
                      : <span className="text-slate-400">-</span>}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <RowActions
                      editHref={`/teachers/${t.id}/edit`}
                      deleteHref={`/teachers/${t.id}`}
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
