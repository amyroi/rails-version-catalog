import Link from "next/link";
import type { CatalogVersion } from "@/lib/types";
import { VersionChip } from "./VersionChip";

type CompareSelectorProps = {
  versions: CatalogVersion[];
  selectedVersionKeys: string[];
};

export function CompareSelector({ versions, selectedVersionKeys }: CompareSelectorProps) {
  const allVersionKeys = versions.map((version) => version.key).join(",");

  return (
    <div className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm font-semibold text-slate-700">比較するバージョン：</span>
        {versions.map((version) => (
          <Link key={version.key} href={`/features?compare=${version.key}`}>
            <VersionChip version={version} active={selectedVersionKeys.includes(version.key)} />
          </Link>
        ))}
        <Link
          href={`/features?compare=${allVersionKeys}`}
          className="rounded-full border border-slate-200 bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-700"
        >
          すべて表示
        </Link>
      </div>
    </div>
  );
}
