"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "./nav-items";

export function MobileNav({ orgName }: { orgName: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon" className="md:hidden" />
        }
      >
        <Menu size={20} />
      </SheetTrigger>
      <SheetContent side="left" className="w-72 p-0">
        <SheetHeader className="px-4 py-3 border-b">
          <SheetTitle className="text-left">{orgName}</SheetTitle>
        </SheetHeader>
        <nav className="p-3">
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = item.matches
                ? item.matches(pathname)
                : pathname === item.href;
              const showChildren = !!item.children && item.children.length > 0;
              const filled = active && !showChildren;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium",
                      filled
                        ? "bg-sky-600 text-white"
                        : active
                          ? "text-sky-700"
                          : "hover:bg-accent hover:text-accent-foreground",
                    )}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </Link>
                  {showChildren && active && (
                    <ul className="mt-1 space-y-1 border-l pl-3 ml-4">
                      {item.children!.map((child) => {
                        const childActive = child.matches
                          ? child.matches(pathname)
                          : pathname === child.href;
                        return (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={() => setOpen(false)}
                              className={cn(
                                "block rounded-md px-3 py-1.5 text-sm",
                                childActive
                                  ? "bg-sky-600 text-white font-medium"
                                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                              )}
                            >
                              {child.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
