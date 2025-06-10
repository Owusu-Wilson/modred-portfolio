'use client';

import { ThemeSwitcher } from "@/components/theme-switcher";
import { LayoutDashboard, Briefcase, User, Sparkles, Mail } from "lucide-react";
import { useMediaQuery } from "@/hooks/use-media-query";

export default function DesktopNav() {
  const isDesktop = useMediaQuery("(min-width: 1024px)"); // lg breakpoint
  
  // Don't render on mobile/tablet
  if (!isDesktop) {
    return null;
  }

  return (
    <div className="fixed left-0 top-0 h-screen w-64 border-r bg-background p-6">
      {/* Profile Section */}
      <div className="mb-10">
        <h1 className="text-2xl font-bold">Owusu Wilson</h1>
        <p className="text-muted-foreground">Frontend Developer</p>
      </div>
      
      {/* Navigation */}
      <nav className="space-y-1">
        <NavItem icon={<LayoutDashboard size={18} />} active>
          Home
        </NavItem>
        <NavItem icon={<Briefcase size={18} />}>
          Works
        </NavItem>
        <NavItem icon={<User size={18} />}>
          About me
        </NavItem>
        <NavItem icon={<Sparkles size={18} />}>
          Explorations
        </NavItem>
        <NavItem icon={<Mail size={18} />}>
          Contact me
        </NavItem>
      </nav>
      
      {/* Divider */}
      <div className="my-6 border-t" />
      
      {/* Recent Projects */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-muted-foreground">Recent</h3>
        <ProjectItem title="Modred" description="Saas website" />
        <ProjectItem title="Modred" description="Saas website" />
        <ProjectItem title="Jorgemund" />
        <ThemeSwitcher/>
      </div>
    </div>
  );
}

function NavItem({ children, icon, active = false }: { 
  children: React.ReactNode;
  icon: React.ReactNode;
  active?: boolean;
}) {
  return (
    <a
      href="#"
      className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
        active
          ? "bg-accent text-accent-foreground"
          : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
      }`}
    >
      {icon}
      {children}
    </a>
  );
}

function ProjectItem({ title, description }: { 
  title: string;
  description?: string;
}) {
  return (
    <div className="group cursor-pointer rounded-md p-3 transition-colors hover:bg-accent">
      <p className="font-medium">{title}</p>
      {description && (
        <p className="text-sm text-muted-foreground">{description}</p>
      )}
    </div>
  );
}