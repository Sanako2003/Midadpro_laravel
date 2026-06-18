export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at?: string;
}

export interface Classroom {
    id: number;
    name: string;
    description: string | null;
    capacity: number;
    teachers_count?: number;
    students_count?: number;
    teachers?: Teacher[];
    students?: Student[];
}

export interface Teacher {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    specialization: string | null;
    classroom_id: number | null;
    classroom?: Classroom;
}

export interface Student {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    birth_date: string | null;
    classroom_id: number | null;
    classroom?: Classroom;
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
    };
};
