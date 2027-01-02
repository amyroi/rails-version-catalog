import type { CatalogFeatureDemoType } from "@/lib/types";

type FeatureBadgeProps = {
  demoType: CatalogFeatureDemoType;
};

export function FeatureBadge({ demoType }: FeatureBadgeProps) {
  const isRuntimeDemo = demoType === "runtime_demo";
  const tone = isRuntimeDemo ? "bg-blue-100 text-blue-700" : "bg-violet-100 text-violet-700";
  const label = isRuntimeDemo ? "操作デモ" : "設定・標準構成の比較";

  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${tone}`}>{label}</span>;
}
