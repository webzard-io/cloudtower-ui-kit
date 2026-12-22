import { css } from "@linaria/core";
import { styled } from "@linaria/react";

import { Color } from "../../styles/token";

export const CommonContent = styled.div`
  display: flex;
  flex-direction: column;
`;

export const ModalBody = styled.div`
  max-width: 1120px;
  width: 100%;
  margin: 0 auto;
  height: 100%;
`;

export const WizardBody = styled.div`
  max-width: 1120px;
  width: 100%;
  margin: 0 auto;
  display: flex;

  .left,
  .right {
    flex-grow: 0;
    flex-shrink: 0;
    flex-basis: 21%;
  }

  .left {
    display: flex;
    justify-content: flex-end;
    padding-right: 44px;
  }

  .right {
    padding-left: 44px;
  }

  .middle {
    margin-bottom: 40px;
    flex-grow: 0;
    flex-shrink: 0;
    flex-basis: 58%;
    min-width: 0;
    .form-base-field {
      width: 100%;
      .form-base-field {
        width: auto;
      }
    }
  }
`;

export const HorizontalWizardModalCompactStyle = css`
  .ant-modal-header {
    margin: 0 auto;
    width: 100%;
    max-width: 648px;
  }
  .ant-modal-header .ant-modal-title {
    margin-left: 0;
  }
  .ant-modal-body {
    margin: 0 auto;
    padding: 0;
    width: 100%;
    max-width: 648px;
    overflow: hidden;
  }
  .ant-modal-body .horizontal-steps-wrapper {
    margin-bottom: 40px;
  }
  .ant-modal-body .horizontal-content-wrapper {
    height: calc(100vh - 225px);
    overflow-y: auto;
  }
  .ant-modal-footer .footer-content {
    margin: 0 auto;
    max-width: 648px;
  }
`;

export const HorizontalWizardModalLooseStyle = css`
  .ant-modal-header {
    margin: 0 auto;
    width: 100%;
    max-width: 1024px;
  }
  .ant-modal-header .ant-modal-title {
    margin-left: 0;
  }
  .ant-modal-body {
    margin: 0 auto;
    padding: 0;
    width: 100%;
    max-width: 1024px;
    overflow: hidden;
  }
  .ant-modal-body .horizontal-steps-wrapper {
    margin-bottom: 40px;
  }
  .ant-modal-body .horizontal-content-wrapper {
    height: calc(100vh - 225px);
    overflow-y: auto;
  }
  .ant-modal-footer .footer-content {
    margin: 0 auto;
    max-width: 1024px;
  }
`;

export const FormWrapper = styled.div`
  flex: 1;

  label {
    font-size: 13px;
    line-height: 20px;
    color: var(--text-neutral-tertiary);
  }

  .title {
    font-size: 14px;
    line-height: 20px;
    color: var(--text-neutral-primary);
    margin-bottom: 12px;
  }

  &.connect-cluster .title {
    padding-bottom: 26px;
  }
`;

export const FormSectionTitle = styled.h4`
  padding: 25px 0 15px 0;
  border-bottom: 1px solid var(--stroke-neutral-trans-1);
  margin-bottom: 16px;
`;

export const FormField = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 8px;

  > label {
    width: 216px;
  }

  > label + * {
    width: 100%;
  }

  .ant-select {
    width: 100%;
  }
`;

export const ErrorSpan = styled.span`
  color: var(--text-colorful-serious);
  margin-right: 10px;
`;

export const Divider = styled.div`
  width: 100%;
  height: 1px;
  background: var(--fill-neutral-trans-3);
  margin: 24px 0;
`;

export const LoadingWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
`;

export const Dot = styled.span`
  display: inline-block;
  width: 4px;
  height: 4px;
  background: var(--text-neutral-tertiary);
  border-radius: 50%;
  margin: 0 4px;
`;

export const ModalWrapper = css`
  .ant-modal-header,
  .ant-modal-footer .footer-content {
    width: 648px;
    margin: 0 auto;
  }

  .ant-modal-header {
    padding: 35px 0 24px;
    border: none;

    .ant-modal-title {
      font-size: 30px;
    }
  }

  .ant-modal-body {
    padding: 4px 0 2px;
  }

  .ant-modal-footer {
    border: none;
  }
`;

