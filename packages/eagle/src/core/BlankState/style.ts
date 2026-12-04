import { css } from "@linaria/core";

export const BlankStateWrapper = css`
  width: 100%;
  height: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: var(--text-neutral-quaternary);
  :where(:root[data-theme="dark"]) & {
    color: var(--text-neutral-tertiary);
  }
  &.large {
    max-width: 648px;
  }
  &.medium {
    max-width: 412px;
  }
  &.small {
    max-width: 592px;
  }
  &.area {
    padding: 24px 32px;
    border-radius: 8px;
  }
  &.gray {
    background-color: var(--fill-neutral-trans-1);
    :where(:root[data-theme="dark"]) & {
      background-color: var(--fill-neutral-lightwhite);
    }
  }
  &.white {
    background-color: var(--fill-neutral-lightwhite);
  }
  .title {
    margin-bottom: 4px;
  }
  &.small .title,
  &.area .title {
    margin-bottom: 2px;
  }
  .title,
  .desc {
    word-break: break-all;
    text-align: center;
  }
  .action-button.middle {
    margin-top: 16px;
  }
  .action-button.small {
    margin-top: 8px;
  }
`;
