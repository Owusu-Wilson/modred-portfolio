"use client"; // Required for interactivity

import { LayoutDashboard, Briefcase, User, Sparkles, Mail } from "lucide-react";
import { useMediaQuery } from "@/hooks/use-media-query";

export function MobileNav() {
  const isMobile = useMediaQuery("(max-width: 768px)");

  if (!isMobile) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:hidden">
      <nav className="flex items-center justify-around">
        <MobileNavItem icon={<LayoutDashboard size={20} />}>
          Home
        </MobileNavItem>
        <MobileNavItem icon={<Briefcase size={20} />}>
          Works
        </MobileNavItem>
        <MobileNavItem icon={<User size={20} />}>
          About
        </MobileNavItem>
        <MobileNavItem icon={<Sparkles size={20} />}>
          Explore
        </MobileNavItem>
        <MobileNavItem icon={<Mail size={20} />}>
          Contact
        </MobileNavItem>
      </nav>
    </div>
  );
}

function MobileNavItem({ children, icon }: { 
  children: React.ReactNode;
  icon: React.ReactNode;
}) {
  return (
    <a
      href="#"
      className="flex flex-col items-center gap-1 p-3 text-xs text-muted-foreground transition-colors hover:text-foreground"
    >
      {icon}
      <span>{children}</span>
    </a>
  );
}