"use client";

import { LayoutDashboard, Briefcase, User, Sparkles, Mail } from "lucide-react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { portfolio } from "@/data/portfolio";

export function TabletNav() {
  const isTablet = useMediaQuery("(min-width: 768px) and (max-width: 1024px)");
  
  if (!isTablet) return null;

  return (
    <div className="fixed left-1/2 top-4 z-40 w-[95%] -translate-x-1/2 rounded-lg border bg-background/90 p-2 shadow-lg backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <nav className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <h1 className="ml-2 text-lg font-semibold">{portfolio.fullname}</h1>
          <span className="text-sm text-muted-foreground">• {portfolio.title}</span>
        </div>
        
        <div className="flex items-center gap-1">
          <TabletNavItem icon={<LayoutDashboard size={18} />} />
          <TabletNavItem icon={<Briefcase size={18} />} />
          <TabletNavItem icon={<User size={18} />} />
          <TabletNavItem icon={<Sparkles size={18} />} />
          <TabletNavItem icon={<Mail size={18} />} />
        </div>
      </nav>
    </div>
  );
}

function TabletNavItem({ icon }: { icon: React.ReactNode }) {
  return (
    <a
      href="#"
      className="flex size-10 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
    >
      {icon}
    </a>
  );
}