import { render } from "@testing-library/react";
import { Select as AntdSelect } from "antd";
import React from "react";
import { describe, it } from "vitest";

import Input from "../../Input";
import LegacySelect from "../../LegacySelect";
import InputGroup from "..";

describe("InputGroup h5_css", () => {
  it("h5_css small", ({ expect }) => {
    const { container } = render(
      <InputGroup size="small">
        <LegacySelect input={{}}>
          <AntdSelect.Option value="Zhejiang">Zhejiang</AntdSelect.Option>
          <AntdSelect.Option value="Jiangsu">Jiangsu</AntdSelect.Option>
        </LegacySelect>
        <Input
          style={{ width: "50%" }}
          defaultValue="Xihu District, Hangzhou"
        />
      </InputGroup>,
    );

    expect({
      linaria: true,
      dom: container,
    }).toMatchInlineSnapshot(`
      <div>
        <span
          class=ant-input-group,ant-input-group-sm,mocked-styled-25,
        &.ant-input-group.ant-input-group-compact {
          display: flex;
        }

        &.ant-input-group.ant-input-group-compact > *:first-child,
        &.ant-input-group.ant-input-group-compact
          > .ant-select:first-child
          > .ant-select-selector,
        &.ant-input-group.ant-input-group-compact
          > .ant-calendar-picker:first-child
          .ant-input,
        &.ant-input-group.ant-input-group-compact
          > .ant-select-auto-complete:first-child
          .ant-input,
        &.ant-input-group.ant-input-group-compact
          > .ant-cascader-picker:first-child
          .ant-input,
        &.ant-input-group.ant-input-group-compact
          > .ant-mention-wrapper:first-child
          .ant-mention-editor,
        &.ant-input-group.ant-input-group-compact
          > .ant-time-picker:first-child
          .ant-time-picker-input {
          border-bottom-left-radius: 5px;
          border-top-left-radius: 5px;
        }
        &.ant-input-group.ant-input-group-compact > *:last-child,
        &.ant-input-group.ant-input-group-compact
          > .ant-select:last-child
          > .ant-select-selector,
        &.ant-input-group.ant-input-group-compact
          > .ant-calendar-picker:last-child
          .ant-input,
        &.ant-input-group.ant-input-group-compact
          > .ant-select-auto-complete:last-child
          .ant-input,
        &.ant-input-group.ant-input-group-compact
          > .ant-cascader-picker:last-child
          .ant-input,
        &.ant-input-group.ant-input-group-compact
          > .ant-cascader-picker-focused:last-child
          .ant-input,
        &.ant-input-group.ant-input-group-compact
          > .ant-mention-wrapper:last-child
          .ant-mention-editor,
        &.ant-input-group.ant-input-group-compact
          > .ant-time-picker:last-child
          .ant-time-picker-input {
          border-bottom-right-radius: 5px;
          border-top-right-radius: 5px;
        }

        >
          <div
            class=ant-select,
        &.ant-select,
        &.ant-select div.ant-select-selector {
          border-radius: 5px;
        }

        &.ant-select-multiple .ant-select-selector > span {
          max-width: 100%;
        }

        &.ant-select {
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

          .ant-select-arrow,
          .ant-select-arrow .anticon-down {
            transition: 160ms ease;
          }

          .ant-select-arrow-loading {
            color: var(--fill-outstanding-base);
          }

          &.ant-select-single {
            width: 100%;
            &[data-size="small"] {
            }
            &[data-size="middle"] {
              height: 32px;
            }
            &[data-size="large"] {
            }

            &.ant-select-lg {
              height: 38px;
              font-size: 13px;
            }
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

            .ant-select-selection-item {
              color: var(--text-neutral-tertiary);
            }

            .ant-select-arrow {
              color: var(--text-neutral-tertiary);
              opacity: 0.5;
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
      ,select,
        @include Inter();
        font-size: 13px;
        line-height: 20px;
      ,ant-select-single,ant-select-show-arrow
            data-size=middle
          >
            <div
              class=ant-select-selector
            >
              <span
                class=ant-select-selection-search
              >
                <input
                  aria-activedescendant=rc_select_TEST_OR_SSR_list_0
                  aria-autocomplete=list
                  aria-controls=rc_select_TEST_OR_SSR_list
                  aria-haspopup=listbox
                  aria-owns=rc_select_TEST_OR_SSR_list
                  autocomplete=off
                  class=ant-select-selection-search-input
                  id=rc_select_TEST_OR_SSR
                  readonly=
                  role=combobox
                  style=opacity:,0;
                  type=search
                  unselectable=on
                  value=
                />
              </span>
              <span
                class=ant-select-selection-placeholder
              />
            </div>
            <span
              aria-hidden=true
              class=ant-select-arrow
              style=user-select:,none;
              unselectable=on
            >
              <span
                aria-label=down
                class=anticon,anticon-down,ant-select-suffix
                role=img
              >
                <svg
                  aria-hidden=true
                  data-icon=down
                  fill=currentColor
                  focusable=false
                  height=1em
                  viewBox=64,64,896,896
                  width=1em
                >
                  <path
                    d=M884,256h-75c-5.1,0-9.9,2.5-12.9,6.6L512,654.2,227.9,262.6c-3-4.1-7.8-6.6-12.9-6.6h-75c-6.5,0-10.3,7.4-6.5,12.7l352.6,486.1c12.8,17.6,39,17.6,51.7,0l352.6-486.1c3.9-5.3.1-12.7-6.4-12.7z
                  />
                </svg>
              </span>
            </span>
          </div>
          <input
            class=ant-input,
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
      ,
        @include Inter();
        font-size: 13px;
        line-height: 20px;
      ,
        .ant-input-sm {
          line-height: 18px;
        }

            style=width:,50%;
            type=text
            value=Xihu,District,,Hangzhou
          />
        </span>
      </div>
    `);
  });
});
