import React from "react";
import Navigation from "./nav";

export const Header = () => {
  return (
    <header>
      <img src="/logo.svg" alt="Logo" />
      <Navigation />
    </header>
  );
};

export default Header;
