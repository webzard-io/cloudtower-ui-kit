import { css } from "@linaria/core";

export const BlankStateWrapper = css`
  width: 100%;
  height: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: var(--text-neutral-secondary);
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
  }
  &.white {
    background-color: var(--fill-neutral-lightwhite);
  }
  .title {
    margin-bottom: 4px;
    color: var(--text-neutral-secondary);
  }
  &.small .title,
  &.area .title {
    margin-bottom: 2px;
  }
  .title,
  .desc {
    word-break: normal;
    overflow-wrap: break-word;
    text-align: center;
  }
  .desc {
    color: var(--text-neutral-tertiary);
  }
  /*
   * Keep these modifiers component-specific: a bare middle class is also used
   * by descendant selectors such as WizardBody's middle flex column and
   * ImmersiveDialog's body, which would otherwise stretch the action button.
   */
  .action-button.action-button-middle {
    margin-top: 16px;
  }
  .action-button.action-button-small {
    margin-top: 8px;
  }
`;

export const BlankStateDarkBackground = css`
  &.gray {
    background-color: var(--fill-neutral-lightwhite);
  }
`;
