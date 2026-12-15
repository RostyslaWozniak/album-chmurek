'use server';

import { cookies } from 'next/headers';
import { ROLE_COOKIE, roleSchema } from './role';

export async function setRole(formData: FormData) {
    const cookieStore = await cookies();
    const result = roleSchema.safeParse(formData.get('role'));
    if (!result.success) return;

    cookieStore.set(ROLE_COOKIE, result.data, {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 365,
    });
}
