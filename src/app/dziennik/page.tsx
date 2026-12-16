import { type Metadata } from 'next';
import { getSightings } from '@/lib/sightings/queries';
import { SightingCard } from '@/components/SightingCard';
import { weatherLabels } from '@/lib/clouds/schemas';
import { WeatherFilter } from './WeatherFilter';
import { loadSightingsSearchParams } from './search-params';
import { AddSightingDialog } from './AddSightingDialog';
import { getRole } from '@/lib/session/role';
import { getClouds } from '@/lib/clouds/queries';

export const metadata: Metadata = { title: 'Dziennik obserwacji' };

const EAGER_IMAGES_COUNT = 4;

export default async function PageSightings({
    searchParams,
}: PageProps<'/dziennik'>) {
    const { pogoda } = await loadSightingsSearchParams(searchParams);

    const role = await getRole();
    const isObserver = role === 'observer';

    const [sightings, clouds] = await Promise.all([
        getSightings({ weather: pogoda }),
        isObserver ? getClouds({ rarity: null }) : Promise.resolve([]),
    ]);

    const emptyMessage =
        pogoda.length > 0
            ? `Brak obserwacji z pogodą ${pogoda.map((p) => weatherLabels[p]).join(', ')}`
            : 'Nie ma jeszcze żadnych obserwacji.';
    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-between flex-wrap items-start gap-4">
                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl font-bold">Dziennik obserwacji</h1>
                    <p className="text-on-surface-variant">
                        Wszystkie obserwacje.
                    </p>
                </div>
                {isObserver && <AddSightingDialog clouds={clouds} />}
            </div>

            <WeatherFilter />

            {sightings.length > 0 ? (
                <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                    {sightings.map((sighting, index) => (
                        <li key={sighting.id}>
                            <SightingCard
                                sighting={sighting}
                                eager={index < EAGER_IMAGES_COUNT}
                            />
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-center">{emptyMessage}</p>
            )}
        </div>
    );
}
