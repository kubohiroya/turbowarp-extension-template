# TurboWarp-<Extension-Name>

<img src="assets/block-icon.svg" alt="" width="48" height="48">

English | [日本語](README.ja.md)

A TurboWarp extension that <one-sentence purpose>.

Keep this first paragraph as one paragraph of prose. The TurboWarp Plus
dashboard takes it as this package's English summary, skipping the icon and the
language switcher above it, and `README.ja.md` supplies the Japanese one.

**User guide:** [English](<PAGES_URL>/)

## What it does

- <User-visible capability 1>
- <User-visible capability 2>
- <User-visible capability 3>

Keep this section about outcomes, not implementation files.

## Documentation and block icon

This extension publishes its English user documentation with GitHub Pages.

- `docsURI` points to the English GitHub Pages documentation: `<PAGES_URL>/`.
- `blockIconURI` is a self-contained SVG encoded as `data:image/svg+xml;base64,...`, because the extension loads as a single file.
- `assets/block-icon.svg` is the same drawing committed as a file. GitHub does not render a `data:` URI in `<img src>`, and the family dashboard reads the committed file, so the icon under the title and the icon in the package list both come from it. `pnpm run repo:check` compares the file with `blockIconURI`.
- Keep the file a plain drawing and keep `assets/` in `package.json` `files`. The dashboard inlines the SVG so that it takes the reader's colour scheme, and refuses `<script>`, `<foreignObject>`, event-handler attributes and `javascript:` URLs.
- The block icon should be a simple, recognizable symbol that represents this extension and improves block readability. Do not use a generic placeholder icon in a released extension.
- `docs/index.html` carries the shared family header: `<script type="module" src="https://cdn.jsdelivr.net/npm/@kubohiroya/turbowarp-plus-site-header@0.4.0/dist/auto.js"></script>`. It inserts itself in a shadow root, and the page follows the reader's colour scheme with `color-scheme: light dark`.

## Requirements and safety

- <TurboWarp Desktop / Web / Packager support>
- <Browser API or companion extension requirements>
- <Sandbox requirement>

> [!IMPORTANT]
> This extension must run without the sandbox because <reason>. Load unsandboxed
> extension code only from a source you trust.

Delete the notice above when the extension is sandbox-compatible.

## Installation

### Ready-to-use JavaScript

1. Download [`dist/<file>.js`](dist/<file>.js?raw=1).
2. Open **Extensions** in TurboWarp.
3. Choose **Custom Extension** and load the file.
4. Enable **Run extension without sandbox** when required.

The reviewed JavaScript build is committed to this repository, so users do not
need Node.js to install the extension.

### npm package

Install an exact version that you have reviewed:

```bash
pnpm add --save-exact @kubohiroya/<package>@<version>
```

Load the standalone bundle from:

```text
node_modules/@kubohiroya/<package>/dist/<file>.js
```

A version-pinned CDN URL is:

```text
https://cdn.jsdelivr.net/npm/@kubohiroya/<package>@<version>/dist/<file>.js
```

Do not maintain `<version>` manually unless CI checks it against `package.json`.

## Quick start

1. <Step 1>
2. <Step 2>
3. <Step 3>

```text
<Minimal TurboWarp block flow>
```

## Runnable samples

