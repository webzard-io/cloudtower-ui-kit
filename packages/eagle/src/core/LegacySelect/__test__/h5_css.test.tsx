import { render } from "@testing-library/react";
import { Select as AntdSelect } from "antd";
import React from "react";
import { describe, it } from "vitest";

import LegacySelect from "..";

describe("LegacySelect h5_css", () => {
  it("h5_css multiple", ({ expect }) => {
    const { container } = render(
      <LegacySelect
        multiple
        input={{
          value: [],
          onChange: () => {},
        }}
      >
        <AntdSelect.Option value="Zhejiang">Zhejiang</AntdSelect.Option>
        <AntdSelect.Option value="Jiangsu">Jiangsu</AntdSelect.Option>
      </LegacySelect>,
    );

    expect({
      linaria: true,
      dom: container,
    }).toMatchInlineSnapshot(`
      <div>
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
      ,ant-select-multiple,ant-select-show-search
          data-size=middle
        >
          <div
            class=ant-select-selector
          >
            <span
              class=ant-select-selection-search
              style=width:,0px;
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
              <span
                aria-hidden=true
                class=ant-select-selection-search-mirror
              >
                
                 
              </span>
            </span>
            <span
              class=ant-select-selection-placeholder
            />
          </div>
        </div>
      </div>
    `);
  });
});
