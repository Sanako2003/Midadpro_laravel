import AppLayout from '@/Layouts/AppLayout';
import { ReactNode } from 'react';

export default function AuthenticatedLayout({
    header,
    children,
}: {
    header?: ReactNode;
    children: ReactNode;
}) {
    const title =
        typeof header === 'object' && header && 'props' in header
            ? String((header as { props?: { children?: ReactNode } }).props?.children ?? '')
            : undefined;

    return <AppLayout title={title}>{children}</AppLayout>;
}
