import { render } from "@testing-library/react";
import React from "react";
import { describe, it } from "vitest";

import SimplePagination from "..";

describe("SimplePagination h5_css", () => {
  it("h5_css first page", ({ expect }) => {
    const { container } = render(
      <SimplePagination current={1} count={300000} size={50} />,
    );

    expect({
      linaria: true,
      dom: container,
    }).toMatchInlineSnapshot(`
      <div>
        <div
          class=
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 10px 0;
        color: var(--text-neutral-tertiary);
        font-size: 12px;
        line-height: 24px;

        .pagination-left {
          padding: 2px 8px;
        }

        .dropdown-trigger {
          display: flex;
          align-items: center;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s ease;

          &:hover {
            background: var(--fill-neutral-trans-3);
            color: var(--text-colorful-outstanding);
          }
          .icon-inner {
            margin-left: 4px;
          }
        }

        .pagination-right {
          display: flex;
          align-items: center;
          color: var(--text-colorful-outstanding);
          font-weight: bold;
          .icon-inner {
            margin-left: 4px;
          }
          .prev-btn,
          .next-btn {
            padding: 0 8px;
            > span {
              color: var(--text-colorful-outstanding);
            }
          }

          .next-btn {
            .icon-inner {
              transform: rotate(180deg);
            }
          }
        }
      ,pagination-wrapper
        >
          <span
            class=
        @include Inter();
        font-size: 13px;
        line-height: 20px;

          >
            共 300000 项
          </span>
          <span
            class=pagination-right
          >
            <div
              class=ant-input-number,ant-input-number-sm,
        @include Inter();
        font-size: 13px;
        line-height: 20px;
      ,
        height: 24px;
        width: 56px !important;
        margin-right: 4px;
      ,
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
        font-size: 12px;
        line-height: 18px;
      ,
        .ant-input-number-handler-wrap {
          display: var(--ai7qkf2-0);
        }
        .ant-input-number-input-wrap {
          display: inline-flex;
          line-height: 1.5715;
          height: 100%;
          width: 100%;
        }

        .ant-input-number-input-wrap::after {
          content: var(--ai7qkf2-1);
          display: var(--ai7qkf2-2);
          flex: none;
          align-items: center;
          margin-left: 4px;
          padding: 5px 12px 5px 0;
          color: var(--text-neutral-secondary);
        }

        .ant-input-number-input-wrap::before {
          content: var(--ai7qkf2-3);
          display: var(--ai7qkf2-4);
          flex: none;
          align-items: center;
          margin-right: 4px;
          cursor: auto;
          color: var(--text-neutral-tertiary);
        }

        .ant-input-group.ant-input-group-compact > & {
          border-radius: 0;
        }

        &.ant-input-number {
          width: 100%;
          border-radius: 6px;
        }
        &.ant-input-number:not([disabled]):not(.ant-input-number-disabled) {
          &:focus,
          &:active,
          &.ant-input-number-focused {
            &.ant-input-number {
              border-color: var(--stroke-outstanding-base);
              box-shadow: var(--effect-outline-activeFocus);
              z-index: $input-hover-index;
            }
          }
          &.error {
            &:hover,
            &.ant-input-number-focused {
              &.ant-input-number {
                border-color: var(--stroke-serious-base);
                box-shadow: var(--effect-outline-error);
              }
            }
          }
        }

        .ant-input-number-input {
          height: 30px;
          border: 1px;
          padding: 5px 12px;
          font-size: inherit;
        }

        &.ant-input-number-lg input {
          height: 38px;
          border: 1px;
          padding: 8px 16px;
        }

        &.ant-input-number-sm input {
          height: 22px;
          border: 1px;
          padding: 2px 8px;
        }

              style=--ai7qkf2-0:,none;,--ai7qkf2-1:,"";,--ai7qkf2-2:,none;,--ai7qkf2-3:,"";,--ai7qkf2-4:,none;
            >
              <div
                class=ant-input-number-handler-wrap
              >
                <span
                  aria-label=Increase,Value
                  class=ant-input-number-handler,ant-input-number-handler-up
                  role=button
                  unselectable=on
                >
                  <span
                    aria-label=up
                    class=anticon,anticon-up,ant-input-number-handler-up-inner
                    role=img
                  >
                    <svg
                      aria-hidden=true
                      data-icon=up
                      fill=currentColor
                      focusable=false
                      height=1em
                      viewBox=64,64,896,896
                      width=1em
                    >
                      <path
                        d=M890.5,755.3L537.9,269.2c-12.8-17.6-39-17.6-51.7,0L133.5,755.3A8,8,0,00140,768h75c5.1,0,9.9-2.5,12.9-6.6L512,369.8l284.1,391.6c3,4.1,7.8,6.6,12.9,6.6h75c6.5,0,10.3-7.4,6.5-12.7z
                      />
                    </svg>
                  </span>
                </span>
                <span
                  aria-label=Decrease,Value
                  class=ant-input-number-handler,ant-input-number-handler-down
                  role=button
                  unselectable=on
                >
                  <span
                    aria-label=down
                    class=anticon,anticon-down,ant-input-number-handler-down-inner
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
              <div
                class=ant-input-number-input-wrap
              >
                <input
                  aria-valuemax=9007199254740991
                  aria-valuemin=-9007199254740991
                  aria-valuenow=1
                  autocomplete=off
                  class=ant-input-number-input
                  max=9007199254740991
                  min=-9007199254740991
                  role=spinbutton
                  step=1
                  value=1
                />
              </div>
            </div>
            <span
              class=
                    color: var(--text-neutral-tertiary);
                  ,
        @include Inter();
        @include Uppercase();
        font-size: 13px;
        line-height: 20px;

            >
              / 6000
            </span>
            <button
              class=ant-btn,next-btn,
        &.ant-btn-icon-only {
          justify-content: center;
        }
        &.ant-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 32px;
          border-radius: 6px;
          line-height: 22px;
          transition:
            transform 160ms ease,
            background 160ms ease,
            opacity 160ms ease;
          transform: scale(var(--scale)) translateY(var(--transY)) translateZ(0);

          padding: 5px 12px;

          &.ant-btn-lg {
            height: 40px;
            line-height: 24px;
            padding: 8px 16px;
          }

          &.ant-btn-sm {
            height: 24px;
            line-height: 20px;
            padding: 2px 8px;
          }

          &.ant-btn-link {
            padding: 0;
          }

          &.ant-btn-circle,
          &.ant-btn-circle-outline {
            border-radius: 50%;
          }
        }

        .ant-btn-loading-icon span.anticon {
          margin-right: 8px;
          padding-right: 0px;
        }

        &.ant-btn.ant-btn-primary,
        &.ant-btn.ant-btn-secondary,
        &.ant-btn.ant-btn-tertiary,
        &.ant-btn.ant-btn-ordinary,
        &.ant-btn.ant-btn-ordinary-onTint,
        &.ant-btn.ant-btn-quiet {
          color: var(--color, var(--text-neutral-primary));
          font-weight: var(--font-weight);
          background: var(--background-color, var(--fill-neutral-white));
          border-width: var(--border-width, 1px);
          border-color: var(--border-color, var(--stroke-neutral-opaque-2));

          &[ant-click-animating-without-extra-node="true"]:after {
            display: none;
          }

          .anticon {
            color: var(--color, inherit);
          }

          &:hover,
          &.__pseudo-states-hover {
            background: var(--background-color-hover, var(--background-color));
            border-color: var(--border-color-hover, var(--border-color, transparent));
          }

          &:active,
          &.__pseudo-states-active {
            --scale: 1;
            --transY: 1px;
            background: var(--background-color-active, var(--background-color));
            border-color: var(
              --border-color-active,
              var(--border-color, transparent)
            );
          }

          &:focus,
          &.__pseudo-states-focus {
            background: var(--background-color-focus, var(--background-color));
            box-shadow: 0 0 0px 4px var(--box-shadow-color-focus);
            border-color: var(--border-color-focus, var(--border-color, transparent));
          }

          &[disabled],
          &[disabled]:hover,
          &[disabled]:focus,
          &[disabled]:active {
            color: var(--color-disabled, var(--color));
            background: var(--background-color-disabled, var(--background-color));
            border-color: var(
              --border-color-disabled,
              var(--border-color, transparent)
            );
            opacity: 0.5;
            --transY: 0;
          }
        }

        &.ant-btn-link {
          &[disabled] {
            color: var(--text-colorful-outstanding);
            opacity: 0.5;
          }

          &:hover,
          &:focus {
            color: var(--link-outstandinghover);
          }

          &:active {
            color: var(--link-outstandingactive);
          }
        }

        &.ant-btn-primary {
          --color: var(--text-neutral-ontint);
          --font-weight: bold;
          --border-width: 0;

          --background-color: var(--fill-outstanding-base);
          --background-color-hover: var(--fill-outstanding-bright);
          --background-color-active: var(--fill-outstanding-dark);
          --background-color-focus: var(--fill-outstanding-base);
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);
        }

        &.ant-btn-primary.ant-btn-dangerous {
          --background-color: var(--fill-serious-base);
          --background-color-hover: var(--fill-serious-bright);
          --background-color-active: var(--fill-serious-dark);
          --background-color-focus: var(--fill-serious-bright);
          --box-shadow-color-focus: var(--fill-serious-lighthover);
        }

        &.ant-btn-primary.btn-primary-orange {
          --background-color: var(--fill-notice-base);
          --background-color-hover: var(--fill-notice-bright);
          --background-color-active: var(--fill-notice-dark);
          --background-color-focus: var(--fill-notice-base);
        }

        &.ant-btn-secondary {
          --color: var(--text-colorful-outstanding);
          --font-weight: bold;
          --border-width: 0;

          --background-color: var(--fill-outstanding-light);
          --background-color-hover: var(--fill-outstanding-lighthover);
          --background-color-active: var(--fill-outstanding-lightactive);
          --background-color-focus: var(--fill-outstanding-light);
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);
        }

        &.ant-btn-secondary.ant-btn-dangerous {
          --color: var(--text-colorful-serious);

          --background-color: var(--fill-serious-light);
          --background-color-hover: var(--fill-serious-lighthover);
          --background-color-active: var(--fill-serious-lightactive);
          --background-color-focus: var(--fill-serious-light);
          --box-shadow-color-focus: var(--fill-serious-lighthover);
        }

        &.ant-btn-secondary.btn-primary-orange {
          --color: var(--text-colorful-notice);
          --background-color: var(--fill-notice-light);
          --background-color-hover: var(--fill-notice-lighthover);
          --background-color-active: var(--fill-notice-lightactive);
          --background-color-focus: var(--fill-notice-light);
        }

        &.ant-btn-tertiary {
          --color: var(--text-colorful-outstanding);
          --font-weight: bold;
          --border-width: 0;

          --background-color: var(--fill-neutral-white);
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);

          box-shadow: none;

          &:not([disabled]),
          &:not(:focus) {
            &:hover,
            &:active,
            &.__pseudo-states-hover,
            &.__pseudo-states-active {
              filter: drop-shadow(0px 2px 8px var(--fill-outstanding-light));
            }
          }
        }

        &.ant-btn-tertiary.ant-btn-dangerous {
          --color: var(--text-colorful-serious);

          --background-color: var(--fill-neutral-white);
          --box-shadow-color-focus: var(--fill-serious-lighthover);

          &:not([disabled]),
          &:not(:focus) {
            &:hover,
            &:active,
            &.__pseudo-states-hover,
            &.__pseudo-states-active {
              filter: drop-shadow(0px 2px 8px var(--fill-serious-light));
            }
          }
        }

        &.ant-btn-tertiary.btn-primary-orange {
          --color: var(--text-colorful-notice);
          --background-color: var(--fill-neutral-white);

          &:not([disabled]),
          &:not(:focus) {
            &:hover,
            &:active,
            &.__pseudo-states-hover,
            &.__pseudo-states-active {
              filter: drop-shadow(0px 2px 8px var(--fill-notice-light));
            }
          }
        }

        &.ant-btn-ordinary {
          --color: var(--text-neutral-super);
          --border-color: var(--stroke-neutral-opaque-3);

          --background-color: var(--fill-neutral-white);
          --background-color-hover: var(--fill-neutral-opaque-2);
          --background-color-active: var(--fill-neutral-opaque-3);
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);

          box-shadow: var(--effect-shadow-button-ordinary);

          &:focus,
          &.__pseudo-states-focus {
            box-shadow: 0 0 0px 4px var(--box-shadow-color-focus);
          }
        }

        &.ant-btn-ordinary.ordinary-blue {
          --color: var(--text-colorful-outstanding);
          --border-color: var(--stroke-outstanding-base);

          --background-color: var(--fill-neutral-white);
          --background-color-hover: #{linear-gradient(
                0deg,
                var(--fill-outstanding-lighthover),
                var(--fill-outstanding-lighthover)
              ),
            var(--fill-neutral-white)};
          --background-color-active: #{linear-gradient(
                0deg,
                var(--fill-outstanding-lightactive),
                var(--fill-outstanding-lightactive)
              ),
            var(--fill-neutral-white)};
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);

          box-shadow: var(--effect-shadow-button-ordinary);
        }

        &.ant-btn-ordinary.ant-btn-dangerous {
          --color: var(--text-colorful-serious);
          --border-color: var(--stroke-serious-base);

          --background-color: var(--fill-neutral-white);
          --background-color-hover: #{linear-gradient(
                0deg,
                var(--fill-serious-lighthover),
                var(--fill-serious-lighthover)
              ),
            var(--fill-neutral-white)};
          --background-color-active: #{linear-gradient(
                0deg,
                var(--fill-serious-lightactive),
                var(--fill-serious-lightactive)
              ),
            var(--fill-neutral-white)};
          --box-shadow-color-focus: var(--fill-serious-lighthover);
        }

        &.ant-btn-ordinary-onTint {
          --color: var(--text-neutral-super);
          --border-color: transparent;

          --background-color: var(--fill-neutral-white);
          --background-color-hover: var(--fill-neutral-trans-3);
          --background-color-active: var(--fill-neutral-trans-4);
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);

          box-shadow: none;
        }

        &.ant-btn-ordinary-onTint.ordinary-blue {
          --color: var(--text-colorful-outstanding);
          --border-color: transparent;

          --background-color: var(--fill-neutral-white);
          --background-color-hover: var(--fill-outstanding-lighthover);
          --background-color-active: var(--fill-outstanding-lightactive);
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);

          box-shadow: none;
        }

        &.ant-btn-ordinary-onTint.ant-btn-dangerous {
          --color: var(--text-colorful-serious);

          --background-color-hover: var(--fill-serious-lighthover);
          --background-color-active: var(--fill-serious-lightactive);
          --box-shadow-color-focus: var(--fill-serious-lighthover);
        }

        &.ant-btn-quiet {
          --color: var(--text-neutral-tertiary);
          --border-width: 0;

          --background-color: transparent;
          --background-color-hover: var(--fill-neutral-trans-3);
          --background-color-active: var(--fill-neutral-trans-4);
          --background-color-focus: var(--fill-neutral-white);
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);
          box-shadow: none;
        }

        &.ant-btn-quiet.ant-btn-dangerous {
          --color: var(--text-colorful-serious);

          --background-color-hover: var(--fill-serious-lighthover);
          --background-color-active: var(--fill-serious-lightactive);
          --box-shadow-color-focus: var(--fill-serious-lighthover);
        }

        &.ant-btn-quiet.quiet-blue {
          --color: var(--text-colorful-outstanding);

          --background-color: transparent;
          --background-color-hover: var(--fill-outstanding-lighthover);
          --background-color-active: var(--fill-outstanding-lightactive);
          --background-color-focus: var(--fill-neutral-white);
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);
        }

        .button-prefix-icon {
          margin-right: 8px;
          display: inline-flex;
        }
        .button-suffix-icon {
          margin-left: 8px;
          display: inline-flex;
        }
        .icon-wrapper {
          display: flex;
          justify-content: center;
        }
      ,
        @include Inter();
        font-size: 13px;
        line-height: 20px;
      ,ant-btn-quiet,ant-btn-icon-only,ant-btn-sm
              style=margin-left:,8px;
              type=button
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
      ,icon-wrapper
              >
                <span
                  class=icon-inner
                >
                  <svg
                    data-testid=ArrowChevronLeftSmall16BoldBlueIcon
                    fill=none
                    height=16
                    width=16
                    xmlns=http://www.w3.org/2000/svg
                  >
                    <path
                      d=M9.06,3.757a1,1,0,011.415,1.414L7.646,8l2.829,2.828a1,1,0,01-1.414,1.415L5.949,9.13c-.396-.396-.594-.594-.668-.822a1,1,0,010-.618c.074-.228.272-.426.668-.822l3.112-3.112z
                      fill=#0080FF
                    />
                  </svg>
                </span>
              </span>
            </button>
          </span>
        </div>
      </div>
    `);
  });

  it("h5_css middle page", ({ expect }) => {
    const { container } = render(
      <SimplePagination current={6000} count={300000} size={50} />,
    );

    expect({
      linaria: true,
      dom: container,
    }).toMatchInlineSnapshot(`
      <div>
        <div
          class=
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 10px 0;
        color: var(--text-neutral-tertiary);
        font-size: 12px;
        line-height: 24px;

        .pagination-left {
          padding: 2px 8px;
        }

        .dropdown-trigger {
          display: flex;
          align-items: center;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s ease;

          &:hover {
            background: var(--fill-neutral-trans-3);
            color: var(--text-colorful-outstanding);
          }
          .icon-inner {
            margin-left: 4px;
          }
        }

        .pagination-right {
          display: flex;
          align-items: center;
          color: var(--text-colorful-outstanding);
          font-weight: bold;
          .icon-inner {
            margin-left: 4px;
          }
          .prev-btn,
          .next-btn {
            padding: 0 8px;
            > span {
              color: var(--text-colorful-outstanding);
            }
          }

          .next-btn {
            .icon-inner {
              transform: rotate(180deg);
            }
          }
        }
      ,pagination-wrapper
        >
          <span
            class=
        @include Inter();
        font-size: 13px;
        line-height: 20px;

          >
            共 300000 项
          </span>
          <span
            class=pagination-right
          >
            <button
              class=ant-btn,prev-btn,
        &.ant-btn-icon-only {
          justify-content: center;
        }
        &.ant-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 32px;
          border-radius: 6px;
          line-height: 22px;
          transition:
            transform 160ms ease,
            background 160ms ease,
            opacity 160ms ease;
          transform: scale(var(--scale)) translateY(var(--transY)) translateZ(0);

          padding: 5px 12px;

          &.ant-btn-lg {
            height: 40px;
            line-height: 24px;
            padding: 8px 16px;
          }

          &.ant-btn-sm {
            height: 24px;
            line-height: 20px;
            padding: 2px 8px;
          }

          &.ant-btn-link {
            padding: 0;
          }

          &.ant-btn-circle,
          &.ant-btn-circle-outline {
            border-radius: 50%;
          }
        }

        .ant-btn-loading-icon span.anticon {
          margin-right: 8px;
          padding-right: 0px;
        }

        &.ant-btn.ant-btn-primary,
        &.ant-btn.ant-btn-secondary,
        &.ant-btn.ant-btn-tertiary,
        &.ant-btn.ant-btn-ordinary,
        &.ant-btn.ant-btn-ordinary-onTint,
        &.ant-btn.ant-btn-quiet {
          color: var(--color, var(--text-neutral-primary));
          font-weight: var(--font-weight);
          background: var(--background-color, var(--fill-neutral-white));
          border-width: var(--border-width, 1px);
          border-color: var(--border-color, var(--stroke-neutral-opaque-2));

          &[ant-click-animating-without-extra-node="true"]:after {
            display: none;
          }

          .anticon {
            color: var(--color, inherit);
          }

          &:hover,
          &.__pseudo-states-hover {
            background: var(--background-color-hover, var(--background-color));
            border-color: var(--border-color-hover, var(--border-color, transparent));
          }

          &:active,
          &.__pseudo-states-active {
            --scale: 1;
            --transY: 1px;
            background: var(--background-color-active, var(--background-color));
            border-color: var(
              --border-color-active,
              var(--border-color, transparent)
            );
          }

          &:focus,
          &.__pseudo-states-focus {
            background: var(--background-color-focus, var(--background-color));
            box-shadow: 0 0 0px 4px var(--box-shadow-color-focus);
            border-color: var(--border-color-focus, var(--border-color, transparent));
          }

          &[disabled],
          &[disabled]:hover,
          &[disabled]:focus,
          &[disabled]:active {
            color: var(--color-disabled, var(--color));
            background: var(--background-color-disabled, var(--background-color));
            border-color: var(
              --border-color-disabled,
              var(--border-color, transparent)
            );
            opacity: 0.5;
            --transY: 0;
          }
        }

        &.ant-btn-link {
          &[disabled] {
            color: var(--text-colorful-outstanding);
            opacity: 0.5;
          }

          &:hover,
          &:focus {
            color: var(--link-outstandinghover);
          }

          &:active {
            color: var(--link-outstandingactive);
          }
        }

        &.ant-btn-primary {
          --color: var(--text-neutral-ontint);
          --font-weight: bold;
          --border-width: 0;

          --background-color: var(--fill-outstanding-base);
          --background-color-hover: var(--fill-outstanding-bright);
          --background-color-active: var(--fill-outstanding-dark);
          --background-color-focus: var(--fill-outstanding-base);
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);
        }

        &.ant-btn-primary.ant-btn-dangerous {
          --background-color: var(--fill-serious-base);
          --background-color-hover: var(--fill-serious-bright);
          --background-color-active: var(--fill-serious-dark);
          --background-color-focus: var(--fill-serious-bright);
          --box-shadow-color-focus: var(--fill-serious-lighthover);
        }

        &.ant-btn-primary.btn-primary-orange {
          --background-color: var(--fill-notice-base);
          --background-color-hover: var(--fill-notice-bright);
          --background-color-active: var(--fill-notice-dark);
          --background-color-focus: var(--fill-notice-base);
        }

        &.ant-btn-secondary {
          --color: var(--text-colorful-outstanding);
          --font-weight: bold;
          --border-width: 0;

          --background-color: var(--fill-outstanding-light);
          --background-color-hover: var(--fill-outstanding-lighthover);
          --background-color-active: var(--fill-outstanding-lightactive);
          --background-color-focus: var(--fill-outstanding-light);
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);
        }

        &.ant-btn-secondary.ant-btn-dangerous {
          --color: var(--text-colorful-serious);

          --background-color: var(--fill-serious-light);
          --background-color-hover: var(--fill-serious-lighthover);
          --background-color-active: var(--fill-serious-lightactive);
          --background-color-focus: var(--fill-serious-light);
          --box-shadow-color-focus: var(--fill-serious-lighthover);
        }

        &.ant-btn-secondary.btn-primary-orange {
          --color: var(--text-colorful-notice);
          --background-color: var(--fill-notice-light);
          --background-color-hover: var(--fill-notice-lighthover);
          --background-color-active: var(--fill-notice-lightactive);
          --background-color-focus: var(--fill-notice-light);
        }

        &.ant-btn-tertiary {
          --color: var(--text-colorful-outstanding);
          --font-weight: bold;
          --border-width: 0;

          --background-color: var(--fill-neutral-white);
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);

          box-shadow: none;

          &:not([disabled]),
          &:not(:focus) {
            &:hover,
            &:active,
            &.__pseudo-states-hover,
            &.__pseudo-states-active {
              filter: drop-shadow(0px 2px 8px var(--fill-outstanding-light));
            }
          }
        }

        &.ant-btn-tertiary.ant-btn-dangerous {
          --color: var(--text-colorful-serious);

          --background-color: var(--fill-neutral-white);
          --box-shadow-color-focus: var(--fill-serious-lighthover);

          &:not([disabled]),
          &:not(:focus) {
            &:hover,
            &:active,
            &.__pseudo-states-hover,
            &.__pseudo-states-active {
              filter: drop-shadow(0px 2px 8px var(--fill-serious-light));
            }
          }
        }

        &.ant-btn-tertiary.btn-primary-orange {
          --color: var(--text-colorful-notice);
          --background-color: var(--fill-neutral-white);

          &:not([disabled]),
          &:not(:focus) {
            &:hover,
            &:active,
            &.__pseudo-states-hover,
            &.__pseudo-states-active {
              filter: drop-shadow(0px 2px 8px var(--fill-notice-light));
            }
          }
        }

        &.ant-btn-ordinary {
          --color: var(--text-neutral-super);
          --border-color: var(--stroke-neutral-opaque-3);

          --background-color: var(--fill-neutral-white);
          --background-color-hover: var(--fill-neutral-opaque-2);
          --background-color-active: var(--fill-neutral-opaque-3);
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);

          box-shadow: var(--effect-shadow-button-ordinary);

          &:focus,
          &.__pseudo-states-focus {
            box-shadow: 0 0 0px 4px var(--box-shadow-color-focus);
          }
        }

        &.ant-btn-ordinary.ordinary-blue {
          --color: var(--text-colorful-outstanding);
          --border-color: var(--stroke-outstanding-base);

          --background-color: var(--fill-neutral-white);
          --background-color-hover: #{linear-gradient(
                0deg,
                var(--fill-outstanding-lighthover),
                var(--fill-outstanding-lighthover)
              ),
            var(--fill-neutral-white)};
          --background-color-active: #{linear-gradient(
                0deg,
                var(--fill-outstanding-lightactive),
                var(--fill-outstanding-lightactive)
              ),
            var(--fill-neutral-white)};
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);

          box-shadow: var(--effect-shadow-button-ordinary);
        }

        &.ant-btn-ordinary.ant-btn-dangerous {
          --color: var(--text-colorful-serious);
          --border-color: var(--stroke-serious-base);

          --background-color: var(--fill-neutral-white);
          --background-color-hover: #{linear-gradient(
                0deg,
                var(--fill-serious-lighthover),
                var(--fill-serious-lighthover)
              ),
            var(--fill-neutral-white)};
          --background-color-active: #{linear-gradient(
                0deg,
                var(--fill-serious-lightactive),
                var(--fill-serious-lightactive)
              ),
            var(--fill-neutral-white)};
          --box-shadow-color-focus: var(--fill-serious-lighthover);
        }

        &.ant-btn-ordinary-onTint {
          --color: var(--text-neutral-super);
          --border-color: transparent;

          --background-color: var(--fill-neutral-white);
          --background-color-hover: var(--fill-neutral-trans-3);
          --background-color-active: var(--fill-neutral-trans-4);
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);

          box-shadow: none;
        }

        &.ant-btn-ordinary-onTint.ordinary-blue {
          --color: var(--text-colorful-outstanding);
          --border-color: transparent;

          --background-color: var(--fill-neutral-white);
          --background-color-hover: var(--fill-outstanding-lighthover);
          --background-color-active: var(--fill-outstanding-lightactive);
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);

          box-shadow: none;
        }

        &.ant-btn-ordinary-onTint.ant-btn-dangerous {
          --color: var(--text-colorful-serious);

          --background-color-hover: var(--fill-serious-lighthover);
          --background-color-active: var(--fill-serious-lightactive);
          --box-shadow-color-focus: var(--fill-serious-lighthover);
        }

        &.ant-btn-quiet {
          --color: var(--text-neutral-tertiary);
          --border-width: 0;

          --background-color: transparent;
          --background-color-hover: var(--fill-neutral-trans-3);
          --background-color-active: var(--fill-neutral-trans-4);
          --background-color-focus: var(--fill-neutral-white);
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);
          box-shadow: none;
        }

        &.ant-btn-quiet.ant-btn-dangerous {
          --color: var(--text-colorful-serious);

          --background-color-hover: var(--fill-serious-lighthover);
          --background-color-active: var(--fill-serious-lightactive);
          --box-shadow-color-focus: var(--fill-serious-lighthover);
        }

        &.ant-btn-quiet.quiet-blue {
          --color: var(--text-colorful-outstanding);

          --background-color: transparent;
          --background-color-hover: var(--fill-outstanding-lighthover);
          --background-color-active: var(--fill-outstanding-lightactive);
          --background-color-focus: var(--fill-neutral-white);
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);
        }

        .button-prefix-icon {
          margin-right: 8px;
          display: inline-flex;
        }
        .button-suffix-icon {
          margin-left: 8px;
          display: inline-flex;
        }
        .icon-wrapper {
          display: flex;
          justify-content: center;
        }
      ,
        @include Inter();
        font-size: 13px;
        line-height: 20px;
      ,ant-btn-quiet,ant-btn-icon-only,ant-btn-sm
              style=margin-right:,8px;
              type=button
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
      ,icon-wrapper
              >
                <span
                  class=icon-inner
                >
                  <svg
                    data-testid=ArrowChevronLeftSmall16BoldBlueIcon
                    fill=none
                    height=16
                    width=16
                    xmlns=http://www.w3.org/2000/svg
                  >
                    <path
                      d=M9.06,3.757a1,1,0,011.415,1.414L7.646,8l2.829,2.828a1,1,0,01-1.414,1.415L5.949,9.13c-.396-.396-.594-.594-.668-.822a1,1,0,010-.618c.074-.228.272-.426.668-.822l3.112-3.112z
                      fill=#0080FF
                    />
                  </svg>
                </span>
              </span>
            </button>
            <div
              class=ant-input-number,ant-input-number-sm,
        @include Inter();
        font-size: 13px;
        line-height: 20px;
      ,
        height: 24px;
        width: 56px !important;
        margin-right: 4px;
      ,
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
        font-size: 12px;
        line-height: 18px;
      ,
        .ant-input-number-handler-wrap {
          display: var(--ai7qkf2-0);
        }
        .ant-input-number-input-wrap {
          display: inline-flex;
          line-height: 1.5715;
          height: 100%;
          width: 100%;
        }

        .ant-input-number-input-wrap::after {
          content: var(--ai7qkf2-1);
          display: var(--ai7qkf2-2);
          flex: none;
          align-items: center;
          margin-left: 4px;
          padding: 5px 12px 5px 0;
          color: var(--text-neutral-secondary);
        }

        .ant-input-number-input-wrap::before {
          content: var(--ai7qkf2-3);
          display: var(--ai7qkf2-4);
          flex: none;
          align-items: center;
          margin-right: 4px;
          cursor: auto;
          color: var(--text-neutral-tertiary);
        }

        .ant-input-group.ant-input-group-compact > & {
          border-radius: 0;
        }

        &.ant-input-number {
          width: 100%;
          border-radius: 6px;
        }
        &.ant-input-number:not([disabled]):not(.ant-input-number-disabled) {
          &:focus,
          &:active,
          &.ant-input-number-focused {
            &.ant-input-number {
              border-color: var(--stroke-outstanding-base);
              box-shadow: var(--effect-outline-activeFocus);
              z-index: $input-hover-index;
            }
          }
          &.error {
            &:hover,
            &.ant-input-number-focused {
              &.ant-input-number {
                border-color: var(--stroke-serious-base);
                box-shadow: var(--effect-outline-error);
              }
            }
          }
        }

        .ant-input-number-input {
          height: 30px;
          border: 1px;
          padding: 5px 12px;
          font-size: inherit;
        }

        &.ant-input-number-lg input {
          height: 38px;
          border: 1px;
          padding: 8px 16px;
        }

        &.ant-input-number-sm input {
          height: 22px;
          border: 1px;
          padding: 2px 8px;
        }

              style=--ai7qkf2-0:,none;,--ai7qkf2-1:,"";,--ai7qkf2-2:,none;,--ai7qkf2-3:,"";,--ai7qkf2-4:,none;
            >
              <div
                class=ant-input-number-handler-wrap
              >
                <span
                  aria-label=Increase,Value
                  class=ant-input-number-handler,ant-input-number-handler-up
                  role=button
                  unselectable=on
                >
                  <span
                    aria-label=up
                    class=anticon,anticon-up,ant-input-number-handler-up-inner
                    role=img
                  >
                    <svg
                      aria-hidden=true
                      data-icon=up
                      fill=currentColor
                      focusable=false
                      height=1em
                      viewBox=64,64,896,896
                      width=1em
                    >
                      <path
                        d=M890.5,755.3L537.9,269.2c-12.8-17.6-39-17.6-51.7,0L133.5,755.3A8,8,0,00140,768h75c5.1,0,9.9-2.5,12.9-6.6L512,369.8l284.1,391.6c3,4.1,7.8,6.6,12.9,6.6h75c6.5,0,10.3-7.4,6.5-12.7z
                      />
                    </svg>
                  </span>
                </span>
                <span
                  aria-label=Decrease,Value
                  class=ant-input-number-handler,ant-input-number-handler-down
                  role=button
                  unselectable=on
                >
                  <span
                    aria-label=down
                    class=anticon,anticon-down,ant-input-number-handler-down-inner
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
              <div
                class=ant-input-number-input-wrap
              >
                <input
                  aria-valuemax=9007199254740991
                  aria-valuemin=-9007199254740991
                  aria-valuenow=6000
                  autocomplete=off
                  class=ant-input-number-input
                  max=9007199254740991
                  min=-9007199254740991
                  role=spinbutton
                  step=1
                  value=6000
                />
              </div>
            </div>
            <span
              class=
                    color: var(--text-neutral-tertiary);
                  ,
        @include Inter();
        @include Uppercase();
        font-size: 13px;
        line-height: 20px;

            >
              / 6000
            </span>
          </span>
        </div>
      </div>
    `);
  });

  it("h5_css last page", ({ expect }) => {
    const { container } = render(
      <SimplePagination current={6000} count={300000} size={50} />,
    );

    expect({
      linaria: true,
      dom: container,
    }).toMatchInlineSnapshot(`
      <div>
        <div
          class=
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 10px 0;
        color: var(--text-neutral-tertiary);
        font-size: 12px;
        line-height: 24px;

        .pagination-left {
          padding: 2px 8px;
        }

        .dropdown-trigger {
          display: flex;
          align-items: center;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s ease;

          &:hover {
            background: var(--fill-neutral-trans-3);
            color: var(--text-colorful-outstanding);
          }
          .icon-inner {
            margin-left: 4px;
          }
        }

        .pagination-right {
          display: flex;
          align-items: center;
          color: var(--text-colorful-outstanding);
          font-weight: bold;
          .icon-inner {
            margin-left: 4px;
          }
          .prev-btn,
          .next-btn {
            padding: 0 8px;
            > span {
              color: var(--text-colorful-outstanding);
            }
          }

          .next-btn {
            .icon-inner {
              transform: rotate(180deg);
            }
          }
        }
      ,pagination-wrapper
        >
          <span
            class=
        @include Inter();
        font-size: 13px;
        line-height: 20px;

          >
            共 300000 项
          </span>
          <span
            class=pagination-right
          >
            <button
              class=ant-btn,prev-btn,
        &.ant-btn-icon-only {
          justify-content: center;
        }
        &.ant-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 32px;
          border-radius: 6px;
          line-height: 22px;
          transition:
            transform 160ms ease,
            background 160ms ease,
            opacity 160ms ease;
          transform: scale(var(--scale)) translateY(var(--transY)) translateZ(0);

          padding: 5px 12px;

          &.ant-btn-lg {
            height: 40px;
            line-height: 24px;
            padding: 8px 16px;
          }

          &.ant-btn-sm {
            height: 24px;
            line-height: 20px;
            padding: 2px 8px;
          }

          &.ant-btn-link {
            padding: 0;
          }

          &.ant-btn-circle,
          &.ant-btn-circle-outline {
            border-radius: 50%;
          }
        }

        .ant-btn-loading-icon span.anticon {
          margin-right: 8px;
          padding-right: 0px;
        }

        &.ant-btn.ant-btn-primary,
        &.ant-btn.ant-btn-secondary,
        &.ant-btn.ant-btn-tertiary,
        &.ant-btn.ant-btn-ordinary,
        &.ant-btn.ant-btn-ordinary-onTint,
        &.ant-btn.ant-btn-quiet {
          color: var(--color, var(--text-neutral-primary));
          font-weight: var(--font-weight);
          background: var(--background-color, var(--fill-neutral-white));
          border-width: var(--border-width, 1px);
          border-color: var(--border-color, var(--stroke-neutral-opaque-2));

          &[ant-click-animating-without-extra-node="true"]:after {
            display: none;
          }

          .anticon {
            color: var(--color, inherit);
          }

          &:hover,
          &.__pseudo-states-hover {
            background: var(--background-color-hover, var(--background-color));
            border-color: var(--border-color-hover, var(--border-color, transparent));
          }

          &:active,
          &.__pseudo-states-active {
            --scale: 1;
            --transY: 1px;
            background: var(--background-color-active, var(--background-color));
            border-color: var(
              --border-color-active,
              var(--border-color, transparent)
            );
          }

          &:focus,
          &.__pseudo-states-focus {
            background: var(--background-color-focus, var(--background-color));
            box-shadow: 0 0 0px 4px var(--box-shadow-color-focus);
            border-color: var(--border-color-focus, var(--border-color, transparent));
          }

          &[disabled],
          &[disabled]:hover,
          &[disabled]:focus,
          &[disabled]:active {
            color: var(--color-disabled, var(--color));
            background: var(--background-color-disabled, var(--background-color));
            border-color: var(
              --border-color-disabled,
              var(--border-color, transparent)
            );
            opacity: 0.5;
            --transY: 0;
          }
        }

        &.ant-btn-link {
          &[disabled] {
            color: var(--text-colorful-outstanding);
            opacity: 0.5;
          }

          &:hover,
          &:focus {
            color: var(--link-outstandinghover);
          }

          &:active {
            color: var(--link-outstandingactive);
          }
        }

        &.ant-btn-primary {
          --color: var(--text-neutral-ontint);
          --font-weight: bold;
          --border-width: 0;

          --background-color: var(--fill-outstanding-base);
          --background-color-hover: var(--fill-outstanding-bright);
          --background-color-active: var(--fill-outstanding-dark);
          --background-color-focus: var(--fill-outstanding-base);
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);
        }

        &.ant-btn-primary.ant-btn-dangerous {
          --background-color: var(--fill-serious-base);
          --background-color-hover: var(--fill-serious-bright);
          --background-color-active: var(--fill-serious-dark);
          --background-color-focus: var(--fill-serious-bright);
          --box-shadow-color-focus: var(--fill-serious-lighthover);
        }

        &.ant-btn-primary.btn-primary-orange {
          --background-color: var(--fill-notice-base);
          --background-color-hover: var(--fill-notice-bright);
          --background-color-active: var(--fill-notice-dark);
          --background-color-focus: var(--fill-notice-base);
        }

        &.ant-btn-secondary {
          --color: var(--text-colorful-outstanding);
          --font-weight: bold;
          --border-width: 0;

          --background-color: var(--fill-outstanding-light);
          --background-color-hover: var(--fill-outstanding-lighthover);
          --background-color-active: var(--fill-outstanding-lightactive);
          --background-color-focus: var(--fill-outstanding-light);
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);
        }

        &.ant-btn-secondary.ant-btn-dangerous {
          --color: var(--text-colorful-serious);

          --background-color: var(--fill-serious-light);
          --background-color-hover: var(--fill-serious-lighthover);
          --background-color-active: var(--fill-serious-lightactive);
          --background-color-focus: var(--fill-serious-light);
          --box-shadow-color-focus: var(--fill-serious-lighthover);
        }

        &.ant-btn-secondary.btn-primary-orange {
          --color: var(--text-colorful-notice);
          --background-color: var(--fill-notice-light);
          --background-color-hover: var(--fill-notice-lighthover);
          --background-color-active: var(--fill-notice-lightactive);
          --background-color-focus: var(--fill-notice-light);
        }

        &.ant-btn-tertiary {
          --color: var(--text-colorful-outstanding);
          --font-weight: bold;
          --border-width: 0;

          --background-color: var(--fill-neutral-white);
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);

          box-shadow: none;

          &:not([disabled]),
          &:not(:focus) {
            &:hover,
            &:active,
            &.__pseudo-states-hover,
            &.__pseudo-states-active {
              filter: drop-shadow(0px 2px 8px var(--fill-outstanding-light));
            }
          }
        }

        &.ant-btn-tertiary.ant-btn-dangerous {
          --color: var(--text-colorful-serious);

          --background-color: var(--fill-neutral-white);
          --box-shadow-color-focus: var(--fill-serious-lighthover);

          &:not([disabled]),
          &:not(:focus) {
            &:hover,
            &:active,
            &.__pseudo-states-hover,
            &.__pseudo-states-active {
              filter: drop-shadow(0px 2px 8px var(--fill-serious-light));
            }
          }
        }

        &.ant-btn-tertiary.btn-primary-orange {
          --color: var(--text-colorful-notice);
          --background-color: var(--fill-neutral-white);

          &:not([disabled]),
          &:not(:focus) {
            &:hover,
            &:active,
            &.__pseudo-states-hover,
            &.__pseudo-states-active {
              filter: drop-shadow(0px 2px 8px var(--fill-notice-light));
            }
          }
        }

        &.ant-btn-ordinary {
          --color: var(--text-neutral-super);
          --border-color: var(--stroke-neutral-opaque-3);

          --background-color: var(--fill-neutral-white);
          --background-color-hover: var(--fill-neutral-opaque-2);
          --background-color-active: var(--fill-neutral-opaque-3);
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);

          box-shadow: var(--effect-shadow-button-ordinary);

          &:focus,
          &.__pseudo-states-focus {
            box-shadow: 0 0 0px 4px var(--box-shadow-color-focus);
          }
        }

        &.ant-btn-ordinary.ordinary-blue {
          --color: var(--text-colorful-outstanding);
          --border-color: var(--stroke-outstanding-base);

          --background-color: var(--fill-neutral-white);
          --background-color-hover: #{linear-gradient(
                0deg,
                var(--fill-outstanding-lighthover),
                var(--fill-outstanding-lighthover)
              ),
            var(--fill-neutral-white)};
          --background-color-active: #{linear-gradient(
                0deg,
                var(--fill-outstanding-lightactive),
                var(--fill-outstanding-lightactive)
              ),
            var(--fill-neutral-white)};
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);

          box-shadow: var(--effect-shadow-button-ordinary);
        }

        &.ant-btn-ordinary.ant-btn-dangerous {
          --color: var(--text-colorful-serious);
          --border-color: var(--stroke-serious-base);

          --background-color: var(--fill-neutral-white);
          --background-color-hover: #{linear-gradient(
                0deg,
                var(--fill-serious-lighthover),
                var(--fill-serious-lighthover)
              ),
            var(--fill-neutral-white)};
          --background-color-active: #{linear-gradient(
                0deg,
                var(--fill-serious-lightactive),
                var(--fill-serious-lightactive)
              ),
            var(--fill-neutral-white)};
          --box-shadow-color-focus: var(--fill-serious-lighthover);
        }

        &.ant-btn-ordinary-onTint {
          --color: var(--text-neutral-super);
          --border-color: transparent;

          --background-color: var(--fill-neutral-white);
          --background-color-hover: var(--fill-neutral-trans-3);
          --background-color-active: var(--fill-neutral-trans-4);
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);

          box-shadow: none;
        }

        &.ant-btn-ordinary-onTint.ordinary-blue {
          --color: var(--text-colorful-outstanding);
          --border-color: transparent;

          --background-color: var(--fill-neutral-white);
          --background-color-hover: var(--fill-outstanding-lighthover);
          --background-color-active: var(--fill-outstanding-lightactive);
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);

          box-shadow: none;
        }

        &.ant-btn-ordinary-onTint.ant-btn-dangerous {
          --color: var(--text-colorful-serious);

          --background-color-hover: var(--fill-serious-lighthover);
          --background-color-active: var(--fill-serious-lightactive);
          --box-shadow-color-focus: var(--fill-serious-lighthover);
        }

        &.ant-btn-quiet {
          --color: var(--text-neutral-tertiary);
          --border-width: 0;

          --background-color: transparent;
          --background-color-hover: var(--fill-neutral-trans-3);
          --background-color-active: var(--fill-neutral-trans-4);
          --background-color-focus: var(--fill-neutral-white);
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);
          box-shadow: none;
        }

        &.ant-btn-quiet.ant-btn-dangerous {
          --color: var(--text-colorful-serious);

          --background-color-hover: var(--fill-serious-lighthover);
          --background-color-active: var(--fill-serious-lightactive);
          --box-shadow-color-focus: var(--fill-serious-lighthover);
        }

        &.ant-btn-quiet.quiet-blue {
          --color: var(--text-colorful-outstanding);

          --background-color: transparent;
          --background-color-hover: var(--fill-outstanding-lighthover);
          --background-color-active: var(--fill-outstanding-lightactive);
          --background-color-focus: var(--fill-neutral-white);
          --box-shadow-color-focus: var(--fill-outstanding-lighthover);
        }

        .button-prefix-icon {
          margin-right: 8px;
          display: inline-flex;
        }
        .button-suffix-icon {
          margin-left: 8px;
          display: inline-flex;
        }
        .icon-wrapper {
          display: flex;
          justify-content: center;
        }
      ,
        @include Inter();
        font-size: 13px;
        line-height: 20px;
      ,ant-btn-quiet,ant-btn-icon-only,ant-btn-sm
              style=margin-right:,8px;
              type=button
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
      ,icon-wrapper
              >
                <span
                  class=icon-inner
                >
                  <svg
                    data-testid=ArrowChevronLeftSmall16BoldBlueIcon
                    fill=none
                    height=16
                    width=16
                    xmlns=http://www.w3.org/2000/svg
                  >
                    <path
                      d=M9.06,3.757a1,1,0,011.415,1.414L7.646,8l2.829,2.828a1,1,0,01-1.414,1.415L5.949,9.13c-.396-.396-.594-.594-.668-.822a1,1,0,010-.618c.074-.228.272-.426.668-.822l3.112-3.112z
                      fill=#0080FF
                    />
                  </svg>
                </span>
              </span>
            </button>
            <div
              class=ant-input-number,ant-input-number-sm,
        @include Inter();
        font-size: 13px;
        line-height: 20px;
      ,
        height: 24px;
        width: 56px !important;
        margin-right: 4px;
      ,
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
        font-size: 12px;
        line-height: 18px;
      ,
        .ant-input-number-handler-wrap {
          display: var(--ai7qkf2-0);
        }
        .ant-input-number-input-wrap {
          display: inline-flex;
          line-height: 1.5715;
          height: 100%;
          width: 100%;
        }

        .ant-input-number-input-wrap::after {
          content: var(--ai7qkf2-1);
          display: var(--ai7qkf2-2);
          flex: none;
          align-items: center;
          margin-left: 4px;
          padding: 5px 12px 5px 0;
          color: var(--text-neutral-secondary);
        }

        .ant-input-number-input-wrap::before {
          content: var(--ai7qkf2-3);
          display: var(--ai7qkf2-4);
          flex: none;
          align-items: center;
          margin-right: 4px;
          cursor: auto;
          color: var(--text-neutral-tertiary);
        }

        .ant-input-group.ant-input-group-compact > & {
          border-radius: 0;
        }

        &.ant-input-number {
          width: 100%;
          border-radius: 6px;
        }
        &.ant-input-number:not([disabled]):not(.ant-input-number-disabled) {
          &:focus,
          &:active,
          &.ant-input-number-focused {
            &.ant-input-number {
              border-color: var(--stroke-outstanding-base);
              box-shadow: var(--effect-outline-activeFocus);
              z-index: $input-hover-index;
            }
          }
          &.error {
            &:hover,
            &.ant-input-number-focused {
              &.ant-input-number {
                border-color: var(--stroke-serious-base);
                box-shadow: var(--effect-outline-error);
              }
            }
          }
        }

        .ant-input-number-input {
          height: 30px;
          border: 1px;
          padding: 5px 12px;
          font-size: inherit;
        }

        &.ant-input-number-lg input {
          height: 38px;
          border: 1px;
          padding: 8px 16px;
        }

        &.ant-input-number-sm input {
          height: 22px;
          border: 1px;
          padding: 2px 8px;
        }

              style=--ai7qkf2-0:,none;,--ai7qkf2-1:,"";,--ai7qkf2-2:,none;,--ai7qkf2-3:,"";,--ai7qkf2-4:,none;
            >
              <div
                class=ant-input-number-handler-wrap
              >
                <span
                  aria-label=Increase,Value
                  class=ant-input-number-handler,ant-input-number-handler-up
                  role=button
                  unselectable=on
                >
                  <span
                    aria-label=up
                    class=anticon,anticon-up,ant-input-number-handler-up-inner
                    role=img
                  >
                    <svg
                      aria-hidden=true
                      data-icon=up
                      fill=currentColor
                      focusable=false
                      height=1em
                      viewBox=64,64,896,896
                      width=1em
                    >
                      <path
                        d=M890.5,755.3L537.9,269.2c-12.8-17.6-39-17.6-51.7,0L133.5,755.3A8,8,0,00140,768h75c5.1,0,9.9-2.5,12.9-6.6L512,369.8l284.1,391.6c3,4.1,7.8,6.6,12.9,6.6h75c6.5,0,10.3-7.4,6.5-12.7z
                      />
                    </svg>
                  </span>
                </span>
                <span
                  aria-label=Decrease,Value
                  class=ant-input-number-handler,ant-input-number-handler-down
                  role=button
                  unselectable=on
                >
                  <span
                    aria-label=down
                    class=anticon,anticon-down,ant-input-number-handler-down-inner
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
              <div
                class=ant-input-number-input-wrap
              >
                <input
                  aria-valuemax=9007199254740991
                  aria-valuemin=-9007199254740991
                  aria-valuenow=6000
                  autocomplete=off
                  class=ant-input-number-input
                  max=9007199254740991
                  min=-9007199254740991
                  role=spinbutton
                  step=1
                  value=6000
                />
              </div>
            </div>
            <span
              class=
                    color: var(--text-neutral-tertiary);
                  ,
        @include Inter();
        @include Uppercase();
        font-size: 13px;
        line-height: 20px;

            >
              / 6000
            </span>
          </span>
        </div>
      </div>
    `);
  });
});
