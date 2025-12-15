'use client';
import { Home, Grid3X3, User, Sparkles, Mail } from "lucide-react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { portfolio } from "@/data/portfolio";
import { Separator } from "../ui/separator";
import { ThemeSwitcher } from "../theme-switcher";

export default function DesktopNav() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  
  if (!isDesktop) {
    return null;
  }

  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-gray-900 text-white p-8">
      {/* Profile Section */}
      <div className="mb-16">
        <h1 className="text-xl font-bold text-white mb-1">{portfolio.fullname}</h1>
        <p className="text-gray-500 text-sm font-light">{portfolio.title}</p>
      </div>
      
      {/* Navigation */}
      <nav className="space-y-8">
        <NavItem icon={<Home size={18} />} active>
          Home
        </NavItem>
        <NavItem icon={<Grid3X3 size={18} />} badge="6" href="/works">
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

     <div className="mt-16">
       <Separator/>
      <ThemeSwitcher/>
     </div>
    </div>
  );
}

function NavItem({ children, icon, active = false, badge, href="#" }: { 
  children: React.ReactNode;
  icon: React.ReactNode;
  active?: boolean;
  badge?: string;
  href?: string;
}) {
  return (
    <a
      href={href}
      className={`flex items-center gap-3 text-sm transition-colors ${
        active
          ? "text-white"
          : "text-gray-500 hover:text-gray-300"
      }`}
    >
      {icon}
      <span className="flex items-center gap-2">
        {children}
        {badge && (
          <span className="text-white text-xs px-1.5 py-0.5 rounded-full min-w-[18px] h-[18px] flex items-center justify-center">
            {badge}
          </span>
        )}
      </span>
    </a>
  );
}