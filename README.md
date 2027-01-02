# Rails Version Catalog

Rails version 差分と default stack changes を、実際の Rails app 上で確認できる**比較カタログ**です。  
現在の比較対象は **Rails 7.0 / Rails 8.0 / Rails 8.1.4** です。

## 目的 ✨

- 単一の before / after ではなく、**複数 version を横並びで比較**する
- **live demo** は current runtime の挙動確認、**version comparison** は version 間の差分確認、と役割を分ける
- Solid Queue / Solid Cache / Kamal などは、採用判断・運用判断の論点も feature detail で確認できるようにする
- feature ごとの比較 data を YAML で持ち、**データ追加中心で拡張**しやすくする
- 将来 **Rails 9.0 / 9.2** などが出たときに、比較軸を増やしやすくする

## What you can see

### Interactive demos

- Authentication generator
- Solid Queue
- Solid Cable
- Solid Cache
- Runtime stack overview

### Config / platform differences

- Active Job Continuations
- Structured Event Reporting
- Markdown Rendering
- Local CI
- Command-line Credentials Fetching
- Deprecated Associations
- Propshaft
- Kamal deployments
- Thruster / production defaults

### What each section means

- **Overview**  
  feature の概要と、どの version を比較しているかをまとめます。
- **Version comparison matrix**  
  version ごとの status / summary / key changes / files / upgrade impact を並べて比較します。
- **Live demo**  
  current runtime 上で実際に触れる操作や画面を確認します。
- **Adoption readiness**  
  採用を検討する条件、慎重になる条件、代替技術、runtime requirements をまとめます。
- **Code / config diff**  
  version ごとの関連ファイル、設定、移行観点をまとめて確認します。

## Architecture highlights 🛠️

- `VersionCatalog`
  - 比較対象 version の metadata を一元管理
- `FeatureCatalog`
  - feature ごとの version matrix を管理
  - `notes_by_version` / `highlights_by_version` / `source_links_by_version` に加えて、`status_by_version` / `files_by_version` / `upgrade_notes_by_version` などで比較 data を拡張できる
  - `adoption_when` / `adoption_cautions` / `adoption_alternatives` / `adoption_requirements` で feature 単位の採用判断 data を扱う
- UI
  - `compare` query param で表示対象 version を切替
  - 詳細画面は **overview / comparison / live demo / adoption readiness / upgrade notes** のように section を分けて表示

## Stack

- Rails 8.1.4
- PostgreSQL
- Hotwire + Tailwind CSS
- Next.js 15 + TypeScript
- Solid Queue / Solid Cable / Solid Cache
- RSpec

> 補足: app runtime は現在この repo の Rails version で動いています。  
> 比較データは **Rails 7.0 / 8.0 / 8.1.4** の公式情報を基準に整理しています。

## Frontend architecture 🧭

Rails と Next.js を並べて動かします。

- Rails: 操作デモと catalog API を担当
- Next.js: カタログの閲覧画面を担当。App Router / Server Components を基本にし、Rails の API からデータを取得

### ページ構成

- `/`（概要）: 比較対象のバージョンと機能の紹介
- `/features`（機能一覧）: 比較するバージョンの選択、操作デモ、設定・標準構成の比較
- `/features/[slug]`（機能の詳細）: 概要、バージョン別の比較、採用の判断、コード・設定の比較、操作デモ（Rails アプリへのリンク）、移行時の注意。採用の判断と操作デモは、対象の機能だけに表示

### 環境変数

Next.js が使う Rails の URL は `frontend/.env.local` だけで設定します。

- `RAILS_API_URL`: Next.js の server が API からデータを取得する URL
- `NEXT_PUBLIC_RAILS_URL`: 「操作デモ」のリンク先。`NEXT_PUBLIC_` で始まる値は browser にも公開されるため、秘密情報は入れない

## Local setup

Node.js 20.9 以上が必要です。

### Option A: project-local Docker PostgreSQL

```bash
cp .env.example .env
cp frontend/.env.local.example frontend/.env.local
docker compose up -d db

bundle install
npm install --prefix frontend
bin/rails db:prepare
bin/rails db:seed
bin/rails tailwindcss:build
bin/dev
```

`bin/dev` は `.env` を自動読込します。

> Note:
> 一部の macOS 環境では `tailwindcss:watch` が
> `Error starting FSEvents stream` で停止します。
> この repo では `bin/dev` に CSS watcher を含めず、
> CSS 変更時は `bin/rails tailwindcss:build` を実行する運用にしています。

### Option B: external/local PostgreSQL

```bash
bundle install
npm install --prefix frontend
cp frontend/.env.local.example frontend/.env.local
export PGUSER=your_postgres_user
export PGPASSWORD=your_postgres_password
export APP_PORT=3100
bin/rails db:prepare
bin/rails db:seed
bin/rails tailwindcss:build
bin/dev
```

外部 DB を使う場合は、必要な環境変数を shell 側で export してください。

### 起動後に開く URL

`bin/dev` は Rails（`web`）、job worker（`jobs`）、Next.js（`next`）をまとめて起動します。

- Next.js（カタログの閲覧）: http://localhost:3001
- Rails（操作デモ・API）: http://127.0.0.1:3100

Rails のポートを変える場合は、`APP_PORT`（Option A は `.env`、Option B は `export`）と `frontend/.env.local` の 2 つの URL を同じポートに揃えます。

## Demo account

- email: `demo@example.com`
- password: `password123`

## Add a future version

将来 `Rails 9.0` や `Rails 9.2` を足すときは、基本的に次を更新します。

1. catalog data
   - version metadata や feature 比較 data を追加
2. 必要なら demo / comparison partial を追加
3. `bundle exec rspec spec/models/version_catalog_spec.rb spec/models/feature_catalog_spec.rb spec/requests/feature_catalog_flow_spec.rb`
   - schema validation と画面回帰を確認

大きな 2カラム UI 改修をせず、**YAML data の追加**を中心に広げる前提です。

## Frontend の API 型を更新する

catalog API のレスポンス形式を変えたら `frontend/lib/types.ts` の型も更新します。endpoint を変えた場合は `frontend/lib/api.ts` も更新します。

## Sources

- Rails 7.0 Release Notes  
  https://guides.rubyonrails.org/7_0_release_notes.html
- Rails 8.0 Release Notes  
  https://guides.rubyonrails.org/8_0_release_notes.html
- Rails 8.1 Release Notes  
  https://guides.rubyonrails.org/8_1_release_notes.html
- Upgrading Ruby on Rails  
  https://guides.rubyonrails.org/upgrading_ruby_on_rails.html

## Notes

- `config/database.yml` expects PostgreSQL credentials via:
  - `POSTGRES_HOST` / `POSTGRES_PORT`
  - or `PGHOST` / `PGPORT`
  - `POSTGRES_USER` / `POSTGRES_PASSWORD`
  - or `PGUSER` / `PGPASSWORD`
- You can also provide a full `DATABASE_URL`.
