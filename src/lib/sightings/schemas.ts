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
