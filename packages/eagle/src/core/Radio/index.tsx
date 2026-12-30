import { css, cx } from "@linaria/core";
import { Typo } from "@src/core/Typo";
import { EMPTY_FUNCTION } from "@src/utils";
import { Input, InputNumber, Radio as AntdRadio } from "antd";
import { RadioGroupProps as AntdRadioGroupProps } from "antd/lib/radio";
import _ from "lodash";
import React, { useCallback, useState } from "react";

import { RadioButtonProps, RadioProps } from "./radio.type";

const RadioStyle = css`
  &.ant-radio-wrapper {
    display: inline-flex;
    align-items: baseline;
    white-space: pre-wrap;

    .ant-radio {
      position: relative;
      top: 3px;

      .ant-radio-inner {
        border-color: var(--stroke-neutral-trans-4);
      }

      &:hover .ant-radio-inner {
        border-color: var(--stroke-outstanding-base);
      }

      &.ant-radio-checked .ant-radio-inner {
        border-color: var(--stroke-outstanding-base);
        background: var(--fill-outstanding-base);
        &::after {
          top: 4px;
          left: 4px;
          width: 6px;
          height: 6px;
          background: var(--text-neutral-ontint);
        }
      }

      &.ant-radio-disabled {
        opacity: 0.5;

        .ant-radio-inner {
          border-color: var(--stroke-neutral-trans-4);
          background: var(--fill-neutral-trans-3);
          &::after {
            background: var(--text-neutral-primary);
          }
        }

        & + span {
          color: var(--text-neutral-primary);
          opacity: 0.5;

          .radio-description {
            color: var(--text-neutral-primary);
          }
        }
      }

      & + span {
        display: inline-block;
        padding: 0;
        padding-left: 10px;

        .radio-description {
          margin-bottom: 0;
          white-space: pre-wrap;
          color: var(--text-neutral-tertiary);
        }
      }
    }
  }

  &.ant-radio-wrapper.compact {
    .ant-radio + span {
      padding-left: 8px;
    }
  }
`;

const RadioGroupStyle = css`
  & .ant-radio-button-wrapper:first-child {
    border-radius: 5px 0 0 5px;
  }
  & .ant-radio-button-wrapper:last-child {
    border-radius: 0 5px 5px 0;
  }
`;

const RadioButtonStyle = css`
  color: var(--text-neutral-primary);
  border-color: var(--stroke-neutral-opaque-3);

  &:first-child {
    border-color: var(--stroke-neutral-opaque-4);
  }

  &.ant-radio-button-wrapper {
    padding: 0 12px;
    line-height: 32px;
    height: 32px;

    > span + span {
      white-space: nowrap;
    }
  }

  .ant-radio-group-small &.ant-radio-button-wrapper {
    height: 22px;
    padding: 0 7px;
    line-height: 20px;
  }

  &.ant-radio-button-wrapper:not(:first-child)::before {
    background: var(--stroke-neutral-opaque-3);
  }

  &.ant-radio-button-wrapper-checked:not(:first-child)::before {
    background: var(--stroke-outstanding-base);
  }

  &.ant-radio-button-wrapper-disabled:not(:first-child)::before {
    background: var(--stroke-neutral-opaque-3);
    opacity: 0.5;
  }

  &.ant-radio-button-wrapper-checked:not(
      [class*=" ant-radio-button-wrapper-disabled"]
    ).ant-radio-button-wrapper:first-child {
    border-right-color: var(--stroke-outstanding-base);
  }

  &.ant-radio-button-wrapper-checked:not(
      .ant-radio-button-wrapper-disabled
    ):first-child {
    border-color: var(--stroke-outstanding-base);
  }

  &.ant-radio-button-wrapper-checked {
    background: var(--fill-outstanding-light);
  }

  // Style Guide Select Group selected state: antd 4's dark theme derives the
  // checked text and border from the primary/base color (#0f6cdd), which is
  // much darker than text-colorful-outstanding (#80bcff) on dark surfaces.
  // Light already lands on the semantic token values, so only remap dark.
  :root[data-theme="dark"]
    &.ant-radio-button-wrapper-checked:not(.ant-radio-button-wrapper-disabled) {
    color: var(--text-colorful-outstanding);
    border-color: var(--stroke-outstanding-base);
  }

  // antd also colors a hovered unchecked option with @radio-dot-color
  // (#0f6cdd in dark), which loses contrast against dark surfaces.
  :root[data-theme="dark"]
    &.ant-radio-button-wrapper:not(.ant-radio-button-wrapper-checked):not(
      .ant-radio-button-wrapper-disabled
    ):hover {
    color: var(--text-colorful-outstanding);
  }

  &.ant-radio-button-wrapper-disabled {
    background: var(--fill-neutral-trans-3);
    border-color: var(--stroke-neutral-opaque-3);
    opacity: 0.5;
    &:hover {
      color: var(--text-neutral-primary);
      border-color: var(--stroke-neutral-opaque-3);
    }
  }

  &.ant-radio-button-wrapper-disabled.ant-radio-button-wrapper-checked {
    color: var(--text-neutral-primary);
    border-color: var(--stroke-neutral-opaque-3);
    background: var(--fill-neutral-trans-5);
  }

  & .ant-radio-button-input {
    margin-right: 8px;
    display: inline;
    border: none;
    padding: 0;
    width: 36px;
    background: transparent;
    &:focus {
      box-shadow: none;
    }
  }
  & .ant-radio-button-input.ant-input-number {
    margin-right: 0;
    width: initial;
    box-shadow: none;
  }
  & .ant-radio-button-input .ant-input-number-handler-wrap {
    display: none;
  }
  & .ant-radio-button-input .ant-input-number-input-wrap {
    display: inline;
  }
  & .ant-radio-button-input .ant-input-number-input-wrap input {
    display: inline;
    margin-right: 8px;
    padding: 0;
    width: 36px;
  }
`;

