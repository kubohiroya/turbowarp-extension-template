# TurboWarp-<Extension-Name>

<img src="assets/block-icon.svg" alt="" width="48" height="48">

[English](README.md) | 日本語

<何をするかを一文で説明>ためのTurboWarp機能拡張です。

この最初の段落は1段落の散文のままにします。TurboWarp Plusの
ダッシュボードはここをこのパッケージの日本語の説明文として読み、上にある
アイコン行と言語切り替え行は読み飛ばします。英語の説明文は`README.md`から取ります。

**利用ガイド:** [English](<PAGES_URL>/)

## できること

- <利用者ができること1>
- <利用者ができること2>
- <利用者ができること3>

実装ファイルの説明ではなく、利用者から見た結果を書きます。

## ドキュメントとブロックアイコン

この機能拡張は、英語版の利用者向けドキュメントをGitHub Pagesで公開します。

- `docsURI` はGitHub Pages上の英語版ドキュメント `<PAGES_URL>/` を指します。
- `blockIconURI` は `data:image/svg+xml;base64,...` 形式の自己完結したSVGとします。機能拡張は単一ファイルとして読み込まれるためです。
- `assets/block-icon.svg` は同じ図柄をファイルとしてコミットしたものです。GitHubは`<img src>`の`data:`URIを描画せず、ファミリーのダッシュボードはコミットされたファイルを読みます。READMEのタイトル直下のアイコンとパッケージ一覧のアイコンは、どちらもこのファイルから来ます。`pnpm run repo:check`がこのファイルと`blockIconURI`を比較します。
- ファイルは純粋な図形だけにし、`package.json`の`files`に`assets/`を含めます。ダッシュボードは読者の配色に追従させるためSVGをインライン展開し、`<script>`・`<foreignObject>`・イベントハンドラ属性・`javascript:`URLを拒否します。
- ブロックアイコンは機能拡張の内容を直感的に表す、単純で識別しやすい図柄にします。公開版では汎用の仮アイコンをそのまま使用しません。
- `docs/index.html`はファミリー共通ヘッダー`<script type="module" src="https://cdn.jsdelivr.net/npm/@kubohiroya/turbowarp-plus-site-header@0.2.1/dist/auto.js"></script>`を読み込みます。ヘッダーはshadow root内へ自分を挿入します。ページは`color-scheme: light dark`で読者の配色に追従させます。

## 動作条件と安全上の注意

- <TurboWarp Desktop／Web／Packagerの対応>
- <Browser APIまたはcompanion extension>
- <sandbox条件>

> [!IMPORTANT]
> この機能拡張は<理由>のため、サンドボックスなしで実行する必要があります。
> 信頼できる配布元の機能拡張だけを読み込んでください。

sandbox互換の場合は上の注意書きを削除します。

## インストール

### 完成済みJavaScript

1. [`dist/<file>.js`](dist/<file>.js?raw=1)をダウンロードします。
2. TurboWarpで**機能拡張**を開きます。
3. **カスタム機能拡張**からfileを読み込みます。
4. 必要な場合は**サンドボックスなしで実行する**を許可します。

完成済みの検証対象JavaScriptをrepositoryへcommitしているため、利用者が
Node.jsやbuild環境を用意する必要はありません。

### npm package

検証済みのversionをexact pinします。

```bash
pnpm add --save-exact @kubohiroya/<package>@<version>
```

standalone bundle:

```text
node_modules/@kubohiroya/<package>/dist/<file>.js
```

version固定CDN URL:

```text
https://cdn.jsdelivr.net/npm/@kubohiroya/<package>@<version>/dist/<file>.js
```

`<version>`を手作業で保守する場合は、`package.json`との一致をCIで検査します。

## クイックスタート

1. <手順1>
2. <手順2>
3. <手順3>

```text
<最小のTurboWarp block flow>
```

## 実行できるサンプル

