import React, { useRef } from "react";

// 使用跨 bundle 共享的全局计数器与独立前缀，避免宿主与微前端 Island（含新旧混部）产生 SVG ID 冲突。
const SVG_ID_COUNTER_KEY = Symbol.for(
  "@cloudtower/eagle/svg-unique-id-counter",
);
const SVG_ID_PREFIX = "___EAGLE_SVG_ID__";
const URL_REF_PATTERN = /url\(\s*(?:(['"])#([^'"\s]+)\1|#([^)'"\s]+))\s*\)/gi;

type CounterStore = Record<symbol, number | undefined>;
const fallbackStore: CounterStore = {};

const getCounterStore = (): CounterStore =>
  (typeof globalThis !== "undefined"
    ? globalThis
    : typeof window !== "undefined"
      ? window
      : fallbackStore) as unknown as CounterStore;

const nextSvgUniqueId = (): number => {
  const store = getCounterStore();
  const current = store[SVG_ID_COUNTER_KEY] ?? 0;
  store[SVG_ID_COUNTER_KEY] = current + 1;
  return current;
};

export const resetSvgUniqueIdCounter = (): void => {
  getCounterStore()[SVG_ID_COUNTER_KEY] = 0;
};

const replaceUrlRefs = (
  value: string,
  getHookedId: (originalId: string) => string,
): string => {
  if (!value.includes("#")) {
    return value;
  }
  return value.replace(
    URL_REF_PATTERN,
    (
      _match,
      quote: string | undefined,
      quotedId: string | undefined,
      unquotedId: string | undefined,
    ) => {
      const q = quote ?? "";
      return `url(${q}#${getHookedId(quotedId ?? unquotedId ?? "")}${q})`;
    },
  );
};

const rewriteSvgNode = (
  node: React.ReactNode,
  getHookedId: (originalId: string) => string,
): React.ReactNode => {
  if (Array.isArray(node)) {
    const next = node.map((item) => rewriteSvgNode(item, getHookedId));
    return next.some((item, index) => item !== node[index]) ? next : node;
  }
  if (!React.isValidElement(node)) {
    return node;
  }

  const elementProps = node.props as Record<string, unknown>;
  const nextProps: Record<string, unknown> = {};
  let propsChanged = false;

  for (const [key, value] of Object.entries(elementProps)) {
    if (key === "children") {
      continue;
    }

    if (key === "id" && typeof value === "string" && value) {
      nextProps.id = getHookedId(value);
      propsChanged = true;
    } else if (
      (key === "href" || key === "xlinkHref") &&
      typeof value === "string" &&
      value.startsWith("#") &&
      value.length > 1
    ) {
      nextProps[key] = `#${getHookedId(value.slice(1))}`;
      propsChanged = true;
    } else if (typeof value === "string") {
      const replaced = replaceUrlRefs(value, getHookedId);
      if (replaced !== value) {
        nextProps[key] = replaced;
        propsChanged = true;
      }
    } else if (key === "style" && value && typeof value === "object") {
      const styleObj = value as Record<string, unknown>;
      let styleChanged = false;
      const nextStyle: Record<string, unknown> = { ...styleObj };
      for (const [styleKey, styleVal] of Object.entries(styleObj)) {
        if (typeof styleVal === "string") {
          const replaced = replaceUrlRefs(styleVal, getHookedId);
          if (replaced !== styleVal) {
            nextStyle[styleKey] = replaced;
            styleChanged = true;
          }
        }
      }
      if (styleChanged) {
        nextProps.style = nextStyle;
        propsChanged = true;
      }
    }
  }

  const hasChildren = elementProps.children !== undefined;
  const nextChildren = hasChildren
    ? rewriteSvgNode(elementProps.children as React.ReactNode, getHookedId)
    : undefined;
  const childrenChanged = hasChildren && nextChildren !== elementProps.children;

  if (!propsChanged && !childrenChanged) {
    return node;
  }
  if (!hasChildren) {
    return React.cloneElement(node, nextProps);
  }
  return Array.isArray(nextChildren)
    ? React.cloneElement(node, nextProps, ...nextChildren)
    : React.cloneElement(node, nextProps, nextChildren);
};

export const SvgUniqueId: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  const svgIdRef = useRef<number | null>(null);
  const localIdsMapRef = useRef<Map<string, number> | null>(null);

  const getHookedId = (originalId: string): string => {
    if (svgIdRef.current === null) {
      svgIdRef.current = nextSvgUniqueId();
    }
    if (localIdsMapRef.current === null) {
      localIdsMapRef.current = new Map();
    }
    const localIdsMap = localIdsMapRef.current;
    let localId = localIdsMap.get(originalId);
    if (localId === undefined) {
      localId = localIdsMap.size;
      localIdsMap.set(originalId, localId);
    }
    return `${SVG_ID_PREFIX}${svgIdRef.current}__${localId}___`;
  };

  return <>{rewriteSvgNode(children, getHookedId)}</>;
};
