"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { recordPage } from "./page-views";

export function SiteAnalytics() {
  const pathname = usePathname();
  useEffect(() => recordPage(pathname), [pathname]);
  return null;
}
