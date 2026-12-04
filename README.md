# try-capture-stack-trace

[ドキュメント](https://tai-kun.github.io/try-capture-stack-trace/)

`Error.captureStackTrace()` が利用可能な環境でのみ安全にスタックトレースをキャプチャーする TypeScript パッケージの pnpm モノレポです。

## セットアップ

[mise](https://mise.jdx.dev/) をインストールし、リポジトリーのルートで次のコマンドを実行します。

```sh
mise install
pnpm install
pnpm exec skills experimental_install
pnpm exec playwright install --with-deps
```

Node.js は 22.23.5 以上の 22 系、24.22.3 以上の 24 系、26.13.1 以上の 26 系、または 27 系以上が必要です（24 系を推奨）。

## 開発

```sh
mise run test:check   # ルートの検証
mise test             # 全パッケージのテスト（test:check を含む）
mise check            # コードの自動修正とワークスペースの整列
mise update           # 依存関係・ツール・スキルの更新
mise build            # 全パッケージのビルド
mise web              # ドキュメントの開発サーバーを起動
```

- カバレッジを取得する場合は、対象パッケージで `mise run test:coverage` を実行します。

## リリース

GitHub Actions の「リリース」ワークフローを手動で実行します。初回公開時には、npm の trusted publishing の設定が必要です。

## 依存関係の更新

「依存関係の更新」ワークフローが 3 日おきの 12:00（JST）に `mise update` を実行し、差分があれば「依存関係の更新」という Issue を作成または更新します。Issue は使い回されるため、更新のたびに Issue が増えることはありません。

- 手動で実行する場合は、Actions の「依存関係の更新」を選び、必要なら `dry-run` を有効にします。
- 取り込むには、ローカルで `mise update` を実行し、差分を確認してからコミットします。ワークフローはブランチを push しないため、必要な権限は `issues: write` だけです。
- 完全な差分は、実行結果の `update.patch` アーティファクト（7 日間保持）に含まれます。
