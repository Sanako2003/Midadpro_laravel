import { ReactNode } from 'react';

export default function Modal({
    show = false,
    maxWidth = '2xl',
    closeable = true,
    onClose = () => {},
    children,
}: {
    show: boolean;
    maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    closeable?: boolean;
    onClose?: () => void;
    children: ReactNode;
}) {
    const maxWidthClass = {
        sm: 'sm:max-w-sm',
        md: 'sm:max-w-md',
        lg: 'sm:max-w-lg',
        xl: 'sm:max-w-xl',
        '2xl': 'sm:max-w-2xl',
    }[maxWidth];

    if (!show) {
        return null;
    }

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto px-4 py-6 sm:px-0">
            <div
                className="fixed inset-0 bg-gray-500/75"
                onClick={() => closeable && onClose()}
            />
            <div
                className={`mb-6 transform overflow-hidden rounded-lg bg-white shadow-xl transition-all sm:mx-auto sm:w-full ${maxWidthClass}`}
            >
                {children}
            </div>
        </div>
    );
}
