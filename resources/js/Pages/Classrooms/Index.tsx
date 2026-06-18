import AppLayout from '@/Layouts/AppLayout';
import { PageHeader, TableCard, EmptyState, RowActions, Badge } from '@/Components/UI';

interface Classroom {
  id: number;
  name: string;
  description: string | null;
  capacity: number;
  teachers_count: number;
  students_count: number;
}

interface Props {
  classrooms: Classroom[];
}

export default function ClassroomsIndex({ classrooms }: Props) {
  return (
    <AppLayout title="الصفوف الدراسية">
      <PageHeader
        title="الصفوف الدراسية"
        subtitle="إدارة جميع الصفوف والشعب الدراسية"
        action={{ label: 'صف جديد', href: '/classrooms/create' }}
      />

      {classrooms.length === 0 ? (
        <EmptyState label="صف جديد" href="/classrooms/create" />
      ) : (
        <TableCard>
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600">الاسم</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600">الوصف</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600">السعة</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600">الطلاب</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600">المعلمون</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {classrooms.map(classroom => (
                <tr key={classroom.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-semibold text-slate-900">{classroom.name}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{classroom.description || '-'}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    <Badge color="indigo">{classroom.capacity}</Badge>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    <Badge color="blue">{classroom.students_count || 0}</Badge>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    <Badge color="green">{classroom.teachers_count || 0}</Badge>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <RowActions
                      showHref={`/classrooms/${classroom.id}`}
                      editHref={`/classrooms/${classroom.id}/edit`}
                      deleteHref={`/classrooms/${classroom.id}`}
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
