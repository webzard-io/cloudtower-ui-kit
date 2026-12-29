#!/usr/bin/env node
const fs = require("node:fs");
const path = require("node:path");
const scenarios = require("./component-scenarios.cjs");
const baseline = require("./dark-audit-baseline.json");
const publicComponents = require("./public-components.cjs");

function collectReportFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectReportFiles(full, out);
    else if (entry.isFile() && entry.name === "dark-audit.json") out.push(full);
  }
  return out;
}

function pct(numerator, denominator) {
  if (!denominator) return "0.0%";
  return `${((numerator / denominator) * 100).toFixed(1)}%`;
}

function buildSummary({
  resultsDir = path.resolve(__dirname, "../../test-results"),
  allPublic = publicComponents(),
  scenarioMap = scenarios,
  baselineMap = baseline,
} = {}) {
  const reportFiles = collectReportFiles(resultsDir);
  const reportsById = new Map();
  for (const file of reportFiles) {
    try {
      const data = JSON.parse(fs.readFileSync(file, "utf8"));
      if (data && typeof data.id === "string") reportsById.set(data.id, data);
    } catch {
      // Ignore malformed/partial files
    }
  }

  const publicSet = new Set(allPublic);
  const topLevelPublic = allPublic.filter((name) => !name.includes("."));
  const registeredIds = Object.keys(scenarioMap);

  const registeredComponents = new Set();
  for (const scenario of Object.values(scenarioMap)) {
    for (const name of Object.keys(scenario.targets || {})) {
      if (publicSet.has(name)) registeredComponents.add(name);
    }
    for (const name of Object.keys(scenario.empty || {})) {
      if (publicSet.has(name)) registeredComponents.add(name);
    }
  }

  const executedComponents = new Set();
  let totalTexts = 0;
  let totalSurfaces = 0;
  let totalUnresolved = 0;
  let totalIssues = 0;
  let totalAdded = 0;
  const issuesByKind = { contrast: 0, white: 0, transparent: 0 };
  const storiesWithIssues = [];
  const storiesWithAdded = [];

  for (const [id, report] of reportsById.entries()) {
    for (const name of [...(report.targets || []), ...(report.empty || [])]) {
      if (publicSet.has(name)) executedComponents.add(name);
    }
    totalTexts += Number(report.texts || 0);
    totalSurfaces += Number(report.surfaces || 0);
    totalUnresolved += Array.isArray(report.unresolved) ? report.unresolved.length : 0;

    const issues = Array.isArray(report.issues) ? report.issues : [];
    const added = Array.isArray(report.added) ? report.added : [];
    totalIssues += issues.length;
    totalAdded += added.length;

    for (const issue of issues) {
      if (issue && Object.prototype.hasOwnProperty.call(issuesByKind, issue.kind)) {
        issuesByKind[issue.kind] += 1;
      }
    }
    if (issues.length > 0) {
      storiesWithIssues.push({ id, issueCount: issues.length, addedCount: added.length });
    }
    if (added.length > 0) {
      storiesWithAdded.push({
        id,
        addedCount: added.length,
        samples: added.slice(0, 5).map((item) => ({
          kind: item.kind,
          label: item.label,
          text: item.text || "",
          ratio: item.ratio ?? null,
          luma: item.luma ?? null,
        })),
      });
    }
  }

  const executedTopLevel = topLevelPublic.filter((name) => executedComponents.has(name));
  const missingStories = registeredIds.filter((id) => !reportsById.has(id));
  const baselineStories = Object.keys(baselineMap || {}).length;
  const baselineEntries = Object.values(baselineMap || {}).reduce(
    (sum, counts) =>
      sum +
      Object.values(counts || {}).reduce((inner, value) => inner + Number(value || 0), 0),
    0,
  );

  return {
    stories: {
      executed: reportsById.size,
      registered: registeredIds.length,
      rate: pct(reportsById.size, registeredIds.length),
      missing: missingStories,
    },
    components: {
      executed: executedComponents.size,
      registered: registeredComponents.size,
      totalPublic: allPublic.length,
      rate: pct(executedComponents.size, allPublic.length),
      executedTopLevel: executedTopLevel.length,
      totalTopLevel: topLevelPublic.length,
      topLevelRate: pct(executedTopLevel.length, topLevelPublic.length),
    },
    samples: {
      texts: totalTexts,
      surfaces: totalSurfaces,
      unresolved: totalUnresolved,
    },
    findings: {
      totalIssues,
      storiesWithIssues: storiesWithIssues.length,
      issuesByKind,
      baselineStories,
      baselineEntries,
      totalAdded,
      storiesWithAdded,
    },
  };
}