| Sample | Open in TurboWarp Plus Editor | Download | Expected result |
|---|---|---|---|
| <Sample description> | [Open](https://kubohiroya.github.io/turbowarp-plus-editor/editor.html?lang=en&project_url=<URL_ENCODED_PAGES_URL>%2Fsamples%2F<sample-name>.sb3) | [<sample-name>.sb3](<PAGES_URL>/samples/<sample-name>.sb3) | <Visible result after the green flag> |

<Required permission/gesture>, then click the green flag.
State any camera, companion extension, network, or hardware requirements here.
Remove permissions that the sample does not need.

Maintain editable `samples/<sample-name>/project.json` and assets, configure
`samples/manifest.json`, and commit the generated `samples/<sample-name>.sb3`.
Use the actual blocks of this extension; replace the template's greeting demo.
Run `pnpm run samples:build` after source/bundle changes and `pnpm run samples:check`
before committing. `pnpm run pages:build` stages docs, dist and samples in `_site/`.
For unsandboxed extensions, set `extension.unsandboxed: true` to embed the tested
bundle and show TurboWarp's normal consent checkbox. See [maintenance](samples/README.md).

## Block reference

The block reference is generated from
[`src/block-definitions.json`](src/block-definitions.json). Do not edit the
generated section manually.

<!-- BEGIN GENERATED BLOCKS -->

<Generated block documentation>

<!-- END GENERATED BLOCKS -->

## Important behavior

| Situation | Behavior |
|---|---|
| <Case> | <Exact behavior> |
| Project stop | <Cleanup behavior> |
| Project reload | <Cleanup or restoration behavior> |
| Invalid input | <Error or fallback behavior> |

## Composition API

Delete this section when the package has no Composition API.

Importing the Composition API does not register the standalone TurboWarp
extension.

```ts
import {create<Feature>Composition} from '@kubohiroya/<package>/composition';

const feature = create<Feature>Composition({
  // Explicit dependencies
});

// Use the capability.

feature.releaseAll();
```

Explain:

- ownership;
- cancellation and `AbortSignal`;
- target/project lifecycle;
- side effects;
- browser, network, storage, and renderer boundaries;
- `release()` / `releaseAll()` behavior.

Move the complete method reference to [`docs/composition-api.md`](docs/composition-api.md).

## Integrated-build module API

`pnpm run build:module` emits dependency-preserving ESM and declarations in
`lib-module/`; the package exposes them as `./bundle-module`.

```ts
import {bundleModuleMetadata, createExtension, type ScratchApi}
  from '@kubohiroya/<package>/bundle-module';

function createMember(memberScratch: ScratchApi) {
  return createExtension(memberScratch);
}
```

Keep imports free of host access, instance creation, registration and listeners.
Pass the injected member host through the class and its helpers instead of using
global `Scratch`. The factory returns a fresh instance without registering it;
the host validates metadata (`formatVersion: 1`, original `id`, `unsandboxed`)
before creation and owns registration and disposal. The standalone entry uses
the same factory. Preserve dependency imports such as `yaml` for the integrated
builder to resolve, and keep the classic artifact for rollback. Verify the
actual packed entry and public types with `pnpm run check:module`.

An integrated builder must explicitly support this entry contract; importing it
does not automatically share dependencies between standalone files.

## Integration

| Consumer | Relationship |
|---|---|
| `<consumer package>` | <required / optional / capability injection> |

Dependencies must point from the consumer to the provider. Do not document
private-field access as an integration API.

## Compatibility

| Identifier | Value | Stability |
|---|---|---|
| Product name | `TurboWarp-<Extension-Name>` | Human-facing |
| Repository | `kubohiroya/<repository>` | Current source location |
| npm package | `@kubohiroya/<package>` | Public package contract |
| Extension ID | `<extensionid>` | Stored in SB3; migration required to change |

Use hyphens between every component of a multi-word TurboWarp extension name,
for example `TurboWarp-Asset-Manager`, `TurboWarp-Runtime-Expression`, and
`TurboWarp-Diagnostic-Overlay`.

Document schema-aware migrations when an extension ID or opcode changes. Never
instruct users to replace JavaScript alone when stored identifiers have changed.

## Development

Use Node.js `<minimum version>` and the pnpm version declared by
`packageManager`.

```bash
npm install --global corepack@latest
corepack enable
pnpm install --frozen-lockfile
pnpm check
```

Useful commands:

| Command | Purpose |
|---|---|
| `pnpm dev` | Rebuild while source files change |
| `pnpm test` | Run tests |
| `pnpm docs` | Regenerate block documentation |
| `pnpm check:dist` | Verify committed build artifacts |
| `pnpm pack:check` | Inspect the npm package |
| `pnpm release:check` | Dry-run the release |

## Release

1. Update `CHANGELOG.md` when present.
2. Update the version in `package.json`.
3. Run `pnpm check` and the repository release checks.
4. Merge the release PR.
5. Create tag `v<version>` on the verified commit.
6. Publish the same version to npm when applicable.
7. Verify GitHub Release, npm tarball, GitHub Pages, `docsURI`, block icon, and CDN artifacts.

The release consistency check should verify every exact-version README and CDN
example, and should ensure that `docsURI` still resolves to the English Pages
site and `blockIconURI` remains a `data:image/svg+xml;base64,...` URI.

## License

[Mozilla Public License 2.0](LICENSE) (SPDX: `MPL-2.0`).

Third-party components, when present, are listed in
[`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).

## Required Pages and block documentation

Repositories derived from this template must enable an unset Pages site through
the GitHub API (`POST /repos/{owner}/{repo}/pages`, `{"build_type":"workflow"}`),
prepare and publish documentation covering every registered block, and point
`getInfo().docsURI` at it. Include stable `#block-<opcode>` links for each block.
Verify the actual published URL, content, links, and deployment commit; Pages
configuration alone is insufficient. Perform remote changes only within explicit
authorization. See [the required procedure](docs/github-pages-setup.ja.md).

Before the first release, work through the template's
[checklist for a new extension](https://github.com/kubohiroya/turbowarp-extension-template#checklist-for-a-new-extension)
and delete this section together with the other template notes above.

## Declaring resource use

Before publishing, review `package.json` → `turbowarpExtension.resourceDeclaration`. This greeting template declares an empty resource list. Replace it when adding camera, microphone, network, Bluetooth, USB, persistent browser storage, selected-file access or audio output. Declare shared/indirect use too. State conditional paths, purposes and network data direction/content in English and Japanese. Keep companion app and CLI behaviour separate. Do not leave `resources: []` after adding resource use. Validate with `readPackageResourceDeclaration` from `@kubohiroya/turbowarp-extension-manifest/resources` (0.6.0 or later). The same declaration is displayed in the Plus dashboard, add screen and project-open confirmation; it does not grant browser permissions. See [the contract](https://github.com/kubohiroya/turbowarp-extension-manifest#resource-declarations).
