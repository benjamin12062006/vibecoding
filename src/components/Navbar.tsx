import React from "react";
import { SignedIn, SignedOut, UserButton } from "@clerk/clerk-react";

const Navbar: React.FC<{ hideDonateButton?: boolean }> = ({ hideDonateButton = false }) => (
  <nav className="w-full bg-blue-800 py-4 px-6 flex items-center justify-between shadow-md">
    <div className="text-white font-bold text-xl tracking-wide">
      Albergue Solidario
    </div>
    <div className="flex items-center gap-6">
      {!hideDonateButton && <a href="/donante" className="text-white hover:underline font-medium">Donar</a>}
      <SignedOut>
        <a href="/admin/login" className="bg-white text-blue-800 font-bold py-2 px-4 rounded hover:bg-blue-100 transition">Admin</a>
      </SignedOut>
      <SignedIn>
        <UserButton />
      </SignedIn>
    </div>
  </nav>
);

export default Navbar;
