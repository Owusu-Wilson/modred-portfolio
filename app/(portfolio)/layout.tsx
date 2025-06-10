import { MobileNav } from '@/components/navigation/mobile-navbar';
import DesktopNav from '@/components/navigation/desktop-sidebar';
import { TabletNav } from '@/components/navigation/tablet-navbar';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      {/* Desktop Sidebar (≥1024px) - Fixed left, full height, 256px width */}
      <DesktopNav />
      
      {/* Tablet Navigation (768px-1024px) - Fixed top, floating */}
      <TabletNav />
      
      {/* Mobile Navigation (≤768px) - Fixed bottom */}
      <MobileNav />
      
      {/* Main Content Area with responsive spacing */}
      <main className="
        min-h-screen
        lg:ml-64
        md:pt-20 lg:pt-0
        pb-20 md:pb-4 lg:pb-0
      ">
        <div className="w-full h-full p-4 md:p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}