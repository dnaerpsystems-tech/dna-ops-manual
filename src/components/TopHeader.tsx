import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Bell, ChevronDown } from 'lucide-react';

const routeNames: Record<string, string> = {
  '/': 'Dashboard',
  '/clients': 'Clients',
  '/manual-builder': 'Manual Builder',
  '/module-library': 'Module Library',
  '/approval-gateways': 'Approval Gateways',
  '/role-setup': 'Role Setup',
  '/roadmap-generator': 'Roadmap Generator',
  '/manual-preview': 'Manual Preview',
  '/project-tracker': 'Project Tracker',
  '/issues-tracker': 'Issues Tracker',
  '/settings': 'Settings',
};

function getBreadcrumbs(pathname: string): string[] {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length === 0) return ['Dashboard'];

  const crumbs: string[] = ['Home'];
  let currentPath = '';
  for (const segment of segments) {
    currentPath += '/' + segment;
    if (routeNames[currentPath]) {
      crumbs.push(routeNames[currentPath]);
    } else {
      crumbs.push(segment.charAt(0).toUpperCase() + segment.slice(1));
    }
  }
  return crumbs;
}

interface TopHeaderProps {
  sidebarWidth: number;
}

export default function TopHeader({ sidebarWidth }: TopHeaderProps) {
  const location = useLocation();
  const [searchFocused, setSearchFocused] = useState(false);
  const breadcrumbs = getBreadcrumbs(location.pathname);

  return (
    <header
      className="fixed top-0 right-0 h-header bg-dna-black border-b border-white/10 z-40 flex items-center justify-between px-6"
      style={{ left: `${sidebarWidth}px`, transition: 'left 0.3s ease' }}
    >
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-dna-silver">
        {breadcrumbs.map((crumb, index) => (
          <span key={index} className="flex items-center gap-2">
            {index > 0 && <span className="text-dna-tundora">/</span>}
            <span
              className={
                index === breadcrumbs.length - 1
                  ? 'text-white font-medium'
                  : 'hover:text-white transition-colors cursor-pointer'
              }
            >
              {crumb}
            </span>
          </span>
        ))}
      </nav>

      {/* Search */}
      <div
        className={
          "hidden md:flex items-center gap-2 w-[400px] h-10 px-3 rounded-lg border transition-all duration-200 " +
          (searchFocused
            ? "bg-dna-surface-darker border-dna-tundora"
            : "bg-dna-surface-darker border-[#333]"
          )
        }
      >
        <Search size={18} className="text-dna-silver shrink-0" />
        <input
          type="text"
          placeholder="Search modules, transactions, clients..."
          className="bg-transparent text-white text-sm placeholder-dna-silver outline-none w-full"
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
        />
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-4">
        {/* Notification bell */}
        <button className="relative p-2 text-dna-silver hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-status-red rounded-full" />
        </button>

        {/* User avatar */}
        <button className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-9 h-9 rounded-full bg-dna-pomegranate flex items-center justify-center text-white text-sm font-semibold">
            JD
          </div>
          <ChevronDown size={16} className="text-dna-silver" />
        </button>
      </div>
    </header>
  );
}