const KitRadioGroupContext = React.createContext<{
  disabled?: boolean;
  name?: string;
}>({});

const Radio: React.FC<RadioProps> = ({
  children,
  className,
  checked,
  compact = false,
  "data-testid": dataTestId,
  ...props
}) => {
  const { description } = props;
  const context = React.useContext(KitRadioGroupContext);

  // Ant Design Radio 的 change 事件绑在外层 <label> 上，
  // 但 data-* 属性会透传到内部隐藏的 <input>，导致 E2E 测试中
  // 通过 data-testid 定位到 input 后 click 无法触发 onChange。
  // 用 marker ref 将 data-testid 设置到外层 <label> 上。
  const markerRef = useCallback(
    (node: HTMLSpanElement | null) => {
      if (node && dataTestId) {
        const label = node.closest("label.ant-radio-wrapper");
        if (label) {
          label.setAttribute("data-testid", dataTestId);
        }
      }
    },
    [dataTestId],
  );

  if (description) {
    children = (
      <>
        {children}
        <div className={cx("radio-description", Typo.Label.l4_regular)}>
          {description}
        </div>
      </>
    );
  }

  return (
    <AntdRadio
      className={cx(className, RadioStyle, compact && "compact")}
      checked={checked || false}
      data-test={
        context.name
          ? `${context.name}-${String(props.value)}`
          : String(props.value)
      }
      {...props}
    >
      {dataTestId && <span ref={markerRef} style={{ display: "none" }} />}
      {children ? children : null}
    </AntdRadio>
  );
};

const RadioGroup: React.FC<
  AntdRadioGroupProps & { "data-testid"?: string }
> = ({ children, className, "data-testid": dataTestId, ...props }) => {
  return (
    <KitRadioGroupContext.Provider
      value={{ disabled: props.disabled, name: props.name }}
    >
      <AntdRadio.Group
        data-testid={dataTestId}
        className={cx(className, RadioGroupStyle)}
        {...props}
      >
        {children ? children : null}
      </AntdRadio.Group>
    </KitRadioGroupContext.Provider>
  );
};

const RadioButton: React.FC<RadioButtonProps> = ({
  children,
  className,
  "data-testid": dataTestId,
  ...props
}) => {
  const {
    type,
    placeholder = "Label",
    onInputChange = EMPTY_FUNCTION,
    min,
    max,
    precision,
    initialValue,
  } = props;
  const [inputValue, setInputValue] = useState<string | number | undefined>(
    initialValue,
  );
  const radioButtonValue =
    type === "input" || type === "input-number" ? inputValue : props.value;
  const radioGroupContext = React.useContext(KitRadioGroupContext);

  // 同 Radio 组件，将 data-testid 设置到外层 <label> 上
  const markerRef = useCallback(
    (node: HTMLSpanElement | null) => {
      if (node && dataTestId) {
        const label = node.closest("label.ant-radio-button-wrapper");
        if (label) {
          label.setAttribute("data-testid", dataTestId);
        }
      }
    },
    [dataTestId],
  );

  const renderInput = () => {
    const inputDisabled = props.disabled || radioGroupContext?.disabled;

    if (type === "input-number")
      return (
        <InputNumber
          className="ant-radio-button-input"
          placeholder={placeholder}
          disabled={inputDisabled}
          data-testid={dataTestId ? `${dataTestId}-input-number` : undefined}
          value={!_.isNil(inputValue) ? Number(inputValue) : undefined}
          min={min}
          max={max}
          precision={precision}
          onChange={(value) => {
            const val = value || 0;
            setInputValue(val);
            onInputChange(val);
          }}
        />
      );

    return (
      <Input
        className="ant-radio-button-input"
        placeholder={placeholder}
        disabled={inputDisabled}
        data-testid={dataTestId ? `${dataTestId}-input` : undefined}
        value={inputValue}
        onChange={(e) => {
          setInputValue(e.target.value);
          onInputChange(e.target.value);
        }}
      />
    );
  };
  const renderChildren = () => {
    if (type !== "input" && type !== "input-number")
      return children ? children : null;

    return (
      <>
        {renderInput()}
        <span className="ant-radio-button-input-label">
          {typeof children === "string" ? children : ""}
        </span>
      </>
    );
  };

  return (
    <AntdRadio.Button
      className={cx(className, RadioButtonStyle)}
      value={radioButtonValue}
      {...props}
    >
      {dataTestId && <span ref={markerRef} style={{ display: "none" }} />}
      {renderChildren()}
    </AntdRadio.Button>
  );
};

export { RadioButton, RadioGroup };
export default Radio;
export * from "./radio.type";
