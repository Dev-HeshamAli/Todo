"use client";

import { SignedIn, SignedOut, UserButton, SignInButton } from "@clerk/nextjs";
import { ModeToggle } from "./ModeToggle";
const Nav = () => {
  return (
    <nav className="container flex items-center justify-between mx-auto p-4">
      <ModeToggle />
      <>
        <SignedIn>
          <UserButton />
        </SignedIn>
        <SignedOut>
          <SignInButton />
        </SignedOut>
      </>
    </nav>
  );
};

export default Nav;
