import { css } from "@linaria/core";
import { Antd5PrefixCls } from "@src/utils";
import { Segmented as AntdSegmented } from "antd5";
import classNames from "classnames";
import React from "react";

import { ISegmentedControlProps } from "./segmentControl.type";

const Segment = css`
  .${Antd5PrefixCls}-segmented-item:not(:last-child) {
    margin-right: 2px;
  }

  /* Icon options are rendered as an inline SVG next to the text baseline;
     center both the label and its icon vertically inside the segment pill. */
  .${Antd5PrefixCls}-segmented-item-label {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .${Antd5PrefixCls}-segmented-item-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
`;

const SmallSegment = css`
  &.${Antd5PrefixCls}-segmented-sm .${Antd5PrefixCls}-segmented-item-label {
    padding-left: 8px;
    padding-right: 8px;
    font-size: 12px;
  }

  &.${Antd5PrefixCls}-segmented-sm .${Antd5PrefixCls}-segmented-item-selected {
    border-radius: 4px;
  }

  &.${Antd5PrefixCls}-segmented
    .${Antd5PrefixCls}-segmented-item:hover:not(.${Antd5PrefixCls}-segmented-item-selected):not(
      .${Antd5PrefixCls}-segmented-item-disabled
    ) {
    border-radius: 4px;
  }
`;

const MediumSegment = css`
  .${Antd5PrefixCls}-segmented-item-label {
    padding-left: 12px;
    padding-right: 12px;
  }
`;

const ColorSegment = css`
  background-color: var(--fill-neutral-trans-2);
  &.${Antd5PrefixCls}-segmented
    .${Antd5PrefixCls}-segmented-item:hover:not(.${Antd5PrefixCls}-segmented-item-selected):not(
      .${Antd5PrefixCls}-segmented-item-disabled
    ) {
    background-color: var(--fill-neutral-lightwhite);
    color: var(--text-neutral-secondary);
  }
  // on animate remove hover bg color
  &.${Antd5PrefixCls}-segmented
    .${Antd5PrefixCls}-segmented-thumb
    ~ .${Antd5PrefixCls}-segmented-item:hover:not(.${Antd5PrefixCls}-segmented-item-selected):not(
      .${Antd5PrefixCls}-segmented-item-disabled
    ) {
    background-color: transparent;
  }
  // remove after's bg color
  &.${Antd5PrefixCls}-segmented
    .${Antd5PrefixCls}-segmented-item:hover:not(.${Antd5PrefixCls}-segmented-item-selected):not(
      .${Antd5PrefixCls}-segmented-item-disabled
    )::after {
    background-color: transparent;
  }
`;

// Style Guide 2026-12-17 dark remap: fill-neutral-white and
// pagebackground-primary are the same value in dark, so the selected pill
// needs an explicit lighter surface instead of relying on the light token.
// Keep the :root prefix: tower's unifiedPrefixer only recognises :root-led
// theme selectors and would turn :where(:root...) into a non-matching
// `.global-scope :where(...)` selector.
const DarkColorSegment = css`
  :root[data-theme="dark"] & {
    background-color: var(--fill-neutral-opaque-2);
    box-shadow: inset 0 0 0 1px var(--stroke-neutral-trans-2);
  }

  :root[data-theme="dark"] &.${Antd5PrefixCls}-segmented
    .${Antd5PrefixCls}-segmented-item:not(.${Antd5PrefixCls}-segmented-item-disabled) {
    color: var(--text-neutral-tertiary);
    opacity: 1;
  }

  // Page-level overrides may pin the label colour/opacity for the light design;
  // let the segment state drive both in dark mode.
  :root[data-theme="dark"] &.${Antd5PrefixCls}-segmented
    :where(
      .${Antd5PrefixCls}-segmented-item:not(.${Antd5PrefixCls}-segmented-item-disabled)
    )
    .${Antd5PrefixCls}-segmented-item-label {
    color: inherit;
    opacity: 1;
  }

  :root[data-theme="dark"] &.${Antd5PrefixCls}-segmented
    .${Antd5PrefixCls}-segmented-item.${Antd5PrefixCls}-segmented-item-selected:not(
      .${Antd5PrefixCls}-segmented-item-disabled
    ) {
    background-color: var(--fill-neutral-opaque-5);
    box-shadow: 0 1px 2px var(--dim-undermenu);
    color: var(--text-neutral-primary);
  }

  :root[data-theme="dark"] &.${Antd5PrefixCls}-segmented .${Antd5PrefixCls}-segmented-thumb {
    background-color: var(--fill-neutral-opaque-5);
    box-shadow: 0 1px 2px var(--dim-undermenu);
  }

  :root[data-theme="dark"] &.${Antd5PrefixCls}-segmented
    .${Antd5PrefixCls}-segmented-item:hover:not(.${Antd5PrefixCls}-segmented-item-selected):not(
      .${Antd5PrefixCls}-segmented-item-disabled
    ) {
    background-color: var(--fill-neutral-opaque-3);
    color: var(--text-neutral-secondary);
  }

  :root[data-theme="dark"] &.${Antd5PrefixCls}-segmented
    .${Antd5PrefixCls}-segmented-thumb
    ~ .${Antd5PrefixCls}-segmented-item:hover:not(.${Antd5PrefixCls}-segmented-item-selected):not(
      .${Antd5PrefixCls}-segmented-item-disabled
    ) {
    background-color: transparent;
  }
`;

const SegmentControl = (props: ISegmentedControlProps) => {
  const { size = "middle", className } = props;

  return (
    <AntdSegmented
      className={classNames(
        className,
        {
          [SmallSegment]: size === "small",
          [MediumSegment]: size === "middle",
        },
        Segment,
        ColorSegment,
        DarkColorSegment,
      )}
      size={size}
      prefixCls={`${Antd5PrefixCls}-segmented`}
      {...props}
    />
  );
};

export default SegmentControl;

export * from "./segmentControl.type";
