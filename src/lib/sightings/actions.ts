'use server';

import { getRole } from '@/lib/session/role';
import { api, ApiError } from '@/lib/api';
import {
    validationErrorSchema,
    sightingFormSchema,
    type SightingFormValues,
} from './schemas';
import { type ActionResult } from '@/lib/action-result';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';

type FieldName = keyof SightingFormValues;

const formFields: Record<string, FieldName> = {
    cloud_id: 'cloudId',
    spotted_on: 'spottedOn',
    place: 'place',
    note: 'note',
};

const apiErrorMessages: Record<string, string> = {
    'cloud_id:missing': 'Wybierz chmurkę.',
    'cloud_id:unknown_cloud': 'Nie ma takiej chmurki. Wybierz chmurkę z listy.',
    'cloud_id:already_spotted': 'Ta chmurka ma już obserwację z tego dnia.',
    'spotted_on:missing': 'Podaj datę obserwacji.',
    'spotted_on:date_parsing': 'Podaj poprawną datę.',
    'spotted_on:date_in_future': 'Data nie może być z przyszłości.',
    'place:missing': 'Wpisz miejsce obserwacji.',
    'place:string_too_long': 'Maksymalnie 80 znaków.',
    'note:string_too_long': 'Maksymalnie 500 znaków.',
};

export async function createSighting(
    input: SightingFormValues,
): Promise<ActionResult<FieldName>> {
    const role = await getRole();
    if (role !== 'observer') {
        return {
            ok: false,
            message: 'Tylko Obserwator może dodawać obserwacje.',
        };
    }

    const { data, success, error } = sightingFormSchema.safeParse(input);

    if (!success) {
        const { fieldErrors } = z.flattenError(error);
        return {
            ok: false,
            fieldErrors: {
                cloudId: fieldErrors.cloudId?.[0],
                spottedOn: fieldErrors.spottedOn?.[0],
                place: fieldErrors.place?.[0],
                note: fieldErrors.note?.[0],
            },
        };
    }

    try {
        await api.post('/sightings', {
            cloud_id: data.cloudId,
            spotted_on: data.spottedOn,
            place: data.place,
            note: data.note,
        });
    } catch (error) {
        if (error instanceof ApiError && error.status === 422) {
            const parsed = validationErrorSchema.safeParse(error.body);
            if (parsed.success) {
                const fieldErrors: Partial<Record<FieldName, string>> = {};
                for (const { type, loc } of parsed.data.detail) {
                    const apiField = loc[1];
                    const field = apiField ? formFields[apiField] : undefined;
                    if (!field || fieldErrors[field]) continue;
                    fieldErrors[field] =
                        apiErrorMessages[`${apiField}:${type}`] ??
                        'Sprawdź to pole.';
                }
                if (Object.keys(fieldErrors).length > 0) {
                    return { ok: false, fieldErrors };
                }
            }
        }
        return {
            ok: false,
            message: 'Nie udało się zapisać obserwacji. Spróbuj ponownie.',
        };
    }

    revalidatePath('/dziennik');
    revalidatePath(`/kolekcja/${data.cloudId}`);
    return { ok: true };
}
