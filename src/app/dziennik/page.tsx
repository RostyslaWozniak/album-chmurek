import { type Metadata } from 'next';
import { getSightings } from '@/lib/sightings/queries';
import { loadSightingsSearchParams } from './search-params';
import { SightingCard } from '@/components/SightingCard';

export const metadata: Metadata = { title: 'Dziennik obserwacji' };

export default async function PageSightings({
    searchParams,
}: PageProps<'/dziennik'>) {
    const { pogoda } = await loadSightingsSearchParams(searchParams);

    const sightings = await getSightings({ weather: pogoda });
    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold">Dziennik obserwacji</h1>
                <p className="text-on-surface-variant">Wszystkie obserwacje.</p>
            </div>

            {sightings.length > 0 ? (
                <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                    {sightings.map((sighting) => (
                        <li key={sighting.id}>
                            <SightingCard sighting={sighting} />
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-center">
                    Nie ma jeszcze żadnych obserwacji.
                </p>
            )}
        </div>
    );
}
