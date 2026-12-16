'use client';

import { type ReactNode, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { type Cloud } from '@/lib/clouds/schemas';
import {
    sightingFormSchema,
    type SightingFormValues,
} from '@/lib/sightings/schemas';
import { createSighting } from '@/lib/sightings/actions';

type SightingFormProps = {
    clouds: Cloud[];
    onSuccess: () => void;
};

export function SightingForm({ clouds, onSuccess }: SightingFormProps) {
    const [isSubmitting, startTransition] = useTransition();
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<SightingFormValues>({
        resolver: zodResolver(sightingFormSchema),
        defaultValues: { cloudId: '', spottedOn: '', place: '', note: '' },
    });
    function onSubmit(values: SightingFormValues) {
        startTransition(async () => {
            const result = await createSighting(values);
            if (result.ok) {
                startTransition(() => onSuccess());
                return;
            }

            let focused = false;
            for (const field of sightingFormSchema.keyof().options) {
                const message = result.fieldErrors?.[field];
                if (message) {
                    setError(field, { message }, { shouldFocus: !focused });
                    focused = true;
                }
            }

            if (result.message) {
                setError('root', { message: result.message });
            }
        });
    }
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid gap-y-1">
                <FormField
                    id="sighting-cloud"
                    label="Chmurka"
                    error={errors.cloudId?.message}
                >
                    <Select
                        id="sighting-cloud"
                        aria-invalid={!!errors.cloudId}
                        aria-describedby={
                            errors.cloudId ? 'sighting-cloud-error' : undefined
                        }
                        {...register('cloudId')}
                    >
                        <option value="">Wybierz chmurkę</option>
                        {clouds.map((cloud) => (
                            <option key={cloud.id} value={cloud.id}>
                                {cloud.name}
                            </option>
                        ))}
                    </Select>
                </FormField>
                <FormField
                    id="sighting-date"
                    label="Data"
                    error={errors.spottedOn?.message}
                >
                    <Input
                        id="sighting-date"
                        type="date"
                        aria-invalid={!!errors.spottedOn}
                        aria-describedby={
                            errors.spottedOn ? 'sighting-date-error' : undefined
                        }
                        {...register('spottedOn')}
                    />
                </FormField>
                <FormField
                    id="sighting-place"
                    label="Miejsce"
                    error={errors.place?.message}
                >
                    <Input
                        id="sighting-place"
                        type="text"
                        aria-invalid={!!errors.place}
                        aria-describedby={
                            errors.place ? 'sighting-place-error' : undefined
                        }
                        {...register('place')}
                    />
                </FormField>
                <FormField
                    id="sighting-note"
                    label="Notatka (opcjonalnie)"
                    error={errors.note?.message}
                >
                    <Textarea
                        id="sighting-note"
                        aria-invalid={!!errors.note}
                        aria-describedby={
                            errors.note ? 'sighting-note-error' : undefined
                        }
                        {...register('note')}
                    />
                </FormField>
                {errors.root && (
                    <p role="alert" className="text-sm text-error">
                        {errors.root.message}
                    </p>
                )}
                <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Zapisywanie…' : 'Zapisz'}
                </Button>
            </div>
        </form>
    );
}

function FormField({
    id,
    label,
    error,
    children,
}: {
    id: string;
    label: string;
    error?: string;
    children: ReactNode;
}) {
    return (
        <div className="flex flex-col gap-1">
            <Label htmlFor={id}>{label}</Label>
            {children}
            <p id={`${id}-error`} className="min-h-6 text-sm text-error">
                {error}
            </p>
        </div>
    );
}
