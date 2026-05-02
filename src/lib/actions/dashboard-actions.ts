'use server';

import { db } from '@/lib/db';
import { getUserId } from '@/lib/session';
import type { ActionResult } from '@/types/action-result';

interface RecentLink {
  id: string;
  url: string;
  title: string | null;
  favicon: string | null;
  domain: string | null;
  createdAt: Date;
}

interface DashboardStats {
  totalLinks: number;
  totalCollections: number;
  totalFavorites: number;
  recentLinks: RecentLink[];
}

export async function getDashboardStats(): Promise<ActionResult<DashboardStats>> {
  try {
    const userId = await getUserId();
    if (!userId) return { success: false, error: 'Not authenticated' };

    const [totalLinks, totalCollections, totalFavorites, recentLinks] =
      await Promise.all([
        db.link.count({ where: { userId } }),
        db.collection.count({ where: { userId } }),
        db.link.count({ where: { userId, isFavorite: true } }),
        db.link.findMany({
          where: { userId },
          select: {
            id: true,
            url: true,
            title: true,
            favicon: true,
            domain: true,
            createdAt: true,
          },
          orderBy: { createdAt: 'desc' },
          take: 5,
        }),
      ]);

    return {
      success: true,
      data: { totalLinks, totalCollections, totalFavorites, recentLinks },
    };
  } catch {
    return { success: false, error: 'Failed to load dashboard stats' };
  }
}
