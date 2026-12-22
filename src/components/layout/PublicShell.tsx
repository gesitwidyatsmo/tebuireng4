"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

interface PublicShellProps {
  navbar: ReactNode;
  footer: ReactNode;
  mobileBar: ReactNode;
  children: ReactNode;
}

export function PublicShell({
  navbar,
  footer,
  mobileBar,
  children,
}: PublicShellProps) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  if (isAdminRoute) {
    return <>{children}</>;
  }

  return (
    <>
      {navbar}
      <div
        id="main-content"
        tabIndex={-1}
        className="flex flex-1 flex-col outline-none"
      >
        {children}
      </div>
      {footer}
      {mobileBar}
    </>
  );
}
