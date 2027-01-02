import type { CatalogFeatureDetail } from "@/lib/types";

type AdoptionReadinessProps = {
  feature: CatalogFeatureDetail;
};

export function AdoptionReadiness({ feature }: AdoptionReadinessProps) {
  const groups = [
    { heading: "採用に向いている場合", items: feature.adoptionWhen },
    { heading: "注意点", items: feature.adoptionCautions },
    { heading: "代替案", items: feature.adoptionAlternatives },
    { heading: "実行環境の要件", items: feature.adoptionRequirements },
  ].filter((group) => group.items.length > 0);

  if (groups.length === 0) {
    return null;
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">採用の判断</p>
          <h2 className="mt-1 text-xl font-semibold text-slate-900">採用前に確認すること</h2>
        </div>
        <p className="max-w-2xl text-sm leading-6 text-slate-600">
          バージョンごとの移行・運用上の注意とは分けて、この機能を採用する際の判断基準をまとめます。
        </p>
      </div>

      <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr))]">
        {groups.map((group) => (
          <article key={group.heading} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
            <h3 className="text-base font-semibold text-slate-900">{group.heading}</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
