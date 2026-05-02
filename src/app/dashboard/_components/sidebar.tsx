'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import {
  Bookmark,
  LayoutDashboard,
  Link2,
  FolderOpen,
  Star,
  CreditCard,
  LogOut,
} from 'lucide-react';

import { cn } from '@/lib/utils';

interface SidebarProps {
  userName: string;
  userImage: string | null;
}

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'All Links', href: '/dashboard/links', icon: Link2 },
  { label: 'Collections', href: '/dashboard/collections', icon: FolderOpen },
  { label: 'Favorites', href: '/dashboard/favorites', icon: Star },
  { label: 'Billing', href: '/dashboard/billing', icon: CreditCard },
];

export function Sidebar({ userName, userImage }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="flex w-64 flex-col border-r border-neutral-800 bg-neutral-950">
      <div className="flex items-center gap-2.5 border-b border-neutral-800 px-5 py-4">
        <div className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600">
          <Bookmark className="size-4 text-white" />
        </div>
        <span className="text-sm font-bold">LinkVault</span>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== '/dashboard' && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors',
                isActive
                  ? 'bg-violet-500/10 font-medium text-violet-400'
                  : 'text-neutral-400 hover:bg-neutral-900 hover:text-white'
              )}
            >
              <item.icon className="size-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-neutral-800 p-3">
        <div className="mb-2 flex items-center gap-2.5 px-3 py-2">
          <div className="flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-neutral-700 bg-neutral-800">
            {userImage ? (
              <Image
                src={userImage}
                alt={userName}
                width={32}
                height={32}
                className="size-full object-cover"
              />
            ) : (
              <span className="text-xs font-medium text-neutral-400">
                {userName.charAt(0).toUpperCase()}
              </span>
            )}
          </div>
          <span className="truncate text-sm text-neutral-300">{userName}</span>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: '/login' })}
          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-neutral-400 transition-colors hover:bg-neutral-900 hover:text-white"
        >
          <LogOut className="size-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
