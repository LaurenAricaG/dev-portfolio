"use client";

import MenuLinks from "./MenuLinks";

const Navbar = () => {
  return (
    <nav
      aria-label="Navegación principal"
      className="capsula-nav-flotante hidden md:flex items-center p-1.5 rounded-full"
    >
      <MenuLinks className="flex items-center gap-1" />
    </nav>
  );
};

export default Navbar;
