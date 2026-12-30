import { render } from "@testing-library/react";
import { Space } from "antd";
import React from "react";
import { describe, it } from "vitest";

import Radio, { RadioButton, RadioGroup } from "..";

describe("Radio h5_css", () => {
  it("Radio", ({ expect }) => {
    const { container } = render(
      <Space direction="vertical">
        <Radio>Button Title</Radio>
        <Radio checked={true} description="Detail description paragraph here.">
          Button Title
        </Radio>
        <Radio disabled={true}>Button Title</Radio>
        <Radio
          disabled={true}
          checked={true}
          description="Detail description paragraph here."
        >
          Button Title
        </Radio>
      </Space>,
    );

    expect({
      linaria: true,
      dom: container,
    }).toMatchInlineSnapshot(`
      <div>
        <div
          class=ant-space,ant-space-vertical
        >
          <div
            class=ant-space-item
            style=margin-bottom:,8px;
          >
            <label
              class=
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
      ,ant-radio-wrapper
            >
              <span
                class=ant-radio
              >
                <input
                  class=ant-radio-input
                  data-test=undefined
                  type=radio
                  value=
                />
                <span
                  class=ant-radio-inner
                />
              </span>
              <span>
                Button Title
              </span>
            </label>
          </div>
          <div
            class=ant-space-item
            style=margin-bottom:,8px;
          >
            <label
              class=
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
      ,ant-radio-wrapper,ant-radio-wrapper-checked
            >
              <span
                class=ant-radio,ant-radio-checked
              >
                <input
                  checked=
                  class=ant-radio-input
                  data-test=undefined
                  type=radio
                  value=
                />
                <span
                  class=ant-radio-inner
                />
              </span>
              <span>
                Button Title
                <div
                  class=radio-description,
        @include Inter();
        font-size: 12px;
        line-height: 18px;

                >
                  Detail description paragraph here.
                </div>
              </span>
            </label>
          </div>
          <div
            class=ant-space-item
            style=margin-bottom:,8px;
          >
            <label
              class=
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
      ,ant-radio-wrapper,ant-radio-wrapper-disabled
            >
              <span
                class=ant-radio,ant-radio-disabled
              >
                <input
                  class=ant-radio-input
                  data-test=undefined
                  disabled=
                  type=radio
                  value=
                />
                <span
                  class=ant-radio-inner
                />
              </span>
              <span>
                Button Title
              </span>
            </label>
          </div>
          <div
            class=ant-space-item
          >
            <label
              class=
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
      ,ant-radio-wrapper,ant-radio-wrapper-checked,ant-radio-wrapper-disabled
            >
              <span
                class=ant-radio,ant-radio-checked,ant-radio-disabled
              >
                <input
                  checked=
                  class=ant-radio-input
                  data-test=undefined
                  disabled=
                  type=radio
                  value=
                />
                <span
                  class=ant-radio-inner
                />
              </span>
              <span>
                Button Title
                <div
                  class=radio-description,
        @include Inter();
        font-size: 12px;
        line-height: 18px;

                >
                  Detail description paragraph here.
                </div>
              </span>
            </label>
          </div>
        </div>
      </div>
    `);
  });

  it("RadioGroup", ({ expect }) => {
    const { container } = render(
      <Space direction="vertical">
        <RadioGroup defaultValue={1}>
          <RadioButton value={1}>Label</RadioButton>
          <RadioButton value={2}>Label</RadioButton>
          <RadioButton value={3}>Label</RadioButton>
        </RadioGroup>
      </Space>,
    );

    expect({
      linaria: true,
      dom: container,
    }).toMatchInlineSnapshot(`
      <div>
        <div
          class=ant-space,ant-space-vertical
        >
          <div
            class=ant-space-item
          >
            <div
              class=ant-radio-group,ant-radio-group-outline,
        & .ant-radio-button-wrapper:first-child {
          border-radius: 5px 0 0 5px;
        }
        & .ant-radio-button-wrapper:last-child {
          border-radius: 0 5px 5px 0;
        }

            >
              <label
                class=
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
      ,ant-radio-button-wrapper,ant-radio-button-wrapper-checked
              >
                <span
                  class=ant-radio-button,ant-radio-button-checked
                >
                  <input
                    checked=
                    class=ant-radio-button-input
                    type=radio
                    value=1
                  />
                  <span
                    class=ant-radio-button-inner
                  />
                </span>
                <span>
                  Label
                </span>
              </label>
              <label
                class=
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
      ,ant-radio-button-wrapper
              >
                <span
                  class=ant-radio-button
                >
                  <input
                    class=ant-radio-button-input
                    type=radio
                    value=2
                  />
                  <span
                    class=ant-radio-button-inner
                  />
                </span>
                <span>
                  Label
                </span>
              </label>
              <label
                class=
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
      ,ant-radio-button-wrapper
              >
                <span
                  class=ant-radio-button
                >
                  <input
                    class=ant-radio-button-input
                    type=radio
                    value=3
                  />
                  <span
                    class=ant-radio-button-inner
                  />
                </span>
                <span>
                  Label
                </span>
              </label>
            </div>
          </div>
        </div>
      </div>
    `);
  });
});
