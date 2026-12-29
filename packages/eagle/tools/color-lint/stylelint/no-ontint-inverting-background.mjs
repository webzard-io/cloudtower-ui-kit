import stylelint from 'stylelint';

export const ruleName = 'cloudtower/no-ontint-inverting-background';

export const messages = stylelint.utils.ruleMessages(ruleName, {
  sameBlock: (token) =>
    `Fixed-white text token var(--text-neutral-ontint) cannot be paired with theme-inverting or light neutral background ${token}. Use var(--fill-neutral-tooltip) for fixed dark surfaces.`,
  ancestorBlock: (token, line) =>
    `Fixed-white text token var(--text-neutral-ontint) inherits dark-inverting ancestor background ${token} (line ${line}). Use var(--fill-neutral-tooltip) for fixed dark surfaces.`,
});

export const meta = {
  url: 'https://jira.smartx.com/browse/TOWER-26820',
};

// Dark in light mode, flips light in dark mode -> breaks --text-neutral-ontint contrast in dark mode.
const DARK_INVERTING_BG_TOKENS = new Set([
  '--fill-neutral-opaque-6',
  '--fill-neutral-opaque-7',
  '--fill-neutral-opaque-8',
  '--fill-neutral-trans-7',
  '--fill-neutral-trans-8',
  '--fill-neutral-indicator',
]);

// Light in light mode -> breaks --text-neutral-ontint contrast in light mode (and not a fixed dark surface).
const LIGHT_NEUTRAL_BG_TOKENS = new Set([
  '--fill-neutral-white',
  '--fill-neutral-lightwhite',
  '--fill-neutral-opaque-1',
  '--fill-neutral-opaque-2',
  '--fill-neutral-opaque-3',
  '--fill-neutral-opaque-4',
  '--fill-neutral-opaque-5',
  '--fill-neutral-trans-1',
  '--fill-neutral-trans-2',
  '--fill-neutral-trans-3',
  '--fill-neutral-trans-4',
  '--fill-neutral-trans-5',
  '--fill-neutral-capsule',
  '--fill-neutral-capsulehover',
]);

const FIXED_DARK_NEUTRAL_BG_TOKENS = new Set(['--fill-neutral-tooltip']);

function isTextToken(token) {
  return token.startsWith('--text-');
}

function isDarkInvertingBgToken(token) {
  return isTextToken(token) || DARK_INVERTING_BG_TOKENS.has(token);
}

function isUnsafeOntintBgToken(token) {
  if (FIXED_DARK_NEUTRAL_BG_TOKENS.has(token)) return false;
  return isDarkInvertingBgToken(token) || LIGHT_NEUTRAL_BG_TOKENS.has(token);
}

function isBgProp(prop) {
  const lower = prop.toLowerCase();
  return lower === 'background' || lower === 'background-color' || lower === 'background-image';
}

function extractVarTokens(value) {
  const tokens = [];
  const re = /var\(\s*(--[a-zA-Z0-9_-]+)/g;
  let match;
  while ((match = re.exec(value)) !== null) {
    tokens.push(match[1]);
  }
  return tokens;
}

function findBadBgTokens(value, predicate) {
  const tokens = extractVarTokens(value);
  if (tokens.length === 0) return [];
  const hasFixedDarkMixBase =
    /color-mix\s*\(/i.test(value) &&
    tokens.some((token) => FIXED_DARK_NEUTRAL_BG_TOKENS.has(token));
  return tokens.filter((token) => {
    if (hasFixedDarkMixBase && token === '--text-neutral-ontint') return false;
    return predicate(token);
  });
}

const ruleFunction = (primary) => {
  return (root, result) => {
    const validOptions = stylelint.utils.validateOptions(result, ruleName, {
      actual: primary,
      possible: [true, false],
    });
    if (!validOptions || !primary) return;

    const visitContainer = (container, inheritedBg) => {
      const bgDecls = [];
      const ontintDecls = [];
      const childContainers = [];

      for (const child of container.nodes || []) {
        if (child.type === 'decl') {
          const prop = child.prop.toLowerCase();
          if (isBgProp(prop)) {
            bgDecls.push(child);
          } else if (
            prop === 'color' &&
            extractVarTokens(child.value).includes('--text-neutral-ontint')
          ) {
            ontintDecls.push(child);
          }
        } else if (child.type === 'rule' || child.type === 'atrule') {
          childContainers.push(child);
        }
      }

      const ownLastBg = bgDecls.length > 0 ? bgDecls[bgDecls.length - 1] : null;
      const effectiveBg = ownLastBg || inheritedBg;

      if (ontintDecls.length > 0 && bgDecls.length > 0) {
        const reported = new Set();
        for (const bgDecl of bgDecls) {
          for (const token of findBadBgTokens(bgDecl.value, isUnsafeOntintBgToken)) {
            const key = `${bgDecl.source?.start?.line ?? 0}:${token}`;
            if (reported.has(key)) continue;
            reported.add(key);
            stylelint.utils.report({
              result,
              ruleName,
              message: messages.sameBlock(token),
              node: bgDecl,
              word: token,
            });
          }
        }
      } else if (ontintDecls.length > 0 && !ownLastBg && inheritedBg) {
        const reported = new Set();
        const ancestorLine = inheritedBg.source?.start?.line ?? 0;
        for (const token of findBadBgTokens(inheritedBg.value, isDarkInvertingBgToken)) {
          if (reported.has(token)) continue;
          reported.add(token);
          stylelint.utils.report({
            result,
            ruleName,
            message: messages.ancestorBlock(token, ancestorLine),
            node: ontintDecls[0],
            word: '--text-neutral-ontint',
          });
        }
      }

      for (const child of childContainers) {
        visitContainer(child, effectiveBg);
      }
    };

    visitContainer(root, null);
  };
};

ruleFunction.ruleName = ruleName;
ruleFunction.messages = messages;
ruleFunction.meta = meta;

export default stylelint.createPlugin(ruleName, ruleFunction);
