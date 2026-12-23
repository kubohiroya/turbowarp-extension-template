# Inline compute fixture · テンプレート #75

Run from the repository root with Node 24, pnpm, npm, zip/unzip and Chromium.
This example keeps Comlink and Playwright out of the default template dependencies.
The test copies the template to a disposable directory. It never replaces the tracked extension.

```sh
pnpm install --frozen-lockfile
npm ci --prefix examples/inline-compute --ignore-scripts
CHROMIUM=/usr/bin/chromium node examples/inline-compute/check.mjs
```

Optionally set `DESKTOP_CHECKOUT` to a **trusted** local checkout of
`turbowarp-plus-desktop` to run its actual completed-build reader.
The registration stub exercises a Window and a nested Worker. The full Editor, Electron UI,
AssemblyScript compiler and GPU execution are outside this probe.

## 判断

Viteの標準機能で単一JSに埋め込める。開発モードでは、従来の設定だと
`example-extension.js.map` に加え `assets/task-*.js.map` が出力され、
配布プラグインの単一JS検査に失敗した。そこで [Vite設定](../../vite.config.ts)
でWorker用の出力だけに `sourcemap: false` を指定した。親のhidden mapと検査を維持する。
Worker内部の行番号はこのmapで追跡できない。通常サンプルのdist、公開API、
依存と配布形式には変更なし。復旧時はWorkerの利用とこの設定を一緒に戻す。

[検証コード](check.mjs)の `parts` を参照。拡張側のTypeScriptには必要に応じて
`/// <reference types="vite/client" />` を追加する。
Comlinkを採用する拡張では利用側の依存関係として固定する。

| 入力 | 指定 | JSバイト数 |
|---|---|---:|
| テンプレートのみ | 0.13.4 | 2,838 |
| Comlink 4.4.2 + Worker | `./task.ts?worker&inline` | 21,702 |
| 事前生成Wasm | `./answer.wasm?url&inline` | 3,074 |
| WGSL | `./shader.wgsl?raw` | 2,962 |
| 三者併用 | 上記3方式 | 22,062 |
| 三者併用・生成TS | Workerは同じ。バイト配列と文字列をTS化 | 22,009 |

基準は 03c8c59、Node 24.24.0、Vite 8.3.5、Chromium 141 Linux。
Wasmは42を返す小型モジュール。Wasmの `?inline` 単独はバイナリの解析で失敗する。
生成TSのサイズ差を実用カーネルへ外挿しない。変更後の再ビルドでWorkerの出力差を検出し、
元に戻すと本番JSがバイト一致した。開発・本番のmanifest、配布記述、開発情報と
SHA-256、npm tarball、Release ZIP、Pagesのステージングを検証した。

## 実行環境の境界

- [ブラウザ試験](browser.mjs)ではWindowとWorker内からComlinkで42を取得し、
  Wasmも42を返す。WebGPUを必要とせずWGSL原文を照合。追加のHTTPアセット取得なし。
  Worker終了後にBlob URLが再取得できないことを確認。CSPでWorkerまたはWasmを禁止した場合、
  片方だけ失敗し、拡張登録は1回。実作品では失敗理由を表示し、利用者が代替方式を選ぶ。
- Desktop [bbe0543](https://github.com/kubohiroya/turbowarp-plus-desktop/blob/bbe0543dd2ec78b09ddbf09a9436a52e82dd3aa7/src-main/local-extension-development.js)
  の完成品リーダーで開発・本番ともに読込成功。JS上限4 MiB、API 128 KiB、map 2 MiB。
- Desktopの[GitHubソース読込](https://github.com/kubohiroya/turbowarp-plus-desktop/blob/bbe0543dd2ec78b09ddbf09a9436a52e82dd3aa7/src-main/github-extension-source-jobs.js)
  はsrc配下のts/js/jsonと指定のルートファイルを対象とし、128ファイル、各1 MiB、
  合計4 MiBまで。現行の `extension-build.json` は `dependencies: none`。
  生成TSでWasm・WGSLの拡張子制約を解消しても、Comlink依存とViteクエリの解決は保証されない。
  この例はViteで作った完成品を使う。Desktopのソースビルド対応は宣言しない。
