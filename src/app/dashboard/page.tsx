import Image from 'next/image';
import { Link2, FolderOpen, Star, ExternalLink } from 'lucide-react';

import { getDashboardStats } from '@/lib/actions/dashboard-actions';
import { formatDate } from '@/lib/utils';

export default async function DashboardPage() {
  const result = await getDashboardStats();

  if (!result.success || !result.data) {
    return (
      <div className="p-8">
        <p className="text-sm text-red-400">{result.success ? 'No data' : result.error}</p>
      </div>
    );
  }

  const { totalLinks, totalCollections, totalFavorites, recentLinks } = result.data;

  const stats = [
    { label: 'Total Links', value: totalLinks, icon: Link2, color: 'from-violet-500 to-indigo-600' },
    { label: 'Collections', value: totalCollections, icon: FolderOpen, color: 'from-amber-500 to-orange-600' },
    { label: 'Favorites', value: totalFavorites, icon: Star, color: 'from-rose-500 to-pink-600' },
  ];

  return (
    <div className="p-8">
      <h1 className="mb-6 text-xl font-bold">Dashboard</h1>

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-neutral-800 bg-neutral-900 p-5"
          >
            <div className="mb-3 flex items-center gap-2">
              <div className={`flex size-8 items-center justify-center rounded-lg bg-gradient-to-br ${stat.color}`}>
                <stat.icon className="size-4 text-white" />
              </div>
              <span className="text-sm text-neutral-400">{stat.label}</span>
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      <div>
        <h2 className="mb-4 text-sm font-semibold text-neutral-400">Recent Links</h2>
        {recentLinks.length === 0 ? (
          <p className="text-sm text-neutral-600">No links saved yet.</p>
        ) : (
          <div className="space-y-2">
            {recentLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-3 transition-colors hover:border-neutral-700"
              >
                {link.favicon ? (
                  <Image
                    src={link.favicon}
                    alt=""
                    width={20}
                    height={20}
                    className="size-5 rounded"
                    unoptimized
                  />
                ) : (
                  <Link2 className="size-5 text-neutral-600" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-medium">
                    {link.title ?? link.url}
                  </p>
                  <p className="text-xs text-neutral-500">
                    {link.domain} · {formatDate(link.createdAt)}
                  </p>
                </div>
                <ExternalLink className="size-4 shrink-0 text-neutral-600" />
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
