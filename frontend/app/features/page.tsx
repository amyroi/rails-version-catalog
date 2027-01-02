import type { Metadata } from "next";
import { CompareSelector } from "@/components/CompareSelector";
import { FeatureCard } from "@/components/FeatureCard";
import { fetchFeatures, fetchVersions } from "@/lib/api";
import { normalizeCompareKeys } from "@/lib/utils";

export const metadata: Metadata = {
  title: "機能一覧",
};

export const dynamic = "force-dynamic";

type FeaturesPageProps = {
  searchParams: Promise<{
    compare?: string | string[];
  }>;
};

export default async function FeaturesPage({ searchParams }: FeaturesPageProps) {
  const { compare } = await searchParams;
  const [versions, features] = await Promise.all([fetchVersions(), fetchFeatures()]);
  const selectedVersionKeys = normalizeCompareKeys(
    compare,
    versions.map((version) => version.key),
  );
  const selectedVersionLabels = versions
    .filter((version) => selectedVersionKeys.includes(version.key))
    .map((version) => version.label)
    .join(" / ");

  return (
    <div>
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.2em] text-sky-600">機能一覧</p>
        <h1 className="mt-3 break-words text-3xl font-semibold tracking-tight text-slate-900">
          {selectedVersionLabels} の違いをカテゴリ別に比較
        </h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          バージョンを選び、各機能の標準構成・採用判断・移行時の注意を比較できます。
        </p>
      </div>

      <CompareSelector versions={versions} selectedVersionKeys={selectedVersionKeys} />

      <section className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold">操作デモ</h2>
              <p className="mt-1 text-sm text-slate-600">
                現在の実行環境で、実際に操作して挙動を確認できます。比較対象を選んでも実行環境は切り替わりません。
              </p>
            </div>
            <span className="text-sm text-slate-500">{features.runtimeDemos.length} 件</span>
          </div>

          {features.runtimeDemos.map((feature) => (
            <FeatureCard
              key={feature.slug}
              feature={feature}
              versions={versions}
              selectedVersionKeys={selectedVersionKeys}
              actionLabel="機能の詳細を開く"
            />
          ))}
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold">設定・標準構成の比較</h2>
              <p className="mt-1 text-sm text-slate-600">{selectedVersionLabels} の設定・標準構成・運用上の違いを比較します。</p>
            </div>
            <span className="text-sm text-slate-500">{features.comparisonCards.length} 件</span>
          </div>

          {features.comparisonCards.map((feature) => (
            <FeatureCard
              key={feature.slug}
              feature={feature}
              versions={versions}
              selectedVersionKeys={selectedVersionKeys}
              actionLabel="比較の詳細を開く"
            />
          ))}
        </div>
      </section>
    </div>
  );
}
