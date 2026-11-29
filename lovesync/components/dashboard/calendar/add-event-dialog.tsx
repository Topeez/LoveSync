"use client";

import { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Plus } from "lucide-react";
import { createEvent } from "@/app/actions/events";
import ActionButton from "../../action-button";
import { toast } from "sonner";
import { EventForm } from "./event-form";

export interface AddEventDialogProps {
    coupleId: string;
    defaultDate?: Date;
    children?: React.ReactNode;
    onAddEvent?: (formData: FormData) => Promise<void>;
    isSubmitting?: boolean;
}

export function AddEventDialog({
    coupleId,
    defaultDate,
    children,
    onAddEvent,
    isSubmitting = false,
}: AddEventDialogProps) {
    const [isOpen, setIsOpen] = useState(false);

    const handleSubmit = async (formData: FormData) => {
        if (!formData.get("dateFrom")) {
            toast.error("Vyberte prosím datum.");
            return;
        }
        setIsOpen(false);

        if (onAddEvent) {
            // onAddEvent (z hooku) si řeší toast sám
            await onAddEvent(formData);
            return;
        }

        // Přímé volání createEvent bez hooku – zobrazíme toast růčně
        const promise = new Promise<void>((resolve, reject) => {
            createEvent(formData)
                .then((result) => {
                    if (result.success) {
                        resolve();
                    } else {
                        reject(
                            new Error(
                                result.error ??
                                    "Nepodařilo se vytvořit událost.",
                            ),
                        );
                    }
                })
                .catch(reject);
        });

        toast.promise(promise, {
            loading: "Ukládám událost…",
            success: "Událost vytvořena.",
            error: (err: Error) =>
                err.message ?? "Nepodařilo se vytvořit událost.",
        });
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                {children || (
                    <ActionButton>
                        <Plus className="size-4" />
                    </ActionButton>
                )}
            </DialogTrigger>
            <DialogContent
                className="flex flex-col sm:max-w-md max-h-[90dvh]"
                aria-describedby="event-form"
            >
                <DialogHeader>
                    <DialogTitle>Nová událost</DialogTitle>
                </DialogHeader>
                <div className="flex-1 pr-1 overflow-y-auto">
                    <EventForm
                        onSubmit={handleSubmit}
                        submitLabel="Přidat událost"
                        initialValues={{
                            coupleId,
                            dateRange: defaultDate
                                ? { from: defaultDate, to: undefined }
                                : undefined,
                        }}
                        isSubmitting={isSubmitting}
                    />
                </div>
            </DialogContent>
        </Dialog>
    );
}
