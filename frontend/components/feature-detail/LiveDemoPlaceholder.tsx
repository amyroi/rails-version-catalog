import type { CatalogFeatureDetail } from "@/lib/types";

type LiveDemoPlaceholderProps = {
  feature: CatalogFeatureDetail;
  compareKeys: string[];
};

const RAILS_APP_URL = process.env.NEXT_PUBLIC_RAILS_URL ?? "http://localhost:3000";

export function LiveDemoPlaceholder({ feature, compareKeys }: LiveDemoPlaceholderProps) {
  if (!feature.liveDemoAvailable) {
    return null;
  }

  const railsFeatureUrl = `${RAILS_APP_URL}/features/${feature.slug}?compare=${compareKeys.join(",")}`;

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">操作デモ</p>
          <h2 className="mt-1 text-xl font-semibold text-slate-900">Railsアプリで動作を確認</h2>
        </div>
        <a href={railsFeatureUrl} className="text-sm text-sky-700 underline underline-offset-4">
          デモを開く ↗
        </a>
      </div>
    </section>
  );
}
