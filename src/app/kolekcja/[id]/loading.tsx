export default function CloudLoading() {
    return (
        <div className="flex flex-col gap-6">
            <output className="sr-only">Ładowanie chmurki</output>

            <div aria-hidden className="flex flex-col gap-6">
                <div className="h-5 w-36 animate-pulse rounded-full bg-surface-container-variant motion-reduce:animate-none" />

                <div className="grid gap-6 rounded-3xl border-2 border-outline-variant p-6 md:grid-cols-[auto_1fr] md:gap-10 md:p-10">
                    <div className="mx-auto h-52 w-48 animate-pulse rounded-3xl bg-surface-container-variant motion-reduce:animate-none md:h-68 md:w-64" />

                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col items-start gap-2">
                            <div className="h-6 w-24 animate-pulse rounded-full bg-surface-container-variant motion-reduce:animate-none" />
                            <div className="h-10 w-56 max-w-full animate-pulse rounded-full bg-surface-container-variant motion-reduce:animate-none" />
                        </div>
                        <div className="h-16 w-full animate-pulse rounded-2xl bg-surface-container-variant motion-reduce:animate-none" />
                        <div className="flex flex-col gap-2">
                            {Array.from({ length: 5 }, (_, index) => (
                                <div
                                    key={index}
                                    className="h-6 w-64 max-w-full animate-pulse rounded-full bg-surface-container-variant motion-reduce:animate-none"
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