type TagColor = "red" | "yellow" | "blue";

export const TagSpan = styled.span<{ color: TagColor }>`
  font-size: 12px;
  line-height: 18px;
  font-weight: bold;
  color: var(--text-neutral-ontint);
  padding: 0 4px;
  border-radius: 4px;
  display: inline-block;
  background: ${({ color }) => {
    switch (color) {
      // TagColor variant name.
      // ast-grep-ignore: no-hardcoded-color-tsx
      case "red":
        return "var(--gradient-red-1)";
      // TagColor variant name.
      // ast-grep-ignore: no-hardcoded-color-tsx
      case "yellow":
        return "var(--gradient-yellow-1)";
      // TagColor variant name.
      // ast-grep-ignore: no-hardcoded-color-tsx
      case "blue":
        return "var(--gradient-blue-1)";
    }
  }};
  &:not(:first-child) {
    margin-left: 4px;
  }
`;

export const FullView = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const NameTag = styled.span`
  font-size: 90%;
  font-weight: bold;
  background-color: var(--fill-neutral-trans-1);
  padding: 1px 4px 1px;
  margin-left: 2px;
  margin-right: 2px;
  border: 1px solid var(--stroke-neutral-trans-2);
  border-radius: 4px;
`;

export const FormItemDiv = styled.div`
  &.form-item-general {
    width: 640px;
    &.form-item + &.form-item {
      margin-top: 16px;
    }
  }
  &.form-item-compact {
    width: 412px;
    &.form-item + &.form-item {
      margin-top: 8px;
    }
  }
  & .form-item {
    width: auto;
  }
  .form-item-main {
    position: relative;
    display: flex;
  }
  .form-item-extra {
    margin-top: 4px;
    width: 100%;
    padding: 14px;
    background: var(--fill-neutral-opaque-1);
    font-size: 13px;
    line-height: 1.8;
    color: var(--text-neutral-tertiary);
  }
  .form-item-label {
    padding-right: 12px;
    font-size: 13px;
    color: var(--text-neutral-tertiary);

    &.label-right {
      text-align: right;
    }
  }
  .form-item-label,
  .form-item-control {
    line-height: 32px;
  }
  .form-item-control .form-item-error {
    line-height: 18px;
  }
  .form-item-children {
    width: 100%;
    > *:only-child {
      &.ant-select,
      &.ant-radio-group,
      &.ant-checkbox-group {
        width: 100%;
      }
    }
  }
  .form-item-error {
    color: var(--text-colorful-serious);
    height: 0;
    overflow: hidden;
  }
  .form-item-error-enter-done {
    margin-top: 4px;
    height: auto;
    overflow: auto;
  }
  &.form-base-field:not(.form-base-field-array) {
    .form-item-control.field-error .form-item-error {
      > input:not(.ant-input),
      :not(.ant-select) input {
        border: 1px solid var(--stroke-serious-base);
        color: var(--text-colorful-serious);
      }
    }
  }
`;

/**
 * FieldTitle 组件
 * 使用场景：用于表单字段的标题展示
 * 使用地方：主要在 Modal 等表单容器中使用
 * 注意：默认字体大小为 12px，可通过 --field-title-font-size CSS 变量覆盖
 */
export const FieldTitle = styled.div`
  color: var(--text-neutral-primary);
  font-size: var(--field-title-font-size, 12px);
  font-weight: bold;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--stroke-neutral-trans-2);
  margin-bottom: 16px;

  &:not(:first-of-type) {
    margin-top: 16px;
  }
`;

export const ExpandArrow = styled.i`
  width: 8px;
  height: 24px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: all 200ms ease-out 40ms;

  &:before,
  &:after {
    content: "";
    width: 1px;
    height: 6px;
    border-radius: 1px;
    background: var(--gray-gray-50);
    position: relative;
    right: 2px;
    transform: rotate(-45deg);
  }

  &:after {
    transform: rotate(45deg);
    left: 1px;
  }
`;

