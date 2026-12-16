'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { type Cloud } from '@/lib/clouds/schemas';
import { SightingForm } from './SightingForm';

export function AddSightingDialog({ clouds }: { clouds: Cloud[] }) {
    const [open, setOpen] = useState(false);
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline">Dodaj obserwację</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogTitle>Dodaj obserwację</DialogTitle>
                <DialogDescription>
                    Tu możesz dodać nową obserwację.
                </DialogDescription>
                <SightingForm
                    clouds={clouds}
                    onSuccess={() => setOpen(false)}
                />
            </DialogContent>
        </Dialog>
    );
}
