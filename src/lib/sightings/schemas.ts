import { z } from 'zod';
import { rawCloudSchema } from '@/lib/clouds/schemas';

export const rawSightingSchema = z.object({
    id: z.int(),
    cloud: rawCloudSchema.pick({
        id: true,
        name: true,
        rarity: true,
        weather: true,
        image_url: true,
    }),
    spotted_on: z.iso.date(),
    place: z.string(),
    note: z.string().nullable(),
    created_at: z.iso.datetime(),
});

export const sightingSchema = rawSightingSchema.transform(
    ({
        spotted_on,
        cloud: { image_url, ...cloud },
        created_at,
        ...sighting
    }) => ({
        ...sighting,
        spottedOn: spotted_on,
        cloud: { imageUrl: image_url, ...cloud },
        createdAt: created_at,
    }),
);
export type Sighting = z.infer<typeof sightingSchema>;

export const sightingFormSchema = z.object({
    cloudId: z.string().min(1, 'Wybierz chmurkę.'),
    spottedOn: z.iso.date('Podaj datę obserwacji.'),
    place: z
        .string()
        .trim()
        .min(1, 'Wpisz miejsce obserwacji.')
        .max(80, 'Maksymalnie 80 znaków.'),
    note: z.string().trim().max(500, 'Maksymalnie 500 znaków.'),
});

export type SightingFormValues = z.infer<typeof sightingFormSchema>;

const validationIssueSchema = z.object({
    type: z.string(),
    loc: z.array(z.string()),
    msg: z.string(),
});
export const validationErrorSchema = z.object({
    detail: z.array(validationIssueSchema),
});
