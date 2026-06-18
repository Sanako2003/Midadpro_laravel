import AppLayout from '@/Layouts/AppLayout';
import { Field, FormActions, FormCard, Input, PageHeader, Select } from '@/Components/UI';
import { useForm } from '@inertiajs/react';

interface Classroom {
  id: number;
  name: string;
}

interface Props {
  classrooms: Classroom[];
}

export default function TeachersCreate({ classrooms }: Props) {
  const { data, setData, post, errors } = useForm({
    name: '',
    email: '',
    phone: '',
    specialization: '',
    classroom_id: '',
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    post('/teachers');
  }

  return (
    <AppLayout title="إضافة معلم">
      <PageHeader title="إضافة معلم جديد" />

      <FormCard>
        <form onSubmit={submit}>
          <Field label="اسم المعلم" error={errors.name} required>
            <Input
              value={data.name}
              onChange={e => setData('name', e.target.value)}
              placeholder="الاسم الكامل"
              required
            />
          </Field>

          <Field label="البريد الإلكتروني" error={errors.email} required>
            <Input
              type="email"
              value={data.email}
              onChange={e => setData('email', e.target.value)}
              placeholder="example@school.com"
              required
            />
          </Field>

          <Field label="رقم الهاتف" error={errors.phone}>
            <Input
              value={data.phone}
              onChange={e => setData('phone', e.target.value)}
              placeholder="05XXXXXXXX"
            />
          </Field>

          <Field label="التخصص" error={errors.specialization}>
            <Input
              value={data.specialization}
              onChange={e => setData('specialization', e.target.value)}
              placeholder="رياضيات، علوم، عربي..."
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
