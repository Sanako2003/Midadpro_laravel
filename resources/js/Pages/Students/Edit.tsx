import AppLayout from '@/Layouts/AppLayout';
import { Field, FormActions, FormCard, Input, PageHeader, Select } from '@/Components/UI';
import { useForm } from '@inertiajs/react';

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
  classroom_id: number | null;
}

interface Props {
  student: Student;
  classrooms: Classroom[];
}

export default function StudentsEdit({ student, classrooms }: Props) {
  const { data, setData, put, errors } = useForm({
    name: student.name,
    email: student.email,
    phone: student.phone ?? '',
    birth_date: student.birth_date ?? '',
    classroom_id: student.classroom_id?.toString() ?? '',
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    put(`/students/${student.id}`);
  }

  return (
    <AppLayout title="تعديل طالب">
      <PageHeader title={`تعديل: ${student.name}`} />

      <FormCard>
        <form onSubmit={submit}>
          <Field label="اسم الطالب" error={errors.name} required>
            <Input
              value={data.name}
              onChange={e => setData('name', e.target.value)}
              required
            />
          </Field>

          <Field label="البريد الإلكتروني" error={errors.email} required>
            <Input
              type="email"
              value={data.email}
              onChange={e => setData('email', e.target.value)}
              required
            />
          </Field>

          <Field label="رقم الهاتف" error={errors.phone}>
            <Input
              value={data.phone}
              onChange={e => setData('phone', e.target.value)}
            />
          </Field>

          <Field label="تاريخ الميلاد" error={errors.birth_date}>
            <Input
              type="date"
              value={data.birth_date}
              onChange={e => setData('birth_date', e.target.value)}
            />
          </Field>

          <Field label="الصف الدراسي" error={errors.classroom_id} required>
            <Select
              value={data.classroom_id}
              onChange={e => setData('classroom_id', e.target.value)}
              required
            >
              <option value="">— اختر صفاً —</option>
              {classrooms.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </Select>
          </Field>

          <FormActions cancelHref="/students" />
        </form>
      </FormCard>
    </AppLayout>
  );
}
