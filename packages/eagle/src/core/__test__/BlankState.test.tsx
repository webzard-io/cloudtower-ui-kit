import { render, screen } from "@testing-library/react";
import React from "react";

import BlankState from "../BlankState";
import { BlankStateDarkBackground } from "../BlankState/style";
import { ConfigProvider } from "../ConfigProvider";

afterEach(() => {
  delete document.documentElement.dataset.theme;
});

it("updates the gray background with the Provider theme without changing the root", () => {
  document.documentElement.dataset.theme = "light";
  const blank = (
    <BlankState data-testid="blank" title="No data" backgroundColor="gray" />
  );
  const { rerender } = render(
    <ConfigProvider theme="light">{blank}</ConfigProvider>,
  );
  expect(screen.getByTestId("blank")).not.toHaveClass(BlankStateDarkBackground);

  rerender(<ConfigProvider theme="dark">{blank}</ConfigProvider>);
  expect(screen.getByTestId("blank")).toHaveClass(BlankStateDarkBackground);
  expect(document.documentElement.dataset.theme).toBe("light");

  rerender(<ConfigProvider theme="light">{blank}</ConfigProvider>);
  expect(screen.getByTestId("blank")).not.toHaveClass(BlankStateDarkBackground);
});

it("keeps a nested light Provider isolated from the dark host", () => {
  document.documentElement.dataset.theme = "dark";
  render(
    <ConfigProvider theme="dark">
      <BlankState data-testid="host" title="Host" backgroundColor="gray" />
      <ConfigProvider theme="light">
        <BlankState
          data-testid="island"
          title="Island"
          backgroundColor="gray"
        />
      </ConfigProvider>
    </ConfigProvider>,
  );

  expect(screen.getByTestId("host")).toHaveClass(BlankStateDarkBackground);
  expect(screen.getByTestId("island")).not.toHaveClass(
    BlankStateDarkBackground,
  );
  expect(document.documentElement.dataset.theme).toBe("dark");
});

it("defaults to light without a Provider even when the document root is dark", () => {
  document.documentElement.dataset.theme = "dark";
  render(
    <BlankState data-testid="blank" title="No data" backgroundColor="gray" />,
  );
  expect(screen.getByTestId("blank")).not.toHaveClass(BlankStateDarkBackground);
});

it("supports ReactNode copy and an action prefix icon", () => {
  render(
    <BlankState
      data-testid="blank"
      title={<span data-testid="rich-title">Rich title</span>}
      description={<span data-testid="rich-description">Rich description</span>}
      action={{
        label: "Action",
        prefixIcon: <span data-testid="action-icon" />,
        onClick: () => undefined,
      }}
    />,
  );

  expect(screen.getByTestId("rich-title")).toBeInTheDocument();
  expect(screen.getByTestId("rich-description")).toBeInTheDocument();
  expect(screen.getByTestId("action-icon")).toBeInTheDocument();
  expect(screen.getByTestId("blank-action")).toHaveAccessibleName("Action");
});
