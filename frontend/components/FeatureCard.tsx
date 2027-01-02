import Link from "next/link";
import { FeatureBadge } from "@/components/FeatureBadge";
import { VersionChip } from "@/components/VersionChip";
import type { CatalogFeatureSummary, CatalogVersion } from "@/lib/types";

type FeatureCardProps = {
  feature: CatalogFeatureSummary;
  versions: CatalogVersion[];
  selectedVersionKeys: string[];
  actionLabel: string;
};

export function FeatureCard({ feature, versions, selectedVersionKeys, actionLabel }: FeatureCardProps) {
  const selectedVersions = versions.filter(
    (version) => selectedVersionKeys.includes(version.key) && feature.supportedVersions.includes(version.key),
  );
  const compare = selectedVersionKeys.join(",");

  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <FeatureBadge demoType={feature.demoType} />
      <h3 className="mt-4 text-xl font-semibold text-slate-900">{feature.title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{feature.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {selectedVersions.map((version) => (
          <VersionChip key={version.key} version={version} active={version.status === "latest"} />
        ))}
      </div>
      <p className="mt-4 rounded-2xl border border-sky-100 bg-sky-50 p-4 text-sm text-slate-700">
        <strong className="text-slate-900">最新の比較対象の注目点：</strong> {feature.latestHighlight}
      </p>
      <Link
        href={`/features/${feature.slug}?compare=${compare}`}
        className="mt-5 inline-flex rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
      >
        {actionLabel}
      </Link>
    </article>
  );
}
