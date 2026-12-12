"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ComponentProps } from "react";

// Reserve one navigation per browser document. A different destination always wins.
let pending: { target: string; clear: () => void } | undefined;

export function CourseLink({ children, href, label, onNavigate, ...props }:
  Omit<ComponentProps<typeof Link>, "href"> & { href: string; label: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [status, setStatus] = useState("");
  const cancel = useRef<(() => void) | undefined>(undefined);

  useEffect(() => () => cancel.current?.(), [href]);
  return <Link {...props} href={href} ref={ref} aria-busy={status && status !== "Retry" ? true : undefined}
    onNavigate={event => {
      const target = ref.current?.href;
      if (!target || target === window.location.href) {
        onNavigate?.(event);
        return;
      }
      if (pending?.target === target) {
        event.preventDefault();
        return;
      }
      pending?.clear();
      const clear = () => {
        clearTimeout(slow);
        clearTimeout(retry);
        window.removeEventListener("pageshow", clear);
        window.removeEventListener("popstate", clear);
        window.removeEventListener("offline", failed);
        if (pending?.clear === clear) pending = undefined;
        cancel.current = undefined;
        setStatus("");
      };
      const failed = () => { clear(); setStatus("Retry"); };
      const slow = setTimeout(() => setStatus("Still opening…"), 2000);
      const retry = setTimeout(failed, 8000);
      cancel.current = clear;
      pending = { target, clear };
      window.addEventListener("pageshow", clear);
      window.addEventListener("popstate", clear);
      window.addEventListener("offline", failed);
      setStatus("Opening…");
      onNavigate?.(event);
    }}>
    {children}
    {status && <span role="status" aria-label={status + " " + label} className="course-opening">{status}</span>}
  </Link>;
}