export const WarningAlert = css`
  &.ant-alert-warning {
    border: 0;
    background: var(--fill-notice-light);
    border-radius: 6px;
  }
  &.ant-alert,
  .ant-alert-message {
    color: var(--text-colorful-noticedark);
    .dashed-border-bottom {
      border-bottom-color: var(--text-colorful-noticedark);
    }
  }
`;

export const NoticeAlert = css`
  display: flex;
  flex-direction: row;
  padding: 7px 12px;
  background: var(--fill-notice-light);
  border-radius: 6px;
  color: var(--text-colorful-noticedark);
  font-size: 12px;
  line-height: 18px;
  .icon-wrapper {
    margin-right: 10px;
    height: 18px;
  }
`;

export const NormalAlert = css`
  display: flex;
  flex-direction: row;
  padding: 7px 12px;
  background: var(--fill-neutral-trans-2);
  border-radius: 6px;
  color: var(--text-neutral-tertiary);
  font-size: 12px;
  line-height: 18px;
  .icon-wrapper {
    margin-right: 10px;
    height: 18px;
  }
`;

export const InfoAlert = css`
  display: flex;
  flex-direction: row;
  padding: 7px 12px;
  background: var(--fill-outstanding-light);
  border-radius: 6px;
  color: var(--text-colorful-outstanding);
  font-size: 12px;
  line-height: 18px;
  .icon-wrapper {
    margin-right: 10px;
    height: 18px;
  }
`;

export const Description = styled.div`
  color: var(--text-neutral-tertiary);
  margin-top: 5px;
  font-size: 12px;
  line-height: 18px;
`;

export const SelectOptionDisabledText = styled.div`
  color: var(--text-colorful-serious);
  font-size: 12px;
  white-space: pre-wrap;
`;

export const OperationWraper = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  .icon-wrapper {
    margin-right: 16px;
  }
`;

export const TertiaryText = styled.div`
  color: var(--text-neutral-quaternary);
