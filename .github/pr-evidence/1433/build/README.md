# PR #1433 打包结果

日期：2026-12-02（Asia/Shanghai）。使用现有已验证构建产物执行 `npm pack --ignore-scripts`，没有发布到 npm registry。

| 产物 | 来源 | 包内版本 | 压缩包大小 |
| --- | --- | --- | --- |
| [eagle-pr1433-ddbe3da7-baseline.tgz](eagle-pr1433-ddbe3da7-baseline.tgz) | PR #1433 `ddbe3da7`，基线浅色 | 4110.0.10 | 2,135,516 B（2.04 MiB） |
| [eagle-pr1421-31b910e5-with-pr1433-compiler.tgz](eagle-pr1421-31b910e5-with-pr1433-compiler.tgz) | PR #1421 `31b910e5` 完整快照 + PR #1433 构建脚本，双主题集成样例 | 4110.0.6 | 2,154,328 B（2.05 MiB） |

两个包都包含 CJS / ESM / 类型声明、CSS 和所需静态资源。包内版本沿用各自源码，仅文件名区分评审产物。双主题样例保留 #1421 的 token、映射及组件调整，不代表 #1433 本身新增了这些内容。

已检查入口文件存在、四个 CSS 文件与本地构建结果字节一致、CSS 引用的本地资源齐全。临时集成快照因共享符号链接依赖，以 `--preserveSymlinks` 生成声明；基线包沿用已通过标准构建生成的声明。

## 样式体积

按当前项目 bundlewatch 同一实现 `gzip-size`（level=9）统计，KiB = 1024 B。两组来源包含其他 token / 组件差异，不能将总量差异全部归因于编译器。

| 文件 | 基线原始大小 | 基线 gzip | 双主题原始大小 | 双主题 gzip |
| --- | ---: | ---: | ---: | ---: |
| `dist/style.css` | 883,243 B | 101,532 B（99.15 KiB） | 1,113,255 B | 118,726 B（115.94 KiB） |
| `dist/components.css` | 285,238 B | 36,887 B（36.02 KiB） | 265,761 B | 36,109 B（35.26 KiB） |
| `dist/token.css` | 10,931 B | 2,684 B（2.62 KiB） | 23,685 B | 4,634 B（4.53 KiB） |
| `dist/font.css` | 2,848 B | 490 B（0.48 KiB） | 2,848 B | 490 B（0.48 KiB） |
| `src/styles/libs/antd.css` | 589,964 B | 64,015 B（62.51 KiB） | 836,313 B | 81,892 B（79.97 KiB） |

完整 `dist/style.css` 两者均低于 120 KiB gzip 上限。`src/styles/libs/antd.css` 仅作为构建中间结果统计，已合入包内 `dist/style.css`。

精确字节数与 SHA-256 / npm integrity 见 [build-results.json](build-results.json)，下载后可在本目录执行 `shasum -a 256 -c SHA256SUMS` 校验。
