import ExpandableContainer from "@src/core/ExpandableList/ExpandableContainer";
import ExpandableItem from "@src/core/ExpandableList/ExpandableItem";
import { Meta, StoryFn } from "@storybook/react";
import { Divider } from "antd";
import React, { Fragment } from "react";

import { CustomHeader } from "./CustomHeader.stories";

const values = [1, 2, 3, 4];

export const Template: StoryFn<typeof ExpandableContainer> = (args) => {
  return (
    <div
      style={{ padding: "20px", background: "var(--pagebackground-grouped)" }}
    >
      <ExpandableContainer {...args}>
        {values.map((v, index) => {
          return (
            <Fragment key={v}>
              <ExpandableItem header={<CustomHeader />}>
                <div>hello custom</div>
              </ExpandableItem>
              {index === values.length - 1 ? null : (
                <Divider style={{ marginTop: "16px", marginBottom: "16px" }} />
              )}
            </Fragment>
          );
        })}
      </ExpandableContainer>
    </div>
  );
};

const meta: Meta<typeof ExpandableContainer> = {
  title: "Core/Expandable List | 可展开收起列表",
  render: Template,
};

export default meta;
