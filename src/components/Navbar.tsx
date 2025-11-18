"use client";
import { useAuth } from "@/stores/auth";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { useSession, signOut } from "next-auth/react";

const Navbar = () => {
  const session = useSession();

  return (
    <div className="container mx-auto flex items-center justify-evenly p-4">
      <Link href="/">
        <Image src="/logo.png" alt="logo" width={80} height={200} />
      </Link>
      <div className="hidden md:flex gap-4">
      <Link href="/about-us" className="text-xl">
        About Us
      </Link>
      <Link href="/product" className="text-xl">
        Product
      </Link>
      <Link href="/teams" className="text-xl">
        Teams
      </Link>
      <Link href="/blog" className="text-xl">
        Blog
      </Link>
      <Link href="/write" className="text-xl">
        Create Blog
      </Link>
      </div>

      {session.status === "unauthenticated" ? (
        <Link href="/login">
          <Button>Sign In</Button>
        </Link>
      ) : (
        <Button variant="destructive" onClick={() => signOut()}>
          Sign Out
        </Button>
      )}
    </div>
  );
};

export default Navbar;
