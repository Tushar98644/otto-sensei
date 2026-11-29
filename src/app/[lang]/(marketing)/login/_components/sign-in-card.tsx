import type { ReactNode } from "react";
import k from "@/components/site-v2/kit.module.css";
import { cn } from "@/lib/utils";

// The kit's bezel card around a sign-in form, on /login and on /account's sign-in.
export function SignInCard({ children }: { children: ReactNode }) {
  return (
    <div className={cn(k.card, "shadow-(--sh-2)")}>
      <div className={cn(k.cb, "p-5 sm:p-7")}>{children}</div>
    </div>
  );
}
