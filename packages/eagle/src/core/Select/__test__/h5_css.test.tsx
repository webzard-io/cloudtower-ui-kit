import { render } from "@testing-library/react";
import { Select as AntdSelect } from "antd";
import React from "react";
import { describe, it } from "vitest";

import Select from "..";

describe("Select h5_css", () => {
  it("h5_css disabled", ({ expect }) => {
    const { container } = render(
      <Select disabled input={{ value: "VIRTIO", onChange: () => {} }}>
        <AntdSelect.Option value="VIRTIO">VIRTIO</AntdSelect.Option>
        <AntdSelect.Option value="IDE">IDE</AntdSelect.Option>
      </Select>,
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
        &.ant-select {
          .ant-select-selection-placeholder {
            opacity: 1;
          }

          &.select-loading-value {
            pointer-events: none;
          }
        }
      ,
        &.ant-select {
          .select-hover-suffix,
          .select-active-suffix,
          .select-expanded-suffix,
          .select-expanded-search-suffix,
          .select-focus-suffix,
          .select-error-suffix,
          .select-error-hover-suffix,
          .select-error-active-suffix,
          .select-error-expanded-suffix,
          .select-error-expanded-search-suffix,
          .select-error-focus-suffix {
            display: none;
            width: 16px;
            height: 16px;
          }

          &:not(.ant-select-disabled) {
            // open, not error
            &.ant-select-open:not(.select-error) {
              &.ant-select-show-search {
                .select-suffix {
                  display: none;
                }
                .select-expanded-search-suffix {
                  display: inline;
                }
              }

              &:not(.ant-select-show-search) {
                .select-suffix {
                  display: none;
                }
                .select-expanded-suffix {
                  display: inline;
                }
              }
            }

            // not open, not error
            // 状态互斥，优先级 active > hover > focus，避免同时显示多个箭头
            &:not(.ant-select-open):not(.select-error) {
              &:hover:not(:active) {
                .select-suffix {
                  display: none;
                }
                .select-hover-suffix {
                  display: inline;
                }
              }

              &:active {
                .select-suffix {
                  display: none;
                }
                .select-active-suffix {
                  display: inline;
                }
              }

              &:focus:not(:hover):not(:active) {
                .select-suffix {
                  display: none;
                }
                .select-focus-suffix {
                  display: inline;
                }
              }
            }

            // open, error
            &.select-error.ant-select-open {
              &.ant-select-show-search {
                .select-suffix {
                  display: none;
                }
                .select-error-expanded-search-suffix {
                  display: inline;
                }
              }

              &:not(.ant-select-show-search) {
                .select-suffix {
                  display: none;
                }
                .select-error-expanded-suffix {
                  display: inline;
                }
              }
            }

            // not open, error
            &.select-error:not(.ant-select-open) {
              .select-suffix {
                display: none;
              }
              .select-error-suffix {
                display: inline;
              }

              &:hover:not(:active) {
                .select-suffix,
                .select-error-suffix {
                  display: none;
                }
                .select-error-hover-suffix {
                  display: inline;
                }
              }

              &:active {
                .select-suffix,
                .select-error-suffix {
                  display: none;
                }
                .select-error-active-suffix {
                  display: inline;
                }
              }

              &:focus:not(:hover):not(:active) {
                .select-suffix,
                .select-error-suffix {
                  display: none;
                }
                .select-error-focus-suffix {
                  display: inline;
                }
              }
            }
          }
        }
      ,
        &.ant-select {
          .ant-select-selector {
            padding: 0 7px 0 12px;
          }

          .ant-select-arrow {
            right: 8px;
            top: 50%;
            margin-top: -8px;
            width: 16px;
            height: 16px;
            display: flex;
            align-items: center;
          }

          &.ant-select-lg {
            .ant-select-selector {
              padding: 0 11px 0 16px;
            }

            .ant-select-arrow {
              right: 12px;
            }
          }

          &.ant-select-sm {
            .ant-select-selector {
              padding: 0 3px 0 8px;
            }

            .ant-select-arrow {
              right: 4px;
            }
          }

          &.ant-select-single.ant-select-show-arrow {
            .ant-select-selection-item {
              padding-right: 24px;
            }
          }
        }
      ,
        @include Inter();
        font-size: 13px;
        line-height: 20px;
      ,ant-select-single,ant-select-show-arrow,ant-select-disabled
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
                aria-expanded=false
                aria-haspopup=listbox
                aria-owns=rc_select_TEST_OR_SSR_list
                autocomplete=off
                class=ant-select-selection-search-input
                data-test=VIRTIO
                data-testid=VIRTIO
                disabled=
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
              class=ant-select-selection-item
              title=VIRTIO
            >
              VIRTIO
            </span>
          </div>
          <span
            aria-hidden=true
            class=ant-select-arrow
            style=user-select:,none;
            unselectable=on
          >
            <span
              class=
        display: inline-flex;
        align-items: center;

        .icon-inner {
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .icon-inner + span,
        span + .icon-inner.suffix {
          margin-left: 4px;
        }
        &.is-rotate {
          img,
          svg {
            animation: rotate 680ms linear infinite;
          }
        }
      ,icon-wrapper,select-suffix
            >
              <span
                class=icon-inner
              >
                <svg
                  data-testid=ArrowChevronDown16BoldTertiaryIcon
                  fill=none
                  height=16
                  width=16
                  xmlns=http://www.w3.org/2000/svg
                >
                  <path
                    clip-rule=evenodd
                    d=M12.95,6.586L9.13,10.404l-.019.02c-.383.383-.578.576-.803.649a1,1,0,01-.618,0c-.228-.075-.426-.273-.822-.669L3.05,6.586a1,1,0,111.414-1.414L8,8.707l3.536-3.535a1,1,0,111.414,1.414z
                    fill=var(--text-neutral-tertiary,,rgba(44,,56,,82,,0.6))
                    fill-rule=evenodd
                  />
                </svg>
              </span>
            </span>
            <span
              class=
        display: inline-flex;
        align-items: center;

        .icon-inner {
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .icon-inner + span,
        span + .icon-inner.suffix {
          margin-left: 4px;
        }
        &.is-rotate {
          img,
          svg {
            animation: rotate 680ms linear infinite;
          }
        }
      ,icon-wrapper,select-hover-suffix
            >
              <span
                class=icon-inner
              >
                <svg
                  data-testid=ArrowChevronDown16BoldBlueIcon
                  fill=none
                  height=16
                  width=16
                  xmlns=http://www.w3.org/2000/svg
                >
                  <path
                    clip-rule=evenodd
                    d=M12.95,6.586L9.13,10.404l-.019.02c-.383.383-.578.575-.803.648a1,1,0,01-.618,0c-.228-.074-.426-.272-.822-.668L3.05,6.586a1,1,0,111.414-1.414L8,8.707l3.536-3.535a1,1,0,111.414,1.414z
                    fill=#0080FF
                    fill-rule=evenodd
                  />
                </svg>
              </span>
            </span>
            <span
              class=
        display: inline-flex;
        align-items: center;

        .icon-inner {
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .icon-inner + span,
        span + .icon-inner.suffix {
          margin-left: 4px;
        }
        &.is-rotate {
          img,
          svg {
            animation: rotate 680ms linear infinite;
          }
        }
      ,icon-wrapper,select-active-suffix
            >
              <span
                class=icon-inner
              >
                <svg
                  data-testid=ArrowChevronDown16BoldBlueIcon
                  fill=none
                  height=16
                  width=16
                  xmlns=http://www.w3.org/2000/svg
                >
                  <path
                    clip-rule=evenodd
                    d=M12.95,6.586L9.13,10.404l-.019.02c-.383.383-.578.575-.803.648a1,1,0,01-.618,0c-.228-.074-.426-.272-.822-.668L3.05,6.586a1,1,0,111.414-1.414L8,8.707l3.536-3.535a1,1,0,111.414,1.414z
                    fill=#0080FF
                    fill-rule=evenodd
                  />
                </svg>
              </span>
            </span>
            <span
              class=
        display: inline-flex;
        align-items: center;

        .icon-inner {
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .icon-inner + span,
        span + .icon-inner.suffix {
          margin-left: 4px;
        }
        &.is-rotate {
          img,
          svg {
            animation: rotate 680ms linear infinite;
          }
        }
      ,icon-wrapper,select-expanded-suffix
            >
              <span
                class=icon-inner
              >
                <svg
                  data-testid=ArrowChevronUp16BoldBlueIcon
                  fill=none
                  height=16
                  width=16
                  xmlns=http://www.w3.org/2000/svg
                >
                  <path
                    clip-rule=evenodd
                    d=M3.05,9.414L6.87,5.596l.019-.02c.383-.383.578-.575.803-.648a1,1,0,01.618,0c.228.074.426.272.822.668l3.819,3.818a1,1,0,01-1.414,1.414L8,7.293l-3.536,3.535A1,1,0,013.05,9.414z
                    fill=#0080FF
                    fill-rule=evenodd
                  />
                </svg>
              </span>
            </span>
            <span
              class=
        display: inline-flex;
        align-items: center;

        .icon-inner {
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .icon-inner + span,
        span + .icon-inner.suffix {
          margin-left: 4px;
        }
        &.is-rotate {
          img,
          svg {
            animation: rotate 680ms linear infinite;
          }
        }
      ,icon-wrapper,select-expanded-search-suffix
            >
              <span
                class=icon-inner
              >
                <svg
                  data-testid=Search16BlueIcon
                  fill=none
                  height=16
                  width=16
                  xmlns=http://www.w3.org/2000/svg
                >
                  <path
                    clip-rule=evenodd
                    d=M10.214,10.83a5,5,0,11.616-.615,1,1,0,011.036.237l2.66,2.66a1,1,0,01-1.414,1.414l-2.66-2.66a1,1,0,01-.238-1.036zM11,7a4,4,0,11-8,0,4,4,0,018,0z
                    fill=#0080FF
                    fill-rule=evenodd
                  />
                </svg>
              </span>
            </span>
            <span
              class=
        display: inline-flex;
        align-items: center;

        .icon-inner {
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .icon-inner + span,
        span + .icon-inner.suffix {
          margin-left: 4px;
        }
        &.is-rotate {
          img,
          svg {
            animation: rotate 680ms linear infinite;
          }
        }
      ,icon-wrapper,select-focus-suffix
            >
              <span
                class=icon-inner
              >
                <svg
                  data-testid=ArrowChevronDown16BoldTertiaryIcon
                  fill=none
                  height=16
                  width=16
                  xmlns=http://www.w3.org/2000/svg
                >
                  <path
                    clip-rule=evenodd
                    d=M12.95,6.586L9.13,10.404l-.019.02c-.383.383-.578.576-.803.649a1,1,0,01-.618,0c-.228-.075-.426-.273-.822-.669L3.05,6.586a1,1,0,111.414-1.414L8,8.707l3.536-3.535a1,1,0,111.414,1.414z
                    fill=var(--text-neutral-tertiary,,rgba(44,,56,,82,,0.6))
                    fill-rule=evenodd
                  />
                </svg>
              </span>
            </span>
            <span
              class=
        display: inline-flex;
        align-items: center;

        .icon-inner {
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .icon-inner + span,
        span + .icon-inner.suffix {
          margin-left: 4px;
        }
        &.is-rotate {
          img,
          svg {
            animation: rotate 680ms linear infinite;
          }
        }
      ,icon-wrapper,select-error-suffix
            >
              <span
                class=icon-inner
              >
                <svg
                  data-testid=ArrowChevronDown16BoldTertiaryIcon
                  fill=none
                  height=16
                  width=16
                  xmlns=http://www.w3.org/2000/svg
                >
                  <path
                    clip-rule=evenodd
                    d=M12.95,6.586L9.13,10.404l-.019.02c-.383.383-.578.576-.803.649a1,1,0,01-.618,0c-.228-.075-.426-.273-.822-.669L3.05,6.586a1,1,0,111.414-1.414L8,8.707l3.536-3.535a1,1,0,111.414,1.414z
                    fill=var(--text-neutral-tertiary,,rgba(44,,56,,82,,0.6))
                    fill-rule=evenodd
                  />
                </svg>
              </span>
            </span>
            <span
              class=
        display: inline-flex;
        align-items: center;

        .icon-inner {
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .icon-inner + span,
        span + .icon-inner.suffix {
          margin-left: 4px;
        }
        &.is-rotate {
          img,
          svg {
            animation: rotate 680ms linear infinite;
          }
        }
      ,icon-wrapper,select-error-hover-suffix
            >
              <span
                class=icon-inner
              >
                <svg
                  data-testid=ArrowChevronDown16BoldSecondaryIcon
                  fill=none
                  height=16
                  width=16
                  xmlns=http://www.w3.org/2000/svg
                >
                  <path
                    clip-rule=evenodd
                    d=M12.95,6.586L9.13,10.404l-.019.02c-.383.383-.578.576-.803.649a1,1,0,01-.618,0c-.228-.075-.426-.273-.822-.669L3.05,6.586a1,1,0,111.414-1.414L8,8.707l3.536-3.535a1,1,0,111.414,1.414z
                    fill=var(--text-neutral-secondary,,rgba(44,,56,,82,,0.75))
                    fill-rule=evenodd
                  />
                </svg>
              </span>
            </span>
            <span
              class=
        display: inline-flex;
        align-items: center;

        .icon-inner {
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .icon-inner + span,
        span + .icon-inner.suffix {
          margin-left: 4px;
        }
        &.is-rotate {
          img,
          svg {
            animation: rotate 680ms linear infinite;
          }
        }
      ,icon-wrapper,select-error-active-suffix
            >
              <span
                class=icon-inner
              >
                <svg
                  data-testid=ArrowChevronDown16BoldSecondaryIcon
                  fill=none
                  height=16
                  width=16
                  xmlns=http://www.w3.org/2000/svg
                >
                  <path
                    clip-rule=evenodd
                    d=M12.95,6.586L9.13,10.404l-.019.02c-.383.383-.578.576-.803.649a1,1,0,01-.618,0c-.228-.075-.426-.273-.822-.669L3.05,6.586a1,1,0,111.414-1.414L8,8.707l3.536-3.535a1,1,0,111.414,1.414z
                    fill=var(--text-neutral-secondary,,rgba(44,,56,,82,,0.75))
                    fill-rule=evenodd
                  />
                </svg>
              </span>
            </span>
            <span
              class=
        display: inline-flex;
        align-items: center;

        .icon-inner {
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .icon-inner + span,
        span + .icon-inner.suffix {
          margin-left: 4px;
        }
        &.is-rotate {
          img,
          svg {
            animation: rotate 680ms linear infinite;
          }
        }
      ,icon-wrapper,select-error-expanded-suffix
            >
              <span
                class=icon-inner
              >
                <svg
                  data-testid=ArrowChevronUp16BoldSecondaryIcon
                  fill=none
                  height=16
                  width=16
                  xmlns=http://www.w3.org/2000/svg
                >
                  <path
                    d=M12.243,9.06a1,1,0,01-1.415,1.415L8,7.647l-2.828,2.828a1,1,0,01-1.415-1.414L6.87,5.95c.396-.396.594-.594.822-.669a1,1,0,01.618,0c.228.075.426.273.822.669l3.112,3.11z
                    fill=var(--text-neutral-secondary,,rgba(44,,56,,82,,0.75))
                  />
                </svg>
              </span>
            </span>
            <span
              class=
        display: inline-flex;
        align-items: center;

        .icon-inner {
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .icon-inner + span,
        span + .icon-inner.suffix {
          margin-left: 4px;
        }
        &.is-rotate {
          img,
          svg {
            animation: rotate 680ms linear infinite;
          }
        }
      ,icon-wrapper,select-error-expanded-search-suffix
            >
              <span
                class=icon-inner
              >
                <svg
                  data-testid=Search16SecondaryIcon
                  fill=none
                  height=16
                  width=16
                  xmlns=http://www.w3.org/2000/svg
                >
                  <path
                    clip-rule=evenodd
                    d=M10.214,10.83a5,5,0,11.616-.615,1,1,0,011.036.237l2.66,2.66a1,1,0,01-1.414,1.414l-2.66-2.66a1,1,0,01-.238-1.036zM11,7a4,4,0,11-8,0,4,4,0,018,0z
                    fill=var(--text-neutral-tertiary,,rgba(44,,56,,82,,0.6))
                    fill-rule=evenodd
                  />
                </svg>
              </span>
            </span>
            <span
              class=
        display: inline-flex;
        align-items: center;

        .icon-inner {
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .icon-inner + span,
        span + .icon-inner.suffix {
          margin-left: 4px;
        }
        &.is-rotate {
          img,
          svg {
            animation: rotate 680ms linear infinite;
          }
        }
      ,icon-wrapper,select-error-focus-suffix
            >
              <span
                class=icon-inner
              >
                <svg
                  data-testid=ArrowChevronDown16BoldTertiaryIcon
                  fill=none
                  height=16
                  width=16
                  xmlns=http://www.w3.org/2000/svg
                >
                  <path
                    clip-rule=evenodd
                    d=M12.95,6.586L9.13,10.404l-.019.02c-.383.383-.578.576-.803.649a1,1,0,01-.618,0c-.228-.075-.426-.273-.822-.669L3.05,6.586a1,1,0,111.414-1.414L8,8.707l3.536-3.535a1,1,0,111.414,1.414z
                    fill=var(--text-neutral-tertiary,,rgba(44,,56,,82,,0.6))
                    fill-rule=evenodd
                  />
                </svg>
              </span>
            </span>
          </span>
        </div>
      </div>
    `);
  });
});
