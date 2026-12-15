export default function SightingsLoading() {
    return (
        <div className="flex flex-col gap-6">
            <output className="sr-only">Ładowanie dziennika obserwacji</output>

            <div aria-hidden className="flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                    <div className="h-10 w-64 max-w-full animate-pulse rounded-full bg-surface-container-variant motion-reduce:animate-none" />
                    <div className="h-6 w-48 max-w-full animate-pulse rounded-full bg-surface-container-variant motion-reduce:animate-none" />
                </div>

                <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap gap-2">
                        {Array.from({ length: 7 }, (_, index) => (
                            <div
                                key={index}
                                className="h-8 w-24 animate-pulse rounded-full bg-surface-container-variant motion-reduce:animate-none"
                            />
                        ))}
                    </div>
                    <div className="h-5" />
                </div>

                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                    {Array.from({ length: 8 }, (_, index) => (
                        <div
                            key={index}
                            className="h-72 animate-pulse rounded-3xl bg-surface-container-variant motion-reduce:animate-none"
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