function formatMarkdown(summary) {
  const { stories, components, samples, findings } = summary;
  const statusBadge =
    findings.totalAdded > 0
      ? `❌ 新增暗色问题 **${findings.totalAdded}** 处`
      : stories.missing.length > 0
        ? `⚠️ 存在 **${stories.missing.length}** 个未执行 Story`
        : "✅ 无新增暗色回归问题";

  const lines = [
    "## Eagle 暗色主题组件覆盖率与巡检汇总",
    "",
    `- 状态：${statusBadge}`,
    "",
    "| 指标 | 数值 | 覆盖率 / 说明 |",
    "|---|---:|---|",
    `| 公开组件（含子组件） | ${components.executed} / ${components.totalPublic} | **${components.rate}**（已登记 ${components.registered}） |`,
    `| 一级公开组件 | ${components.executedTopLevel} / ${components.totalTopLevel} | **${components.topLevelRate}** |`,
    `| 暗色巡检 Story | ${stories.executed} / ${stories.registered} | **${stories.rate}** |`,
    `| 实际扫描可见文字节点 | ${samples.texts} | 对比度自动检测 |`,
    `| 实际扫描背景区域 | ${samples.surfaces} | 异常白块与透明浮层检测 |`,
    `| 无法可靠取色区域（unresolved） | ${samples.unresolved} | 图片 / 渐变背景 |`,
    `| 存量基线命中 | ${findings.totalIssues}（${findings.storiesWithIssues} 个 Story） | 对比度 ${findings.issuesByKind.contrast} · 白块 ${findings.issuesByKind.white} · 透明浮层 ${findings.issuesByKind.transparent}（基线登记 ${findings.baselineEntries} 项 / ${findings.baselineStories} Story） |`,
    `| **本次新增回归** | **${findings.totalAdded}** | 阻断 CI |`,
  ];

  if (findings.storiesWithAdded.length > 0) {
    lines.push("", "### 新增暗色回归明细", "");
    for (const story of findings.storiesWithAdded) {
      lines.push(`- \`${story.id}\`（+${story.addedCount}）`);
      for (const sample of story.samples) {
        const detail =
          sample.ratio !== null
            ? `contrast=${sample.ratio}`
            : sample.luma !== null
              ? `luma=${sample.luma}`
              : "";
        lines.push(
          `  - [${sample.kind}/${sample.label}] ${sample.text ? `「${sample.text}」` : "(surface)"} ${detail}`.trimEnd(),
        );
      }
    }
  }

  if (stories.missing.length > 0) {
    lines.push(
      "",
      `### 未执行的已登记 Story（${stories.missing.length}）`,
      "",
      stories.missing.slice(0, 20).map((id) => `- \`${id}\``).join("\n"),
    );
  }

  lines.push("");
  return lines.join("\n");
}

function main() {
  const resultsDir = path.resolve(
    process.argv[2] || path.resolve(__dirname, "../../test-results"),
  );
  const summary = buildSummary({ resultsDir });
  const markdown = formatMarkdown(summary);

  fs.mkdirSync(resultsDir, { recursive: true });
  fs.writeFileSync(
    path.join(resultsDir, "dark-audit-summary.json"),
    JSON.stringify(summary, null, 2),
  );
  fs.writeFileSync(path.join(resultsDir, "dark-audit-summary.md"), markdown);

  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${markdown}\n`);
  }

  console.log(markdown);
}

if (require.main === module) {
  main();
}

module.exports = { buildSummary, formatMarkdown };
