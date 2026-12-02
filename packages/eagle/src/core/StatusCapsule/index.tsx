import { Loading8GradientBlueIcon } from "@cloudtower/icons-react";
import { css } from "@linaria/core";
import { styled } from "@linaria/react";
import Icon from "@src/core/Icon";
import { Typo } from "@src/core/Typo";
import { Color } from "@src/styles/token/color";
import { Tag as AntdTag } from "antd";
import cs from "classnames";
import React from "react";

import {
  StatusCapsuleColor,
  StatusCapsuleComponentType,
} from "./statusCapsule.type";

export const StatusPresetColors: StatusCapsuleColor[] = [
  "blue",
  "red",
  "yellow",
  "green",
  "gray",
];

const StatusCapsuleStyle = css`
  $prefix: ui-kit-status-capsule;
  margin: 0;
  border-radius: 20px;
  padding: 2px 10px;
  height: 22px;

  &.ant-tag.#{$prefix}.off-white {
    background-color: var(--fill-neutral-trans-1) !important;
    &.tag-hover:hover,
    &.__pseudo-states-hover {
      background-color: var(--fill-neutral-trans-2) !important;
    }
  }
  &.ant-tag.#{$prefix} {
    color: var(--text-neutral-primary);
    .#{$prefix}-icon {
      margin-right: 6px;
    }
    .#{$prefix}-number {
      margin-left: 8px;
      color: ${Color.text.neutral.tertiary};
    }
    &.ant-tag-blue {
      background-color: var(--fill-outstanding-capsule);
      .#{$prefix}-icon {
        background-color: var(--fill-outstanding-indicator);
      }
      &.tag-hover:hover,
      &.__pseudo-states-hover {
        background-color: var(--fill-outstanding-capsulehover);
      }
    }
    &.ant-tag-red {
      background-color: var(--fill-serious-capsule);
      .#{$prefix}-icon {
        background-color: var(--fill-serious-indicator);
      }
      &.tag-hover:hover,
      &.__pseudo-states-hover {
        background-color: var(--fill-serious-capsulehover);
      }
    }
    &.ant-tag-yellow {
      background-color: var(--fill-notice-capsule);
      .#{$prefix}-icon {
        background-color: var(--fill-notice-indicator);
      }
      &.tag-hover:hover,
      &.__pseudo-states-hover {
        background-color: var(--fill-notice-capsulehover);
      }
    }
    &.ant-tag-green {
      background-color: var(--fill-positive-capsule);
      .#{$prefix}-icon {
        background-color: var(--fill-positive-indicator);
      }
      &.tag-hover:hover,
      &.__pseudo-states-hover {
        background-color: var(--fill-positive-capsulehover);
      }
    }
    &.ant-tag-gray {
      background-color: var(--fill-neutral-capsule);
      .#{$prefix}-icon:not(.ui-kit-status-capsule-icon-loading) {
        background-color: var(--fill-neutral-indicator);
      }
      &.tag-hover:hover,
      &.__pseudo-states-hover {
        background-color: var(--fill-neutral-capsulehover);
      }
    }
  }
`;

const StatusCode = styled.i`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: inline-block;
`;

export const StatusIcon: React.FC<{
  loading?: boolean;
}> = ({ loading }) => {
  if (loading) {
    return (
      <Icon
        className="ui-kit-status-capsule-icon ui-kit-status-capsule-icon-loading"
        iconWidth={8}
        iconHeight={8}
        isRotate
        src={Loading8GradientBlueIcon}
      />
    );
  }
  return <StatusCode className="ui-kit-status-capsule-icon" />;
};

const ColorMap: Record<string, StatusCapsuleColor> = {
  success: "green",
  danger: "red",
  warning: "yellow",
};

const StatusCapsule: StatusCapsuleComponentType = ({
  color = "gray",
  className,
  loading,
  hoverable = false,
  children,
  offWhiteMode,
  number,
  ...props
}) => {
  const computedColor = ColorMap[color] || color;

  return (
    <AntdTag
      {...props}
      className={cs(
        className,
        StatusCapsuleStyle,
        Typo.Label.l4_regular,
        "ui-kit-status-capsule",
        {
          [`ant-tag-${computedColor}`]:
            StatusPresetColors.includes(computedColor),
          "tag-hover": hoverable,
          "off-white": offWhiteMode,
        },
      )}
      closable={false}
      color={computedColor === "gray" ? undefined : computedColor}
    >
      <StatusIcon loading={loading} />
      {children}
      {!!number && (
        <span className="ui-kit-status-capsule-number">{number}</span>
      )}
    </AntdTag>
  );
};

export default StatusCapsule;

export * from "./statusCapsule.type";
