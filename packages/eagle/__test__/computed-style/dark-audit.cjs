const { contrastRatio } = require("./contrast.cjs");

// Runs inside the Storybook iframe. Include body portals and scrollable content.
function collectPaints() {
  const canvas = document
    .createElement("canvas")
    .getContext("2d", { willReadFrequently: true });
  const colors = new Map();
  function rgba(css) {
    if (!colors.has(css)) {
      canvas.clearRect(0, 0, 1, 1);
      canvas.fillStyle = css;
      canvas.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = canvas.getImageData(0, 0, 1, 1).data;
      colors.set(css, [r, g, b, a / 255]);
    }
    return colors.get(css);
  }
  // Composite a foreground pixel and a background pixel independently.
  // Group opacity is applied after painting each element's own background.
  function over([r, g, b, a], back) {
    const alpha = a + (1 - a) * back[3];
    if (!alpha) return [0, 0, 0, 0];
    return [
      ...[r, g, b].map((v, i) => (v * a + back[i] * back[3] * (1 - a)) / alpha),
      alpha,
    ];
  }
  function pixel(node, color) {
    for (let el = node; el; el = el.parentElement) {
      const style = getComputedStyle(el);
      if (color[3] < 1 && style.backgroundImage !== "none") return null;
      color = over(color, rgba(style.backgroundColor));
      if (el.classList.contains("xterm-screen")) {
        const viewport = el.parentElement.querySelector(".xterm-viewport");
        if (viewport)
          color = over(color, rgba(getComputedStyle(viewport).backgroundColor));
      }
      color[3] *= Number(style.opacity);
    }
    return over(color, [255, 255, 255, 1]).slice(0, 3);
  }
  // Portal content must paint a surface before reaching the page canvas.
  // Ordinary transparent descendants are measured against their ancestors.
  function unpaintedPortal(el) {
    if (
      el.closest("#storybook-root") ||
      !el.matches(
        ".ant-modal-content,.ant-tooltip-inner,.ant-popover-inner,.ant-select-dropdown,.ant-dropdown-menu,.ant-drawer-content," +
          ".antd5-modal-content,.antd5-tooltip-inner,.antd5-popover-inner,.antd5-select-dropdown,.antd5-dropdown-menu,.antd5-drawer-content",
      )
    )
      return false;
    for (
      let node = el;
      node && node !== document.body;
      node = node.parentElement
    ) {
      const style = getComputedStyle(node);
      if (
        style.backgroundImage !== "none" ||
        rgba(style.backgroundColor)[3] > 0
      )
        return false;
    }
    return true;
  }

  const paints = [];
  const roots = [...document.body.children].filter(
    (el) =>
      el.id === "storybook-root" ||
      (!el.id.startsWith("storybook-") &&
        !el.matches(
          "script,style,.sb-preparing-story,.sb-errordisplay,.sb-nopreview",
        )),
  );
  for (const root of roots)
    for (const el of [root, ...root.querySelectorAll("*")]) {
      if (
        !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })
      )
        continue;
      const { width, height } = el.getBoundingClientRect();
      if (width <= 1 || height <= 1) continue;
      const style = getComputedStyle(el);
      const surface =
        width >= 40 &&
        height >= 20 &&
        width * height >= 2000 &&
        rgba(style.backgroundColor)[3] > 0;
      const input = el.matches(
        "input:not([type=hidden],[type=radio],[type=checkbox],[type=file],[type=range],[type=color]),textarea",
      );
      const text = input
        ? el.value || el.placeholder
        : [...el.childNodes]
            .filter((n) => n.nodeType === Node.TEXT_NODE)
            .map((n) => n.data.trim())
            .join("")
            .trim();
      const transparent = unpaintedPortal(el);
      if (!surface && !text && !transparent) continue;
      const bg = pixel(el, [0, 0, 0, 0]);
      const label =
        el.closest("[data-style-id]")?.dataset.styleId ||
        (root.id === "storybook-root" ? "story" : "portal");
      const sample = {
        label,
        tag: el.localName,
        bg,
        surface,
        transparent,
        text: text?.slice(0, 50),
      };
      if (text) {
        const font =
          input && !el.value ? getComputedStyle(el, "::placeholder") : style;
        const size = parseFloat(font.fontSize);
        sample.min =
          size >= 24 || (size >= 18.667 && Number(font.fontWeight) >= 700)
            ? 3
            : 4.5;
        sample.fg = pixel(
          el,
          rgba(el instanceof SVGElement ? font.fill : font.color),
        );
      }
      paints.push(sample);
    }
  return paints;
}

function findings(paints) {
  const issues = [];
  for (const p of paints) {
    if (p.transparent) issues.push({ ...p, kind: "transparent" });
    if (!p.bg) continue;
    const [r, g, b] = p.bg;
    const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    if (p.surface && luma >= 230 && Math.max(...p.bg) - Math.min(...p.bg) <= 30)
      issues.push({ ...p, kind: "white" });
    if (p.fg) {
      const ratio = contrastRatio(`rgb(${p.fg.join(",")})`, p.bg);
      if (ratio < p.min) issues.push({ ...p, kind: "contrast", ratio });
    }
  }
  return issues;
}

// Limit the baseline to the same story, component/portal, element, colors
// and number of occurrences. A different color pair must be reviewed.
function signature({ kind, label, tag, bg, fg, min }) {
  const hex = (rgb) =>
    "#" + rgb.map((c) => Math.round(c).toString(16).padStart(2, "0")).join("");
  const paint =
    kind === "transparent"
      ? "no fill"
      : kind === "white"
        ? hex(bg)
        : `${hex(fg)} on ${hex(bg)} < ${min}`;
  return `${label} ${tag} ${kind} ${paint}`;
}
function regressions(issues, baseline) {
  const remaining = { ...baseline };
  return issues.filter((issue) => {
    const key = signature(issue);
    if (!remaining[key]) return true;
    remaining[key]--;
    return false;
  });
}
module.exports = { collectPaints, findings, signature, regressions };
