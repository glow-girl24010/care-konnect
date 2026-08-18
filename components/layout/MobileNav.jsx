import React from "react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { navlinks, authLinks } from "./navlist";
import { NavLink } from "react-router-dom";


export default function MobileNav() {
  return (
    <div  >
      <header >
        <Sheet>
          <SheetTrigger>
            <Menu  />
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
                <VisuallyHidden>
              <SheetTitle>Are you absolutely sure?</SheetTitle>
              <SheetDescription>This action cannot be undone.</SheetDescription>
              </VisuallyHidden>
            </SheetHeader>
            <header>
              <nav className="flex flex-col gap-10 text-lg  text-gray-500 font-bold ">
                {navlinks.map((n) => (
                  <NavLink
                    key={n.title}
                    to={n.path}
                    className={({ isActive }) =>
                      `${isActive ? "text-green-700 font-extrabold transition-all duration-300 hover:transform hover:scale-x-120" : "text-gray-500 font-bold "}`
                    }
                  >
                    {n.title}
                  </NavLink>
                ))}
              </nav>
              <nav className="flex flex-col w-20 mt-3 gap-5">
                {authLinks.map((n) => (
                  <NavLink
                    key={n.title}
                    to={n.path}
                    className={`border px-3 border-green-500 py-1 rounded-2xl  ${n.path === "/signup" ? `text-white bg-green-600` : `bg-white text-green-700 `} `}
                  >
                    {n.title}
                  </NavLink>
                ))}
              </nav>
            </header>
          </SheetContent>
        </Sheet>
      </header>
    </div>
  );
}
