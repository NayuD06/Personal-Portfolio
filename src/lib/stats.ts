import { githubSnapshot } from "@/data/github-snapshot";
import { profile } from "@/data/profile";
import type { Text } from "@/lib/i18n";
import { allTech } from "@/lib/tech";

export type Stat = { key: keyof typeof profile.stats; value: string; label: Text };

/** Số công nghệ = số logo trên dải chạy ngang ở mục Kỹ năng (xem src/lib/tech.ts). */
export const techCount = allTech.length;

/**
 * Hàng số liệu ở mục Giới thiệu, tự tính từ dữ liệu nên không bị lệch khi thêm/bớt repo, dự án, công nghệ.
 * publicRepos: số repo công khai lấy từ GitHub API; không truyền thì dùng bản lưu sẵn trong github-snapshot.ts.
 */
export function getStats(publicRepos: number = githubSnapshot.publicRepos): Stat[] {
  return [
    { key: "repos", value: String(publicRepos), label: profile.stats.repos },
    { key: "tech", value: String(techCount), label: profile.stats.tech },
    { key: "projects", value: String(profile.projects.length), label: profile.stats.projects },
  ];
}
