'use client';

import { useQueryStates } from 'nuqs';
import { Button } from '@/components/ui/button';
import { weatherLabels, WEATHERS } from '@/lib/clouds/schemas';
import { sightingsSearchParams } from './search-params';

export function WeatherFilter() {
    const [{ pogoda }, setSearchParams] = useQueryStates(
        sightingsSearchParams,
        { shallow: false },
    );

    return (
        <fieldset className="flex flex-wrap gap-2">
            <legend className="sr-only">Pogoda</legend>
            <Button
                size="sm"
                variant={pogoda.length === 0 ? 'primary' : 'outline'}
                aria-pressed={pogoda.length === 0}
                onClick={() =>
                    setSearchParams({
                        pogoda: [],
                    })
                }
            >
                Wszystkie
            </Button>
            {WEATHERS.map((weather) => {
                const isIn = pogoda.includes(weather);
                return (
                    <Button
                        key={weather}
                        size="sm"
                        variant={isIn ? 'primary' : 'outline'}
                        aria-pressed={isIn}
                        onClick={() =>
                            setSearchParams({
                                pogoda: isIn
                                    ? pogoda.filter((p) => weather !== p)
                                    : [...pogoda, weather],
                            })
                        }
                    >
                        {weatherLabels[weather]}
                    </Button>
                );
            })}
        </fieldset>
    );
}
