import AppLayout from '@/Layouts/AppLayout';
import { Field, FormActions, FormCard, Input, PageHeader, Select } from '@/Components/UI';
import { useForm } from '@inertiajs/react';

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
  classroom_id: number | null;
}

interface Props {
  teacher: Teacher;
  classrooms: Classroom[];
}

export default function TeachersEdit({ teacher, classrooms }: Props) {
  const { data, setData, put, errors } = useForm({
    name: teacher.name,
    email: teacher.email,
    phone: teacher.phone ?? '',
    specialization: teacher.specialization ?? '',
    classroom_id: teacher.classroom_id?.toString() ?? '',
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    put(`/teachers/${teacher.id}`);
  }

  return (
    <AppLayout title="تعديل معلم">
      <PageHeader title={`تعديل: ${teacher.name}`} />

      <FormCard>
        <form onSubmit={submit}>
          <Field label="اسم المعلم" error={errors.name} required>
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

          <Field label="التخصص" error={errors.specialization}>
            <Input
              value={data.specialization}
              onChange={e => setData('specialization', e.target.value)}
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

          <FormActions cancelHref="/teachers" />
        </form>
      </FormCard>
    </AppLayout>
  );
}
