const { diffArrays } = require("diff");
const postcss = require("postcss");
const selectorParser = require("postcss-selector-parser");

function themeRoot(name, names) {
  return name === "light"
    ? `:root${names
        .filter((value) => value !== "light")
        .map((value) => `:not([data-theme="${value}"])`)
        .join("")}`
    : `:root[data-theme="${name}"]`;
}

function scopeSelectors(selector, name, names, rootDefault) {
  const condition = themeRoot(name, names);
  return selectorParser((root) => {
    root.nodes.slice().forEach((item) => {
      const first = item.first;
      const isDocumentSelector =
        first &&
        ((first.type === "tag" && /^(html|body)$/.test(first.value)) ||
          (first.type === "pseudo" && first.value === ":root"));
      const targetsRoot =
        isDocumentSelector &&
        first.value !== "body" &&
        !item.nodes.some((node) => node.type === "combinator");
      if (targetsRoot && item.nodes.length === 1) {
        if (name === "light" && !rootDefault) {
          // 浅色根默认值必须先与暗色声明配对校验，不能作为单边规则泄漏。
          throw new Error(
            `Light-only root declarations cannot be scoped safely: ${selector}`,
          );
        }
        // 根节点沿用 token.css：浅色默认值，再由显式主题覆盖。
        item.replaceWith(
          selectorParser().astSync(name === "light" ? ":root" : condition)
            .first,
        );
        return;
      }
      if (
        isDocumentSelector &&
        item.nodes[1]?.type === "combinator" &&
        item.nodes[1].value.trim() === ""
      ) {
        item.nodes[1].remove();
        first.remove();
      }
      // 主题条件绑定目标元素，避免 Island 前缀把 :root 变成后代节点。
      const guard = selectorParser().astSync(
        `:where(${condition}${targetsRoot ? "" : " *"})`,
      ).first.first;
      const pseudoElement = item.nodes.find(
        (node) =>
          node.type === "pseudo" &&
          /^(::|:(before|after|first-line|first-letter)$)/.test(node.value),
      );
      if (pseudoElement) item.insertBefore(pseudoElement, guard);
      else item.append(guard);
    });
  }).processSync(selector);
}

function scopeNode(node, name, names, rootDefault = false) {
  const clone = node.clone();
  const scopeRule = (rule) => {
    if (rule.parent?.type === "atrule" && /keyframes$/.test(rule.parent.name))
      return;
    rule.selector = scopeSelectors(rule.selector, name, names, rootDefault);
  };
  if (clone.type === "rule") scopeRule(clone);
  else if (clone.nodes && !/keyframes$/.test(clone.name))
    clone.walkRules(scopeRule);
  return clone;
}

function scopeTheme(css, name, names = ["light"]) {
  if (name === "light" && names.every((value) => value === "light")) return css;
  const root = postcss.parse(css);
  return postcss
    .root({ nodes: root.nodes.map((node) => scopeNode(node, name, names)) })
    .toString();
}

function nodeKey(node) {
  if (node.type === "rule")
    return `rule:${node.selector.replace(/\s+/g, " ").trim()}`;
  if (node.type === "atrule" && node.nodes && !/keyframes$/.test(node.name)) {
    return `at:${node.name}:${node.params}`;
  }
  if (node.type === "decl")
    return `${node.prop}:${node.value}:${Boolean(node.important)}`;
  return node.toString();
}

function mergeNodes(light, dark, names, parentRule, rootDefault = false) {
  const nodes = [];
  let lightIndex = 0;
  let darkIndex = 0;
  // 对齐两套声明的顺序，保留共享规则及简写属性原有的层叠关系。
  const parts = diffArrays(light, dark, {
    comparator: (a, b) => nodeKey(a) === nodeKey(b),
  });
  for (let partIndex = 0; partIndex < parts.length; partIndex++) {
    const part = parts[partIndex];
    const next = parts[partIndex + 1];
    const canUseLightDefault =
      parentRule &&
      part.removed &&
      next?.added &&
      !parentRule.selectors.some((selector) =>
        /^(html|body|:root)(?=[\s.:#[]|$)/.test(selector),
      ) &&
      part.count === next.count &&
      part.value.every((decl, index) => {
        const other = next.value[index];
        return (
          decl.type === "decl" &&
          other.type === "decl" &&
          decl.prop === other.prop &&
          (!decl.important || other.important)
        );
      });
    if (canUseLightDefault) {
      // 暗色紧随其后覆盖同一组属性，浅色可直接作为默认值以减少选择器体积。
      nodes.push(
        parentRule.clone({ nodes: part.value.map((node) => node.clone()) }),
      );
      nodes.push(
        scopeNode(
          parentRule.clone({ nodes: next.value.map((node) => node.clone()) }),
          "dark",
          names,
        ),
      );
      lightIndex += part.count;
      darkIndex += next.count;
      partIndex++;
      continue;
    }
    if (part.added || part.removed) {
      const theme = part.added ? "dark" : "light";
      if (parentRule) {
        const rule = parentRule.clone({
          nodes: part.value.map((node) => node.clone()),
        });
        nodes.push(scopeNode(rule, theme, names, rootDefault));
      } else {
        nodes.push(...part.value.map((node) => scopeNode(node, theme, names)));
      }
      if (part.added) darkIndex += part.count;
      else lightIndex += part.count;
      continue;
    }
    if (parentRule) {
      nodes.push(
        parentRule.clone({ nodes: part.value.map((node) => node.clone()) }),
      );
      lightIndex += part.count;
      darkIndex += part.count;
      continue;
    }
    for (let index = 0; index < part.count; index++) {
      const a = light[lightIndex++];
      const b = dark[darkIndex++];
      if (a.type === "rule") {
        const rootRule = a.selectors.some((selector) =>
          /^(html|:root)$/.test(selector.trim()),
        );
        if (rootRule) {
          const properties = (rule) =>
            rule.nodes
              .filter((node) => node.type === "decl")
              .map((node) => `${node.prop}:${Boolean(node.important)}`)
              .join(";");
          if (properties(a) !== properties(b)) {
            throw new Error(
              `Root theme declarations must have matching properties and importance: ${a.selector}`,
            );
          }
        }
        nodes.push(...mergeNodes(a.nodes, b.nodes, names, a, rootRule));
      } else if (a.type === "atrule" && a.nodes && !/keyframes$/.test(a.name)) {
        nodes.push(a.clone({ nodes: mergeNodes(a.nodes, b.nodes, names) }));
      } else {
        nodes.push(a.clone());
      }
    }
  }
  return nodes;
}

function mergeScopedThemes(themes) {
  const names = Object.keys(themes);
  if (
    names.length !== 2 ||
    !names.includes("light") ||
    !names.includes("dark")
  ) {
    return names
      .map((name) => scopeTheme(themes[name], name, names))
      .join("\n");
  }
  return postcss
    .root({
      nodes: mergeNodes(
        postcss.parse(themes.light).nodes,
        postcss.parse(themes.dark).nodes,
        names,
      ),
    })
    .toString();
}

module.exports = { scopeTheme, mergeScopedThemes };
