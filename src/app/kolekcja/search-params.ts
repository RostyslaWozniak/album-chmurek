import { RARITIES } from '@/lib/clouds/schemas';
import { createLoader, parseAsStringLiteral } from 'nuqs/server';

export const collectionSearchParams = {
    rzadkosc: parseAsStringLiteral(RARITIES),
};

export const loadCollectionSearchParams = createLoader(collectionSearchParams);