| サンプル | TurboWarp Plus Editorで開く | ダウンロード | 期待結果 |
|---|---|---|---|
| <デモの内容> | [開く](https://kubohiroya.github.io/turbowarp-plus-editor/editor.html?lang=ja&project_url=<URL_ENCODED_PAGES_URL>%2Fsamples%2F<sample-name>.sb3) | [<sample-name>.sb3](<PAGES_URL>/samples/<sample-name>.sb3) | <緑の旗の後に画面で確認する結果> |

<必要な権限・ユーザー操作>を行ってから緑の旗を押します。
必要なカメラ・関連拡張・通信・機器がある場合はここへ記載し、不要な権限は要求しません。

`samples/<sample-name>/project.json`と素材を保守し、`samples/manifest.json`を設定して、
生成した`samples/<sample-name>.sb3`もコミットします。挨拶のサンプルは、この拡張の
実際の提供ブロックで機能を確認できるデモへ置き換えます。元データ・拡張JSの変更後は
`pnpm run samples:build`、コミット前は`pnpm run samples:check`を実行します。
`pnpm run pages:build`はdocs・dist・SB3を`_site/`へ集約します。
サンドボックスなしの拡張は`extension.unsandboxed: true`でJSを同梱し、通常の同意画面を
表示します。[保守方法](samples/README.md)も参照してください。

## ブロックリファレンス

block referenceは
[`src/block-definitions.json`](src/block-definitions.json)から生成します。
生成範囲を直接編集しないでください。

<!-- BEGIN GENERATED BLOCKS -->

<自動生成block文書>

<!-- END GENERATED BLOCKS -->

## 重要な動作

| 状況 | 動作 |
|---|---|
| <case> | <正確な動作> |
| project停止 | <cleanup> |
| project再読込 | <cleanupまたは復元> |
| 無効な入力 | <errorまたはfallback> |

## Composition API

Composition APIがないpackageでは、このsectionを削除します。

Composition APIをimportしても、standalone TurboWarp機能拡張は自動登録されません。

```ts
import {create<Feature>Composition} from '@kubohiroya/<package>/composition';

const feature = create<Feature>Composition({
  // 明示的な依存
});

// capabilityを利用する。

feature.releaseAll();
```

所有、取消し、`AbortSignal`、project lifecycle、副作用、browser／network／storage／
renderer境界、`release()`／`releaseAll()`を説明します。

完全なmethod referenceは
[`docs/composition-api.md`](docs/composition-api.md)へ分けます。

## 統合ビルド用module API

`pnpm run build:module`は依存を内包しないESMと型を`lib-module/`へ生成し、
packageの`./bundle-module`から公開します。

```ts
import {bundleModuleMetadata, createExtension, type ScratchApi}
  from '@kubohiroya/<package>/bundle-module';

function createMember(memberScratch: ScratchApi) {
  return createExtension(memberScratch);
}
```

import時にhost参照・instance生成・登録・listener接続を行いません。
クラスと補助処理にはmember用hostを渡し、global `Scratch`を参照しません。
factoryは登録せず新しいinstanceを返します。hostはmetadata（`formatVersion: 1`・元の
`id`・`unsandboxed`）を生成前に検査し、登録とdisposeを管理します。
単体entryも同じfactoryを利用します。yaml等のimportを統合builder用に保持し、
切戻し用のclassic成果物も残します。実packageと公開型を`pnpm run check:module`で検証します。

統合builderによる入口の契約への明示対応が必要で、importだけで単体JS間の依存が
自動共有されるわけではありません。

## 連携

| 利用側 | 関係 |
|---|---|
| `<consumer package>` | <required／optional／capability injection> |

依存方向はconsumerからproviderとし、private fieldを公開連携方法として書きません。

## 互換性

| 識別子 | 値 | 安定性 |
|---|---|---|
| 製品名 | `TurboWarp-<Extension-Name>` | 利用者向け表示 |
| repository | `kubohiroya/<repository>` | current source |
| npm package | `@kubohiroya/<package>` | public package contract |
| extension ID | `<extensionid>` | SB3に保存。変更にはmigrationが必要 |

複数語からなるTurboWarp機能拡張の正式表示名では、すべての構成語をハイフンで連結します。例: `TurboWarp-Asset-Manager`、`TurboWarp-Runtime-Expression`、`TurboWarp-Diagnostic-Overlay`。

extension IDまたはopcode変更時はschema-aware migrationを説明し、保存済み識別子が変わった場合にJavaScriptだけの差替えを案内しません。

## 開発

`engines`のNode.jsと、`packageManager`に宣言したpnpmを使用します。

```bash
npm install --global corepack@latest
corepack enable
pnpm install --frozen-lockfile
pnpm check
```

| command | 用途 |
|---|---|
| `pnpm dev` | source変更中の継続build |
| `pnpm test` | test |
| `pnpm docs` | block文書生成 |
| `pnpm check:dist` | commit済みbuild artifactの検証 |
| `pnpm pack:check` | npm package内容の確認 |
| `pnpm release:check` | release dry run |

## リリース

1. `CHANGELOG.md`がある場合は更新する。
2. `package.json`のversionを更新する。
3. `pnpm check`とrepository固有のrelease checkを実行する。
4. release PRをmergeする。
5. 検証済みcommitへ`v<version>`tagを付ける。
6. 必要に応じて同じversionをnpmへpublishする。
7. GitHub Release、npm tarball、GitHub Pages、`docsURI`、block icon、CDNを確認する。

release consistency checkでは、exact-version README／CDN例に加え、`docsURI`が英語版Pagesを指すこと、`blockIconURI`が`data:image/svg+xml;base64,...`形式であることを検証します。

## ライセンス

[Mozilla Public License 2.0](LICENSE)（SPDX: `MPL-2.0`）で提供します。

third-party componentを含む場合は
[`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)に記載します。

## Pages・ブロック文書の必須条件

未設定のPagesはGitHub APIの`POST /repos/{owner}/{repo}/pages`、
`{"build_type":"workflow"}`で必ず有効化します。全登録ブロックの説明と
`#block-<opcode>`の固定アンカーを用意して公開し、`getInfo().docsURI`を
その公開文書に結びつけます。設定だけで完了とせず、実URL・本文・リンク・
公開commitまで確認します。外部操作は対象・操作への明示承認の範囲で実施します。
[必須手順](docs/github-pages-setup.ja.md)を参照してください。

最初のリリース前に、テンプレートの[機能拡張をつくるときのチェックリスト](https://github.com/kubohiroya/turbowarp-extension-template/blob/main/README.ja.md#機能拡張をつくるときのチェックリスト)を
確認し、このsectionと上のテンプレート向けの注記をまとめて削除します。

## リソース利用の宣言

公開前に `package.json` の `turbowarpExtension.resourceDeclaration` を確認してください。挨拶だけの雛形は空配列です。カメラ・マイク・ネットワーク・Bluetooth・USB・ブラウザ内の永続保存・選択したファイル・音声出力を加えるときは、共有・間接利用も含めて更新し、空配列のままにしないでください。用途、利用条件、通信方向・内容を日英で記録し、同梱CLIや別アプリの動作とは分けます。`@kubohiroya/turbowarp-extension-manifest/resources`（0.6.0以降）の `readPackageResourceDeclaration` で検証できます。同じ宣言が追加画面・Plusダッシュボード・作品を開くときの確認に表示されます。ブラウザの許可を付与するものではありません。[共通契約](https://github.com/kubohiroya/turbowarp-extension-manifest#リソース利用の宣言)も参照してください。
