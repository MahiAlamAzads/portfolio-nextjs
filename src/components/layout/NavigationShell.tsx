"use client";

import React, { useState } from "react";
import { Header } from "./Header";
import { SearchModal } from "./SearchModal";
import { SidebarOffcanvas } from "./SidebarOffcanvas";
import { MobileNavOffcanvas } from "./MobileNavOffcanvas";

export function NavigationShell() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <>
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
      <SidebarOffcanvas
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <MobileNavOffcanvas
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      />
      <Header
        onOpenSearch={() => setSearchOpen(true)}
        onOpenSidebar={() => setSidebarOpen(true)}
        onOpenMobileNav={() => setMobileNavOpen(true)}
      />
    </>
  );
}
