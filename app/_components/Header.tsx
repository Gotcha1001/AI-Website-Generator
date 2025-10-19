import { Button } from "@/components/ui/button";
import { SignInButton } from "@clerk/nextjs";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const MenuOptions = [
  {
    name: "Pricing",
    path: "/pricing",
  },
  {
    name: "Contact Us",
    path: "/contact-us",
  },
];

function Header() {
  return (
    <div className="flex items-center justify-between p-4">
      {/* Logo */}
      <div className="flex gap-2 items-center">
        <Image src={"/1.jpg"} alt="Image" height={200} width={200} />
      </div>

      {/* Menu options */}
      <div className="flex gap-3">
        {MenuOptions.map((menu, index) => (
          <Button variant={"work"} key={index}>
            {menu.name}
          </Button>
        ))}
      </div>
      {/* Get started button  */}
      <div>
        <SignInButton mode="modal" forceRedirectUrl={"/workspace"}>
          <Link href={"/workspace"}>
            <Button>
              Get Started <ArrowRight />
            </Button>
          </Link>
        </SignInButton>
      </div>
    </div>
  );
}

export default Header;
