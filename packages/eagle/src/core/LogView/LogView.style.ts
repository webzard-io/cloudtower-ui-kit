import { css, cx } from "@linaria/core";
import { styled } from "@linaria/react";
import { Typo } from "@src/core/Typo";
import { Color } from "@src/styles/token/color";

export const LogViewContainer = styled.div`
  background-color: var(--fill-neutral-tooltip);
  border-radius: 8px;
  width: 100%;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
  span.xterm-decoration-top,
  span[style*="background-color: rgb(254, 168, 25)"] {
    color: var(--fill-neutral-tooltip);
  }
  margin-bottom: 10px;
`;

export const LogViewInnerContaier = styled.div`
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 0;
  overflow: hidden;
`;

export const LogTerminal = styled.div`
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
  padding-left: 8px;
  border-radius: 8px;
  background-color: var(--fill-neutral-tooltip);
  font-family: "Roboto Mono", monospace;
  .xterm .xterm-viewport {
    overflow-y: auto;
    padding-right: 12px;
    border-radius: 8px;
    /* 设置滚动条样式 */
    &::-webkit-scrollbar {
      width: 8px; /* 滚动条的宽度 */
    }

    &::-webkit-scrollbar-track {
      background: var(--fill-neutral-tooltip); /* 滚动条轨道的背景色 */
      border-radius: 10px;
    }

    &::-webkit-scrollbar-thumb {
      background-color: var(--gray-gray-70); /* 滚动条的颜色 */
      border-radius: 10px; /* 滚动条的圆角 */
    }

    &::-webkit-scrollbar-thumb:hover {
      background-color: var(--fill-neutral-trans-8); /* 滚动条悬停时的颜色 */
    }
  }
  .xterm .xterm-selection {
    overflow: hidden;
  }
`;

export const CustomContentOverlay = styled.div`
  position: absolute;
  top: 45px; /* 搜索栏高度 */
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: var(--text-neutral-ontint);
  z-index: 10;
  padding: 20px;

  // Keep backdrop alpha separate from the overlay content.
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background-color: var(--fill-neutral-tooltip);
    opacity: 0.7;
  }
`;

export const SearchInputStyle = css`
  background-color: var(--fill-neutral-tooltip);
  border-radius: 8px 8px 0 0;
  .ant-input {
    background-color: var(--fill-neutral-tooltip);
    color: var(--text-neutral-ontint);
    border: none;
  }
  .ant-input-suffix .counter-text {
    color: var(--text-neutral-ontint);
  }
  /* Keep the dark toolbar surface; the shared InputStyle sets fill-neutral-white
     on .ant-input-affix-wrapper, so this selector must stay one step stronger. */
  &.ant-input-affix-wrapper.ant-input-affix-wrapper {
    background-color: var(--fill-neutral-tooltip);
    /* Match LogViewContainer's 8px radius so the search border follows the
       container corner instead of showing an inner 5px curve. */
    border-radius: 8px 8px 0 0;
    border-bottom-right-radius: 0px;
    border-bottom-left-radius: 0px;
  }
`;

export const LoadingOverlayStyle = cx(
  Typo.Label.l2_medium,
  css`
    position: absolute;
    inset: 0;
    z-index: 11;
    display: grid;
    place-items: center;
    padding: 20px;
    background-color: ${Color.fill.neutral.tooltip};
    color: color-mix(in srgb, ${Color.text.neutral.ontint} 60%, transparent);
    /* 保留页面的中文字体回退，避免 Inter 未加载时退回衬线字体。 */
    font-family: inherit;
  `,
);
