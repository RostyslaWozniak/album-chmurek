import { WEATHERS } from '@/lib/clouds/schemas';
import {
    createLoader,
    parseAsStringLiteral,
    parseAsArrayOf,
} from 'nuqs/server';

export const sightingsSearchParams = {
    pogoda: parseAsArrayOf(parseAsStringLiteral(WEATHERS)).withDefault([]),
};

export const loadSightingsSearchParams = createLoader(sightingsSearchParams);
