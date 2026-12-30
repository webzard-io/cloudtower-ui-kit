import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";

import { mountTest } from "../../../utils/testSuit";
import Card, { CardProps } from "..";

const defaultProps: CardProps = {
  title: "title-string",
  subInfo: "subinfo-string",
  className: "class-string",
};

const bodyContent = "body-string";

mountTest(<Card {...defaultProps}>{bodyContent}</Card>, "card");

describe("ui unit test - card", () => {
  it("test card render without props title", () => {
    const { container } = render(<Card {...defaultProps}>{bodyContent}</Card>);
    expect({
      linaria: true,
      dom: container,
    }).toMatchInlineSnapshot(`
      <div>
        <div
          class=
        box-shadow: var(--effect-shadow-dashboardCard-normal);
      ,card-wrapper,class-string,
        border-radius: 8px;
        background-color: var(--fill-neutral-white);
        &.hoverable {
          cursor: pointer;

          &:hover {
            transition: all 200ms ease;
            box-shadow: var(--effect-shadow-dashboardCard-hoverFloat);
            transform: translateY(-4px);
          }
        }

        >
          <div
            class=card-title,
        color: var(--text-neutral-primary);
        padding: 7px 12px;
        display: flex;
        justify-content: space-between;
        align-items: center;

        &.has-arrow {
          padding-left: 10px;

          .title-wrapper {
            cursor: pointer;
            color: var(--text-neutral-primary);

            &.is-open {
              color: var(--text-neutral-primary);
              font-weight: 600;

              .collapse-arrow {
                transform: rotate(90deg);
              }
            }
          }
        }

        .sub-info {
          font-size: 12px;
          line-height: 18px;
        }

        .title-wrapper {
          display: flex;
          align-items: center;
          user-select: none;
          flex-grow: 1;
          font-size: 12px;
          line-height: 18px;
          color: var(--text-neutral-primary);
          font-weight: 700;
        }

        .collapse-arrow {
          transition: all 50ms ease-out 0ms;
          margin-right: 2px;
        }

          >
            <div
              class=title-wrapper
            >
              title-string
            </div>
            <div
              class=sub-info
            >
              subinfo-string
            </div>
          </div>
          <div
            class=card-body,
        padding: 0 12px 14px 12px;

          >
            body-string
          </div>
        </div>
      </div>
    `);
  });
  it("test card would not collapse if the collapsible is false", () => {
    render(<Card {...defaultProps}>{bodyContent}</Card>);
    expect(screen.getByText(bodyContent)).not.toBeNull();
    fireEvent.click(screen.getByText(defaultProps.title as string));
    expect(screen.getByText(bodyContent)).not.toBeNull();
  });
  it("test it can invoke collapse if the collapsible is true", () => {
    render(
      <Card {...defaultProps} collapsible={true}>
        {bodyContent}
      </Card>,
    );
    fireEvent.click(screen.getByText(defaultProps.title as string));
    expect(screen.getByText(bodyContent)).not.toBeNull();
  });
});
