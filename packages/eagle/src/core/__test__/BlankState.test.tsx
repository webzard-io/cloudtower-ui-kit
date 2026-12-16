import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import React from "react";

import BlankState from "../BlankState";
import { BlankStateDarkBackground } from "../BlankState/style";
import { ConfigProvider } from "../ConfigProvider";
import { Typo } from "../Typo";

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

it("uses the Style Guide v4 empty-state text tokens", () => {
  const styleSource = readFileSync(
    resolve(__dirname, "../BlankState/style.ts"),
    "utf8",
  );

  expect(styleSource).toContain("color: var(--text-neutral-secondary)");
  expect(styleSource).toMatch(
    /\.desc\s*\{[\s\S]*?color: var\(--text-neutral-tertiary\);/,
  );
  expect(styleSource).not.toContain("var(--text-neutral-quaternary)");
});

it("wraps empty-state copy at word boundaries", () => {
  const styleSource = readFileSync(
    resolve(__dirname, "../BlankState/style.ts"),
    "utf8",
  );

  expect(styleSource).not.toMatch(/word-break:\s*break-all/);
  expect(styleSource).toMatch(
    /\.title,\s*\.desc\s*\{[\s\S]*?word-break:\s*normal;[\s\S]*?overflow-wrap:\s*break-word;/,
  );
  expect(styleSource).not.toContain("max-width: 592px");
});

it("renders description for the small size", () => {
  render(
    <BlankState
      size="small"
      title="No matching resources"
      description="Try another filter."
    />,
  );

  expect(screen.getByText("No matching resources")).toBeInTheDocument();
  expect(screen.getByText("Try another filter.")).toBeInTheDocument();
});

it("uses regular title weight for small and area variants", () => {
  const { rerender } = render(
    <BlankState size="small" title="Small empty state" />,
  );
  expect(screen.getByText("Small empty state")).toHaveClass(
    Typo.Heading.h2_regular_title,
  );

  rerender(<BlankState size="area" title="Area empty state" />);
  expect(screen.getByText("Area empty state")).toHaveClass(
    Typo.Heading.h2_regular_title,
  );

  rerender(<BlankState size="large" title="Large empty state" />);
  expect(screen.getByText("Large empty state")).toHaveClass(
    Typo.Display.d2_bold_title,
  );
});

it("does not expose generic size classes on the action button", () => {
  // WizardBody and ImmersiveDialog have descendant `.middle` layout rules.
  // A bare `middle` class on the action button would make it a 58% flex column.
  const onClick = () => {};
  const { rerender } = render(
    <BlankState
      size="medium"
      title="No matching virtual machines"
      action={{ label: "Clear filter", onClick }}
    />,
  );
  const mediumAction = screen.getByRole("button", { name: "Clear filter" });
  expect(mediumAction).toHaveClass("action-button-middle");
  expect(mediumAction).not.toHaveClass("middle");

  rerender(
    <BlankState
      size="small"
      title="No matching virtual machines"
      action={{ label: "Clear filter", onClick }}
    />,
  );
  const smallAction = screen.getByRole("button", { name: "Clear filter" });
  expect(smallAction).toHaveClass("action-button-small");
  expect(smallAction).not.toHaveClass("small");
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
