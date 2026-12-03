import { css } from "@linaria/core";

// .ant-select-multiple：antd 会用 span 包裹 tagRender 的结果，不限制宽度时会被长内容撑出选择框。
// 刻意保持低优先级（不嵌套在 .ant-select 下、不用 :not()），避免盖过使用方自定义的宽度。
export const SelectStyle = css`
  &.ant-select,
  &.ant-select div.ant-select-selector {
    border-radius: 5px;
  }

  &.ant-select-multiple .ant-select-selector > span {
    max-width: 100%;
  }

  &.ant-select {
    &.ant-select-single {
      width: 100%;
      &[data-size="small"] {
      }
      &[data-size="middle"] {
        height: 32px;
      }
      &[data-size="large"] {
      }
      color: var(--text-neutral-primary);
      transition:
        border 160ms ease 8ms,
        box-shadow 160ms ease 8ms;
      font-size: 13px;

      /* 默认态描边/底色画在 selector 上（外层 .ant-select 本身没有边框） */
      .ant-select-selector {
        border-color: var(--stroke-neutral-trans-3);
        background: var(--fill-neutral-white);
      }

      &.ant-select-lg {
        height: 38px;
        font-size: 13px;
      }

      .ant-select-arrow,
      .ant-select-arrow .anticon-down {
        transition: 160ms ease;
      }

      .ant-select-arrow-loading {
        color: var(--fill-outstanding-base);
      }

      &:not(.ant-select-disabled) {
        &:hover .ant-select-selector,
        &.__pseudo-states-hover .ant-select-selector {
          border-color: var(--stroke-neutral-trans-4);
          box-shadow: var(--effect-outline-hover);
        }

        &:hover .ant-select-arrow,
        &.__pseudo-states-hover .ant-select-arrow {
          color: var(--fill-outstanding-base);
        }

        &:active,
        &:focus,
        &.ant-select-focused,
        &.ant-select-open,
        &.__pseudo-states-active,
        &.__pseudo-states-focus {
          .ant-select-selector {
            border-color: var(--stroke-outstanding-base);
            box-shadow: var(--effect-outline-activeFocus);
          }
        }

        &.ant-select-open .ant-select-arrow .anticon-down {
          transform: rotate(180deg);
        }
      }

      &.ant-select-disabled {
        color: var(--text-neutral-tertiary);
        cursor: not-allowed;

        .ant-select-selector {
          background: var(--fill-neutral-trans-3);
          border-color: transparent;
        }

        .ant-select-selection-item,
        .ant-select-arrow {
          opacity: 0.5;
        }
      }
    }
    &.select-error:not(.ant-select-disabled) {
      .ant-select-selector {
        border-color: var(--stroke-serious-base) !important;
      }

      &:hover .ant-select-arrow,
      &.__pseudo-states-hover .ant-select-arrow {
        color: var(--text-neutral-super);
      }

      &:active,
      &:focus,
      &.ant-select-focused,
      &.ant-select-open,
      &.__pseudo-states-focus,
      &.__pseudo-states-active {
        .ant-select-selector {
          border-color: var(--fill-outstanding-base);
          box-shadow: var(--effect-outline-error);
        }
      }

      &.ant-select-open .ant-select-arrow .anticon-down {
        transform: rotate(180deg);
      }
    }
  }
`;
