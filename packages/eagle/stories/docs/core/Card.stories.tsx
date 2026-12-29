import Card, { CardProps } from "@src/core/Card";
import React from "react";
// More on default export: https://storybook.js.org/docs/react/writing-stories/introduction#default-export
const meta = {
  title: "Core/Card",
  render: Card,
  args: {},
};

export default meta;

const containerStyle = {
  padding: "20px",
  backgroundColor: "var(--pagebackground-grouped)",
};

export const DefaultCard = (args: CardProps) => {
  return (
    <div style={containerStyle}>
      <Card {...args}>Hello World</Card>
    </div>
  );
};

export const WithTitle = (args: CardProps) => {
  return (
    <div style={containerStyle}>
      <Card title={"hello"} {...args}>
        Hello World
      </Card>
    </div>
  );
};

export const Collapsible = (args: CardProps) => {
  return (
    <div style={containerStyle}>
      <Card title={"hello"} collapsible={true} {...args}>
        Hello World
      </Card>
    </div>
  );
};

export const NoShadow = (args: CardProps) => {
  return (
    <div style={containerStyle}>
      <Card shadow={false} {...args}>
        Hello World
      </Card>
    </div>
  );
};

export const Hoverable = (args: CardProps) => {
  return (
    <div style={containerStyle}>
      <Card
        hoverable={true}
        {...args}
        onClick={() => {
          alert("card click");
        }}
      >
        Hello World
      </Card>
    </div>
  );
};