`;

export const InputStyle = css`
  &.ant-input {
    padding: 5px 12px;
    font-size: 13px;
    line-height: 20px;
    color: var(--text-neutral-primary);
    background: var(--fill-neutral-white);
    border-radius: 5px;
    border-color: var(--stroke-neutral-trans-3);
    transition:
      height 240ms ease 8ms,
      border 160ms ease 8ms,
      box-shadow 160ms ease 8ms;

    &::placeholder {
      color: var(--text-neutral-quaternary);
    }
  }

  &.ant-input.ant-input-lg {
    padding: 8px 16px;
    font-size: 14px;
    line-height: 22px;
  }

  &.ant-input.ant-input-sm {
    padding: 2px 8px;
    font-size: 12px;
    line-height: 18px;
  }

  &.ant-input-number {
    color: var(--text-neutral-primary);
    background: var(--fill-neutral-white);
    border-color: var(--stroke-neutral-trans-3);
    transition:
      border 160ms ease 8ms,
      box-shadow 160ms ease 8ms;
  }

  &.ant-input:not([disabled]),
  &.ant-input-number:not([disabled]):not(.ant-input-number-disabled) {
    &:hover,
    &.__pseudo-states-hover {
      border-color: var(--stroke-neutral-trans-4);
      box-shadow: var(--effect-outline-hover);
      z-index: $input-hover-index;
    }

    &:active,
    &:focus,
    &.__pseudo-states-active,
    &.__pseudo-states-focus {
      border-color: var(--stroke-outstanding-base);
      box-shadow: var(--effect-outline-activeFocus);
      z-index: $input-hover-index;
    }
  }

  &.ant-input.error:not([disabled]),
  &.ant-picker.error:not([disabled]),
  &.ant-input-number.error:not([disabled]):not(.ant-input-number-disabled) {
    border-color: var(--stroke-serious-base);
    color: var(--text-colorful-serious);

    &:hover,
    &.__pseudo-states-hover {
      border-color: var(--stroke-serious-base);
      box-shadow: var(--effect-outline-hover);
    }

    &:active,
    &:focus,
    &.__pseudo-states-active,
    &.__pseudo-states-focus {
      border-color: var(--stroke-serious-base);
      box-shadow: var(--effect-outline-error);
    }
  }

  /* Disabled is fill-only: no visible stroke, neutral fill carries the boundary */
  &.ant-input[disabled],
  &.ant-input.ant-input-disabled,
  &.ant-input-number[disabled],
  &.ant-input-number.ant-input-number-disabled,
  &.ant-picker.ant-picker-disabled {
    background: var(--fill-neutral-trans-3);
    color: var(--text-neutral-tertiary);
    border-color: transparent;
    cursor: not-allowed;
  }

  &.ant-input-affix-wrapper {
    padding: 5px 12px;
    background: var(--fill-neutral-white);
    border-radius: 5px;
    border-color: var(--stroke-neutral-trans-3);
    font-size: 13px;
    line-height: 20px;
    color: var(--text-neutral-primary);

    .ant-input {
      font-size: inherit;
      line-height: inherit;
      color: inherit;
    }
    .ant-input::placeholder {
      color: var(--text-neutral-quaternary);
    }
    transition:
      height 240ms ease 8ms,
      border 160ms ease 8ms,
      box-shadow 160ms ease 8ms;

    .ant-input-suffix {
      color: var(--text-neutral-secondary);
    }

    .ant-input-prefix {
      color: var(--text-neutral-tertiary);
    }
  }

  /* TimePicker 复用 InputStyle，尺寸/描边/圆角与 Text Field 对齐 */
  &.ant-picker {
    height: 32px;
    padding: 5px 12px;
    line-height: 20px;
    border-radius: 5px;
    border-color: var(--stroke-neutral-trans-3);
    transition:
      height 240ms ease 8ms,
      border 160ms ease 8ms,
      box-shadow 160ms ease 8ms;

    .ant-picker-suffix,
    .ant-picker-clear {
      color: var(--text-neutral-tertiary);
    }
  }

  &.ant-picker.ant-picker-large {
    height: 40px;
    padding: 8px 16px;
    line-height: 22px;
  }

  &.ant-picker.ant-picker-small {
    height: 24px;
    padding: 2px 8px;
    line-height: 18px;
  }

  &.ant-picker:not(.ant-picker-disabled) {
    &:hover,
    &.__pseudo-states-hover {
      border-color: var(--stroke-neutral-trans-4);
      box-shadow: var(--effect-outline-hover);
    }

    &.ant-picker-focused,
    &.__pseudo-states-active,
    &.__pseudo-states-focus {
      border-color: var(--stroke-outstanding-base);
      box-shadow: var(--effect-outline-activeFocus);
    }
  }

  &.ant-input-affix-wrapper.ant-input-affix-wrapper-lg {
    padding: 8px 16px;
    font-size: 14px;
    line-height: 22px;
  }

  &.ant-input-affix-wrapper.ant-input-affix-wrapper-sm {
    padding: 2px 8px;
    font-size: 12px;
    line-height: 18px;
  }

  &.ant-input-affix-wrapper:not(.ant-input-affix-wrapper-disabled) {
    &:hover,
    &.__pseudo-states-hover {
      border-color: var(--stroke-neutral-trans-4);
      box-shadow: var(--effect-outline-hover);
    }

    &:active,
    &:focus,
    &.ant-input-affix-wrapper-focused,
    &.__pseudo-states-active,
    &.__pseudo-states-focus {
      border-color: var(--stroke-outstanding-base);
      box-shadow: var(--effect-outline-activeFocus);
    }
  }

  &.ant-input-affix-wrapper.error:not(.ant-input-affix-wrapper-disabled) {
    border-color: var(--stroke-serious-base);
    > .ant-input {
      color: var(--text-colorful-serious);
    }

    &:hover,
    &.__pseudo-states-hover {
      border-color: var(--stroke-serious-base);
      box-shadow: var(--effect-outline-hover);
    }

    &:active,
    &:focus,
    &.ant-input-affix-wrapper-focused,
    &.__pseudo-states-active,
    &.__pseudo-states-focus {
      border-color: var(--stroke-serious-base);
      box-shadow: var(--effect-outline-error);
    }
  }

  &.ant-input-affix-wrapper.ant-input-affix-wrapper-disabled {
    background: var(--fill-neutral-trans-3);
    color: var(--text-neutral-tertiary);
    border-color: transparent;
    cursor: not-allowed;

    .ant-input {
      background: transparent;
      color: var(--text-neutral-tertiary);
    }
  }

  @at-root {
    textarea#{&}.ant-input {
      transition-property: height;
      transition-delay: 50ms;
      &.textarea-large {
        min-height: 40px;
        height: 40px;
      }
      &.textarea-large:focus {
        height: 80px;
      }
      &.textarea-middle {
        min-height: 32px;
        height: 32px;
      }
      &.textarea-middle:focus {
        height: 64px;
      }
      &.textarea-small {
        min-height: 24px;
        height: 24px;
      }
      &.textarea-small:focus {
        height: 40px;
      }
    }
  }
