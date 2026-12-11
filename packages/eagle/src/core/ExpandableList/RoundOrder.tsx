import { css } from "@linaria/core";
import { Typo } from "@src/core/Typo";
import React, { PropsWithChildren } from "react";
const RoundedOrderStyle = css`
  display: flex;
  align-items: center;
  .order {
    height: 24px;
    width: 24px;
    border-radius: 20px;
    color: var(--text-colorful-outstanding);
    background: var(--fill-outstanding-light);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 6px;
  }
`;

interface IProps {
  order?: number;
}

const RoundedOrder = (props: PropsWithChildren<IProps>) => {
  const { children, order } = props;
  return (
    <div className={RoundedOrderStyle}>
      {order != null ? (
        <span className="order">
          <span className={Typo.Label.l2_bold}>{order}</span>
        </span>
      ) : null}
      {children}
    </div>
  );
};

export default RoundedOrder;
