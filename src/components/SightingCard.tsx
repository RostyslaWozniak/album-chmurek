import Image from 'next/image';
import { RarityBadge, rarityCardClassNames } from '@/components/RarityBadge';
import { type Sighting } from '@/lib/sightings/schemas';
import { cn, formatDate } from '@/lib/utils';

export function SightingCard({
    sighting,
    eager = false,
}: {
    sighting: Sighting;
    eager?: boolean;
}) {
    const { cloud } = sighting;
    return (
        <article
            className={cn(
                'flex flex-col h-full gap-4 rounded-3xl border-2 p-4',
                rarityCardClassNames[cloud.rarity],
            )}
        >
            <Image
                src={cloud.imageUrl}
                alt=""
                loading={eager ? 'eager' : 'lazy'}
                width={220}
                height={235}
                className="h-auto w-28 md:w-32"
            />

            <div className="flex flex-col gap-2">
                <div className="flex flex-col items-start gap-1">
                    <h2 className="text-lg font-bold">{cloud.name}</h2>
                    <RarityBadge rarity={cloud.rarity} />
                </div>

                <dl className="grid sm:grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                    <dt className="font-bold">Data</dt>
                    <dd>
                        <time dateTime={sighting.spottedOn}>
                            {formatDate(sighting.spottedOn)}
                        </time>
                    </dd>
                    <dt className="font-bold">Miejsce</dt>
                    <dd>{sighting.place}</dd>
                </dl>

                {sighting.note && (
                    <p className="text-on-surface-variant">{sighting.note}</p>
                )}
            </div>
        </article>
    );
}
