import { css } from "@linaria/core";
import { styled } from "@linaria/react";
import cs from "classnames";
import React, { CSSProperties, forwardRef, PropsWithChildren } from "react";

interface IProps {
  shadow?: boolean;
  className?: string;
  style?: CSSProperties;
}

const boxShadow = css`
  box-shadow: var(--effect-shadow-dashboardCard-normal);
`;

const Wrapper = forwardRef<
  HTMLDivElement,
  PropsWithChildren<IProps & React.DOMAttributes<HTMLDivElement>>
>((props) => {
  const { children, className, shadow, ...otherProps } = props;
  return (
    <div className={cs({ [boxShadow]: shadow }, className)} {...otherProps}>
      {children}
    </div>
  );
});
const CardWrapper = styled(Wrapper)`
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
`;

export default CardWrapper;
