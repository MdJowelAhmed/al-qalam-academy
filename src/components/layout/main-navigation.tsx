"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import type { NavigationLink } from "@/types/content";

interface MainNavigationProps {
  items: NavigationLink[];
}

export function MainNavigation({ items }: MainNavigationProps) {
  const pathname = usePathname();

  return (
    <NavigationMenu className="hidden lg:flex">
      <NavigationMenuList>
        {items.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href ||
                (item.children?.some((child) => pathname === child.href) ?? false);

          if (item.children && item.children.length > 0) {
            return (
              <NavigationMenuItem key={item.id}>
                <NavigationMenuTrigger
                  className={cn(isActive && "bg-primary/10 text-primary")}
                >
                  {item.label}
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-96 gap-2 p-3">
                    {item.children.map((child) => {
                      const childActive = pathname === child.href;
                      return (
                        <li key={child.id}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={child.href}
                              className={cn(
                                "block select-none space-y-1 rounded-md p-3 transition-standard hover:bg-muted focus:bg-muted",
                                childActive && "bg-primary/10"
                              )}
                            >
                              <div className="typography-small font-semibold text-foreground">
                                {child.label}
                              </div>
                              {child.description && (
                                <p className="typography-caption text-muted-foreground leading-relaxed">
                                  {child.description}
                                </p>
                              )}
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      );
                    })}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            );
          }

          return (
            <NavigationMenuItem key={item.id}>
              <NavigationMenuLink asChild>
                <Link
                  href={item.href}
                  className={cn(
                    "inline-flex h-10 items-center justify-center rounded-md px-3.5 py-2 typography-small font-medium text-foreground transition-standard hover:bg-muted hover:text-primary",
                    isActive && "bg-primary/10 text-primary"
                  )}
                >
                  {item.label}
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
