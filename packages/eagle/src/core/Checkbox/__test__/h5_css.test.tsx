import { render, screen } from "@testing-library/react";
import React from "react";
import { describe, it } from "vitest";

import Checkbox from "..";

describe("Checkbox h5_css", () => {
  it("image", async () => {});

  it.concurrent("h5_css with_children without_description", ({ expect }) => {
    const childrenTestId = "test-children1";
    const { container } = render(
      <Checkbox>
        <div data-testid={childrenTestId}>test children</div>
      </Checkbox>,
    );

    expect(screen.getByTestId(childrenTestId)).toBeInTheDocument();

    expect({
      linaria: true,
      dom: container,
    }).toMatchInlineSnapshot(`
      <div>
        <label
          class=
        color: var(--text-neutral-primary);
        line-height: 22px;
        display: inline-flex;
        .ant-checkbox {   height: 22px;   display: flex;   align-items: center;   top: 0; } .ant-checkbox-checked::after {   border: none; } &.ant-checkbox-wrapper:hover .ant-checkbox-inner, &.ant-checkbox-wrapper.__pseudo-states-hover .ant-checkbox-inner, .ant-checkbox:hover .ant-checkbox-inner {   border-color: var(--stroke-outstanding-base); } .ant-checkbox .ant-checkbox-inner {   border: 1px solid var(--stroke-neutral-trans-4); } .ant-checkbox.ant-checkbox-checked, .ant-checkbox.ant-checkbox-indeterminate {   .ant-checkbox-inner {     border: 1px solid var(--stroke-outstanding-base);   } } .ant-checkbox.ant-checkbox-indeterminate .ant-checkbox-inner {   background: var(--fill-outstanding-base);   &:after {     background-color: var(--text-neutral-ontint);     height: 2px;     width: 10px;     border-radius: 2px;   } } &.ant-checkbox-wrapper-disabled {   opacity: 0.5;   .ant-checkbox-disabled .ant-checkbox-inner {     background: var(--fill-neutral-trans-3);     border-color: var(--stroke-neutral-trans-4) !important;   }   .ant-checkbox-disabled.ant-checkbox-checked .ant-checkbox-inner:after {     border-color: var(--gray-gray-80);   }   .ant-checkbox-disabled.ant-checkbox-indeterminate     .ant-checkbox-inner:after {     background: var(--gray-gray-80);   } } .ant-checkbox + span, .ant-checkbox-disabled + span {   padding: 0;   .main {     display: inline-block;     margin-left: 12px;     color: var(--text-neutral-primary);   }   .sub {     margin-left: 28px;     color: var(--text-neutral-tertiary);   } } &.compact {   .ant-checkbox + span,   .ant-checkbox-disabled + span {     .main {       margin-left: 8px;     }     .sub {       margin-left: 24px;     }   } }
      ,ant-checkbox-wrapper
        >
          <span
            class=ant-checkbox
          >
            <input
              class=ant-checkbox-input
              type=checkbox
              value=
            />
            <span
              class=ant-checkbox-inner
            />
          </span>
          <span>
            <div
              class=main,
        @include Inter();
        font-size: 14px;
        line-height: 22px;

            >
              <div
                data-testid=test-children1
              >
                test children
              </div>
            </div>
          </span>
        </label>
      </div>
    `);
  });

  it.concurrent("h5_css with_children with_description", ({ expect }) => {
    const childrenTestId = "test-children2";
    const descriptionTestId = "test-description2";

    const { container } = render(
      <Checkbox
        description={
          <div data-testid={descriptionTestId}>test description</div>
        }
      >
        <div data-testid={childrenTestId}>test children</div>
      </Checkbox>,
    );

    expect({
      linaria: true,
      dom: container,
    }).toMatchInlineSnapshot(`
      <div>
        <label
          class=
        color: var(--text-neutral-primary);
        line-height: 22px;
        display: inline-flex;
        .ant-checkbox {   height: 22px;   display: flex;   align-items: center;   top: 0; } .ant-checkbox-checked::after {   border: none; } &.ant-checkbox-wrapper:hover .ant-checkbox-inner, &.ant-checkbox-wrapper.__pseudo-states-hover .ant-checkbox-inner, .ant-checkbox:hover .ant-checkbox-inner {   border-color: var(--stroke-outstanding-base); } .ant-checkbox .ant-checkbox-inner {   border: 1px solid var(--stroke-neutral-trans-4); } .ant-checkbox.ant-checkbox-checked, .ant-checkbox.ant-checkbox-indeterminate {   .ant-checkbox-inner {     border: 1px solid var(--stroke-outstanding-base);   } } .ant-checkbox.ant-checkbox-indeterminate .ant-checkbox-inner {   background: var(--fill-outstanding-base);   &:after {     background-color: var(--text-neutral-ontint);     height: 2px;     width: 10px;     border-radius: 2px;   } } &.ant-checkbox-wrapper-disabled {   opacity: 0.5;   .ant-checkbox-disabled .ant-checkbox-inner {     background: var(--fill-neutral-trans-3);     border-color: var(--stroke-neutral-trans-4) !important;   }   .ant-checkbox-disabled.ant-checkbox-checked .ant-checkbox-inner:after {     border-color: var(--gray-gray-80);   }   .ant-checkbox-disabled.ant-checkbox-indeterminate     .ant-checkbox-inner:after {     background: var(--gray-gray-80);   } } .ant-checkbox + span, .ant-checkbox-disabled + span {   padding: 0;   .main {     display: inline-block;     margin-left: 12px;     color: var(--text-neutral-primary);   }   .sub {     margin-left: 28px;     color: var(--text-neutral-tertiary);   } } &.compact {   .ant-checkbox + span,   .ant-checkbox-disabled + span {     .main {       margin-left: 8px;     }     .sub {       margin-left: 24px;     }   } }
      ,ant-checkbox-wrapper
        >
          <span
            class=ant-checkbox
          >
            <input
              class=ant-checkbox-input
              type=checkbox
              value=
            />
            <span
              class=ant-checkbox-inner
            />
          </span>
          <span>
            <div
              class=main,
        @include Inter();
        font-size: 14px;
        line-height: 22px;

            >
              <div
                data-testid=test-children2
              >
                test children
              </div>
            </div>
            <div
              class=sub,
        @include Inter();
        font-size: 12px;
        line-height: 18px;

            >
              <div
                data-testid=test-description2
              >
                test description
              </div>
            </div>
          </span>
        </label>
      </div>
    `);
  });

  it.concurrent("h5_css without_children without_description", ({ expect }) => {
    const { container } = render(<Checkbox />);

    expect({
      linaria: true,
      dom: container,
    }).toMatchInlineSnapshot(`
      <div>
        <label
          class=
        color: var(--text-neutral-primary);
        line-height: 22px;
        display: inline-flex;
        .ant-checkbox {   height: 22px;   display: flex;   align-items: center;   top: 0; } .ant-checkbox-checked::after {   border: none; } &.ant-checkbox-wrapper:hover .ant-checkbox-inner, &.ant-checkbox-wrapper.__pseudo-states-hover .ant-checkbox-inner, .ant-checkbox:hover .ant-checkbox-inner {   border-color: var(--stroke-outstanding-base); } .ant-checkbox .ant-checkbox-inner {   border: 1px solid var(--stroke-neutral-trans-4); } .ant-checkbox.ant-checkbox-checked, .ant-checkbox.ant-checkbox-indeterminate {   .ant-checkbox-inner {     border: 1px solid var(--stroke-outstanding-base);   } } .ant-checkbox.ant-checkbox-indeterminate .ant-checkbox-inner {   background: var(--fill-outstanding-base);   &:after {     background-color: var(--text-neutral-ontint);     height: 2px;     width: 10px;     border-radius: 2px;   } } &.ant-checkbox-wrapper-disabled {   opacity: 0.5;   .ant-checkbox-disabled .ant-checkbox-inner {     background: var(--fill-neutral-trans-3);     border-color: var(--stroke-neutral-trans-4) !important;   }   .ant-checkbox-disabled.ant-checkbox-checked .ant-checkbox-inner:after {     border-color: var(--gray-gray-80);   }   .ant-checkbox-disabled.ant-checkbox-indeterminate     .ant-checkbox-inner:after {     background: var(--gray-gray-80);   } } .ant-checkbox + span, .ant-checkbox-disabled + span {   padding: 0;   .main {     display: inline-block;     margin-left: 12px;     color: var(--text-neutral-primary);   }   .sub {     margin-left: 28px;     color: var(--text-neutral-tertiary);   } } &.compact {   .ant-checkbox + span,   .ant-checkbox-disabled + span {     .main {       margin-left: 8px;     }     .sub {       margin-left: 24px;     }   } }
      ,ant-checkbox-wrapper
        >
          <span
            class=ant-checkbox
          >
            <input
              class=ant-checkbox-input
              type=checkbox
              value=
            />
            <span
              class=ant-checkbox-inner
            />
          </span>
          <span />
        </label>
      </div>
    `);
  });

  it.concurrent("h5_css without_children with_description", ({ expect }) => {
    const descriptionTestId = "test-description4";
    const { container } = render(
      <Checkbox
        description={
          <div data-testid={descriptionTestId}>test description</div>
        }
      />,
    );

    expect(screen.queryByTestId(descriptionTestId)).not.toBeInTheDocument();

    expect({
      linaria: true,
      dom: container,
    }).toMatchInlineSnapshot(`
      <div>
        <label
          class=
        color: var(--text-neutral-primary);
        line-height: 22px;
        display: inline-flex;
        .ant-checkbox {   height: 22px;   display: flex;   align-items: center;   top: 0; } .ant-checkbox-checked::after {   border: none; } &.ant-checkbox-wrapper:hover .ant-checkbox-inner, &.ant-checkbox-wrapper.__pseudo-states-hover .ant-checkbox-inner, .ant-checkbox:hover .ant-checkbox-inner {   border-color: var(--stroke-outstanding-base); } .ant-checkbox .ant-checkbox-inner {   border: 1px solid var(--stroke-neutral-trans-4); } .ant-checkbox.ant-checkbox-checked, .ant-checkbox.ant-checkbox-indeterminate {   .ant-checkbox-inner {     border: 1px solid var(--stroke-outstanding-base);   } } .ant-checkbox.ant-checkbox-indeterminate .ant-checkbox-inner {   background: var(--fill-outstanding-base);   &:after {     background-color: var(--text-neutral-ontint);     height: 2px;     width: 10px;     border-radius: 2px;   } } &.ant-checkbox-wrapper-disabled {   opacity: 0.5;   .ant-checkbox-disabled .ant-checkbox-inner {     background: var(--fill-neutral-trans-3);     border-color: var(--stroke-neutral-trans-4) !important;   }   .ant-checkbox-disabled.ant-checkbox-checked .ant-checkbox-inner:after {     border-color: var(--gray-gray-80);   }   .ant-checkbox-disabled.ant-checkbox-indeterminate     .ant-checkbox-inner:after {     background: var(--gray-gray-80);   } } .ant-checkbox + span, .ant-checkbox-disabled + span {   padding: 0;   .main {     display: inline-block;     margin-left: 12px;     color: var(--text-neutral-primary);   }   .sub {     margin-left: 28px;     color: var(--text-neutral-tertiary);   } } &.compact {   .ant-checkbox + span,   .ant-checkbox-disabled + span {     .main {       margin-left: 8px;     }     .sub {       margin-left: 24px;     }   } }
      ,ant-checkbox-wrapper
        >
          <span
            class=ant-checkbox
          >
            <input
              class=ant-checkbox-input
              type=checkbox
              value=
            />
            <span
              class=ant-checkbox-inner
            />
          </span>
          <span />
        </label>
      </div>
    `);
  });
});
