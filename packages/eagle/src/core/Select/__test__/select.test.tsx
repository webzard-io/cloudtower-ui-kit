import { render } from "@testing-library/react";
import { Select as AntdSelect } from "antd";
import React from "react";
import { describe, it } from "vitest";

import Select from "..";

const getSearchInput = (container: HTMLElement) =>
  container.querySelector(".ant-select-selection-search-input");

describe("Select search input data-testid", () => {
  it("uses the placeholder text", ({ expect }) => {
    const { container } = render(
      <Select
        showSearch
        placeholder="Select a cluster"
        input={{ value: undefined, onChange: () => {} }}
      >
        <AntdSelect.Option value="a">Cluster A</AntdSelect.Option>
      </Select>,
    );

    const input = getSearchInput(container);
    expect(input?.getAttribute("data-testid")).toBe("Select a cluster");
    expect(input?.getAttribute("data-test")).toBe("Select a cluster");
  });

  it("falls back to the selected item text without a placeholder", ({
    expect,
  }) => {
    const { container } = render(
      <Select showSearch input={{ value: "a", onChange: () => {} }}>
        <AntdSelect.Option value="a">Cluster A</AntdSelect.Option>
      </Select>,
    );

    expect(getSearchInput(container)?.getAttribute("data-testid")).toBe(
      "Cluster A",
    );
  });
});