`;

export const KitInputStyle = css`
  &.input-tags {
    border: 1px solid var(--stroke-neutral-trans-2);
    border-radius: 4px;
  }
  &.input-tags {
    position: relative;
    padding: 6px;
    height: 32px;
    cursor: pointer;
    transition: border 150ms;

    &:hover {
      border-color: var(--stroke-outstanding-base);
      box-shadow: var(--effect-outline-hover);
    }

    &.kit-input-suffix-wrapper {
      padding-right: 30px;
    }

    .input-tags-inner {
      display: flex;
      .tags-overflow-auto {
        display: flex;
      }
    }

    .input-tag-suffix {
      position: absolute;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      .anticon-close-circle {
        color: var(--text-neutral-quaternary);
        font-size: 12px;
        cursor: pointer;
        &:hover {
          color: var(--text-neutral-tertiary);
        }
      }
    }
  }
  &.has-focus-indicator {
    position: relative;
    overflow: hidden;

    .ant-input-prefix {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      left: -16px;
      transition: left 150ms ease;
      opacity: 0;
    }
    &.ant-input-affix-wrapper-focused .ant-input-prefix {
      left: 8px;
      opacity: 1;
    }

    input {
      transition: margin-left 150ms ease;
      margin-left: 0px;
      &:focus {
        margin-left: 16px;
      }
    }
  }
`;

export const LeftEndInputStyle = css`
  @at-root {
    input#{&}.ant-input {
      border-top-right-radius: 0;
      border-bottom-right-radius: 0;
    }
  }
  &.ant-input-affix-wrapper {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }
`;

export const RightEndInputStyle = css`
  @at-root {
    input#{&}.ant-input {
      border-top-left-radius: 0;
      border-bottom-left-radius: 0;
    }
  }

  &.ant-input-affix-wrapper {
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
  }
`;

export const LeftEndSelectStyle = css`
  &.ant-select.select,
  &.ant-select.select .ant-select-selector {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }
`;

export const RightEndSelectStyle = css`
  &.ant-select.select,
  &.ant-select.select .ant-select-selector {
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
  }
`;

export const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;

  .select-wrapper {
    margin-top: 12px;

    .select {
      width: 100%;
    }
  }

  .radio-wrapper {
    margin-top: 24px;
  }

  div.form-item {
    width: 100%;
  }
`;

export const Desc = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: var(--text-neutral-primary);
  line-height: 18px;

  & + & {
    margin-top: 16px;
  }

  & + * {
    margin-top: 16px;
  }
`;

export const LightDesc = styled(Desc)`
  font-size: 12px;
  color: var(--text-neutral-tertiary);
  margin-top: 12px;
`;

export const RadioDesc = styled(LightDesc)`
  line-height: 18px;
  font-weight: 500;
  margin-top: 0;
  white-space: initial;
`;

export const radioStyle = css`
  display: block;

  span {
    font-size: 14px;
    font-weight: 500;
    line-height: 32px;
    color: var(--text-neutral-primary);
  }
`;

export const CannotOperationInfo = css`
  margin-top: 16px;
  padding: 8px;
  border-radius: 6px;
  background: var(--fill-neutral-trans-2);
  color: var(--text-neutral-tertiary);
  font-size: 12px;
  div {
    line-height: 20px;
    display: flex;
    align-items: center;
    word-break: break-all;
  }

  .title {
    font-weight: 700;
    line-height: 18px;
    margin: 4px 0;
  }
`;

export const UnitStyle = css`
  color: ${Color.text.neutral.secondary};
`;
