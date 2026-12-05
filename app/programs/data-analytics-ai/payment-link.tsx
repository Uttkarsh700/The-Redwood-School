"use client";

import type { ReactNode } from "react";
import type { PaymentPreference } from "@/lib/data/admissions";
import s from "./program.module.css";

export function PaymentLink({ preference, children }: { preference: PaymentPreference; children: ReactNode }) {
  return <a href="#admissions" className={s.outline} onClick={() => {
    const select = document.getElementById("payment-preference");
    if (select instanceof HTMLSelectElement) select.value = preference;
  }}>{children} →</a>;
}
