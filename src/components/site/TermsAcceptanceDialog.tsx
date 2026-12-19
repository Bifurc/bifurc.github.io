"use client";

import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type TermsAcceptanceDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAccept: () => void;
  targetLabel: string;
};

export function TermsAcceptanceDialog({
  open,
  onOpenChange,
  onAccept,
  targetLabel,
}: TermsAcceptanceDialogProps) {
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    if (!open) {
      setAccepted(false);
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Accept terms before download</DialogTitle>
          <DialogDescription>
            To continue with <span className="font-medium text-foreground">{targetLabel}</span>,
            please review and accept the legal terms below.
          </DialogDescription>
        </DialogHeader>

        <label className="flex items-start gap-3 rounded-lg border border-border bg-surface p-4 text-sm text-muted-foreground">
          <input
            type="checkbox"
            className="mt-1 size-4 rounded border border-border bg-background"
            checked={accepted}
            onChange={(event) => setAccepted(event.target.checked)}
          />
          <span>
            I accept the{" "}
            <Link to="/tos" className="text-primary underline-offset-4 hover:underline">
              Terms of Use
            </Link>{" "}
            and acknowledge the{" "}
            <Link to="/privacy" className="text-primary underline-offset-4 hover:underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>

        <DialogFooter>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="inline-flex items-center justify-center rounded-md border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!accepted}
            onClick={() => {
              onAccept();
              onOpenChange(false);
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Accept and continue
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
