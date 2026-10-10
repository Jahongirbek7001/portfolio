"use client";

import type { ReactNode } from "react";
import { toast } from "sonner";

interface CopyMessages {
  copied: string;
  failed: string;
}

export function useCopyEmail(email: string, messages: CopyMessages) {
  return async () => {
    try {
      await navigator.clipboard.writeText(email);
      toast.success(messages.copied);
    } catch {
      toast.error(messages.failed);
    }
  };
}

interface CopyEmailButtonProps extends CopyMessages {
  email: string;
  className?: string;
  children: ReactNode;
}

export function CopyEmailButton({ email, copied, failed, className, children }: CopyEmailButtonProps) {
  const copy = useCopyEmail(email, { copied, failed });
  return (
    <button type="button" onClick={copy} className={className}>
      {children}
    </button>
  );
}
