import { render, screen } from "@testing-library/react";
import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import BaseIcon from "..";
import { resetSvgUniqueIdCounter, SvgUniqueId } from "../SvgUniqueId";

const GradientIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg width={16} height={16} fill="none" {...props}>
    <path
      data-testid="gradient-fill-path"
      d="M0 0h16v16H0z"
      fill="url(#paint0_radial)"
    />
    <path
      data-testid="gradient-stroke-path"
      d="M2 2h12v12H2z"
      stroke="url(#paint1_linear)"
    />
    <defs>
      <radialGradient data-testid="radial-def" id="paint0_radial">
        <stop stopColor="currentColor" />
      </radialGradient>
      <linearGradient data-testid="linear-def" id="paint1_linear">
        <stop stopColor="currentColor" />
      </linearGradient>
    </defs>
  </svg>
);

const FragmentRefIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg width={16} height={16} fill="none" {...props}>
    <g
      data-testid="ref-group"
      clipPath="url(#clip0)"
      mask="url('#mask0')"
      filter="url(#filter0)"
    >
      <use data-testid="use-xlink" xlinkHref="#shape0" />
      <use data-testid="use-href" href="#shape0" />
      <use
        data-testid="use-external"
        href="https://example.com/sprite.svg#icon"
      />
      <path
        data-testid="styled-path"
        d="M0 0h8v8H0z"
        style={{ fill: "url(#paint0)" }}
      />
    </g>
    <defs>
      <clipPath data-testid="clip-def" id="clip0" />
      <mask data-testid="mask-def" id="mask0" />
      <filter data-testid="filter-def" id="filter0" />
      <path data-testid="shape-def" id="shape0" d="M0 0h4v4H0z" />
      <linearGradient data-testid="paint-def" id="paint0">
        <stop stopColor="currentColor" />
      </linearGradient>
    </defs>
  </svg>
);

describe("BaseIcon SvgUniqueId", () => {
  beforeEach(() => {
    resetSvgUniqueIdCounter();
  });

  it("为每个 BaseIcon 实例及 suffixIconSrc 生成唯一且自洽的 SVG ID", () => {
    const consoleErrorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    render(
      <div>
        <BaseIcon src={GradientIcon} suffixIconSrc={GradientIcon} />
        <BaseIcon src={GradientIcon} />
      </div>,
    );

    const radialDefs = screen.getAllByTestId("radial-def");
    const linearDefs = screen.getAllByTestId("linear-def");
    const fillPaths = screen.getAllByTestId("gradient-fill-path");
    const strokePaths = screen.getAllByTestId("gradient-stroke-path");

    expect(radialDefs).toHaveLength(3);
    expect(linearDefs).toHaveLength(3);

    const allDefIds = new Set<string>();
    radialDefs.forEach((radial, index) => {
      const linear = linearDefs[index];

      expect(radial.id).toBe(`___EAGLE_SVG_ID__${index}__0___`);
      expect(linear.id).toBe(`___EAGLE_SVG_ID__${index}__1___`);
      expect(fillPaths[index].getAttribute("fill")).toBe(`url(#${radial.id})`);
      expect(strokePaths[index].getAttribute("stroke")).toBe(
        `url(#${linear.id})`,
      );

      allDefIds.add(radial.id);
      allDefIds.add(linear.id);
    });

    expect(allDefIds.size).toBe(6);
    expect(consoleErrorSpy).not.toHaveBeenCalled();
    consoleErrorSpy.mockRestore();
  });

  it("在独立模块实例间共享全局计数器，避免宿主与微前端 Island ID 冲突", async () => {
    render(<BaseIcon src={GradientIcon} />);

    // 模拟另一个微前端 bundle 独立加载一份 SvgUniqueId 模块
    vi.resetModules();
    const { SvgUniqueId: SecondSvgUniqueId } = await vi.importActual<{
      SvgUniqueId: typeof SvgUniqueId;
    }>("../SvgUniqueId");

    expect(SecondSvgUniqueId).not.toBe(SvgUniqueId);

    render(<SecondSvgUniqueId>{GradientIcon({})}</SecondSvgUniqueId>);

    const radialDefs = screen.getAllByTestId("radial-def");
    expect(radialDefs).toHaveLength(2);
    expect(radialDefs[0].id).toBe("___EAGLE_SVG_ID__0__0___");
    expect(radialDefs[1].id).toBe("___EAGLE_SVG_ID__1__0___");
    expect(radialDefs[1].id).not.toBe(radialDefs[0].id);
  });

  it("使用与旧版 react-svg-unique-id 隔离的前缀，兼容新旧混部", () => {
    render(
      <div>
        <svg>
          <defs>
            <radialGradient
              data-testid="legacy-radial-def"
              id="___SVG_ID__0__0___"
            />
          </defs>
        </svg>
        <BaseIcon src={GradientIcon} />
      </div>,
    );

    const legacyDef = screen.getByTestId("legacy-radial-def");
    const eagleDef = screen.getByTestId("radial-def");

    expect(legacyDef.id).toBe("___SVG_ID__0__0___");
    expect(eagleDef.id).toBe("___EAGLE_SVG_ID__0__0___");
    expect(eagleDef.id).not.toBe(legacyDef.id);
  });

  it("正确重写 clipPath、mask、filter、xlinkHref、href 与内联 style 中的引用", () => {
    render(<SvgUniqueId>{FragmentRefIcon({})}</SvgUniqueId>);

    const group = screen.getByTestId("ref-group");
    const useXlink = screen.getByTestId("use-xlink");
    const useHref = screen.getByTestId("use-href");
    const useExternal = screen.getByTestId("use-external");
    const styledPath = screen.getByTestId("styled-path");

    const clipId = screen.getByTestId("clip-def").id;
    const maskId = screen.getByTestId("mask-def").id;
    const filterId = screen.getByTestId("filter-def").id;
    const shapeId = screen.getByTestId("shape-def").id;
    const paintId = screen.getByTestId("paint-def").id;

    expect(clipId).toBe("___EAGLE_SVG_ID__0__0___");
    expect(maskId).toBe("___EAGLE_SVG_ID__0__1___");
    expect(filterId).toBe("___EAGLE_SVG_ID__0__2___");
    expect(shapeId).toBe("___EAGLE_SVG_ID__0__3___");
    expect(paintId).toBe("___EAGLE_SVG_ID__0__4___");

    expect(group.getAttribute("clip-path")).toBe(`url(#${clipId})`);
    expect(group.getAttribute("mask")).toBe(`url('#${maskId}')`);
    expect(group.getAttribute("filter")).toBe(`url(#${filterId})`);
    expect(useXlink.getAttribute("xlink:href")).toBe(`#${shapeId}`);
    expect(useHref.getAttribute("href")).toBe(`#${shapeId}`);
    expect(useExternal.getAttribute("href")).toBe(
      "https://example.com/sprite.svg#icon",
    );
    expect(styledPath.getAttribute("style")).toContain(`url(#${paintId})`);
  });

  it("兼容无引号括号内空格与大写 URL(#...) 引用且与 defs ID 一致", () => {
    const WhitespaceAndCaseIcon = () => (
      <svg width={16} height={16} fill="none">
        <path
          data-testid="spaced-fill-path"
          d="M0 0h16v16H0z"
          fill="url( #paint0 )"
        />
        <path
          data-testid="upper-stroke-path"
          d="M2 2h12v12H2z"
          stroke='URL( "#paint1" )'
        />
        <path
          data-testid="upper-style-path"
          d="M4 4h8v8H4z"
          style={{ fill: "Url( #paint0 )" }}
        />
        <defs>
          <linearGradient data-testid="paint0-def" id="paint0">
            <stop stopColor="currentColor" />
          </linearGradient>
          <linearGradient data-testid="paint1-def" id="paint1">
            <stop stopColor="currentColor" />
          </linearGradient>
        </defs>
      </svg>
    );

    render(<SvgUniqueId>{WhitespaceAndCaseIcon()}</SvgUniqueId>);

    const paint0Id = screen.getByTestId("paint0-def").id;
    const paint1Id = screen.getByTestId("paint1-def").id;

    expect(paint0Id).toBe("___EAGLE_SVG_ID__0__0___");
    expect(paint1Id).toBe("___EAGLE_SVG_ID__0__1___");
    expect(screen.getByTestId("spaced-fill-path").getAttribute("fill")).toBe(
      `url(#${paint0Id})`,
    );
    expect(screen.getByTestId("upper-stroke-path").getAttribute("stroke")).toBe(
      `url("#${paint1Id}")`,
    );
    expect(
      screen.getByTestId("upper-style-path").getAttribute("style"),
    ).toContain(`url(#${paint0Id})`);
  });

  it("重渲染同一挂载实例时保持已分配的 SVG ID 稳定", () => {
    const { rerender } = render(
      <BaseIcon src={GradientIcon} className="first" />,
    );
    const initialId = screen.getByTestId("radial-def").id;

    rerender(<BaseIcon src={GradientIcon} className="second" />);
    const nextId = screen.getByTestId("radial-def").id;

    expect(initialId).toBe("___EAGLE_SVG_ID__0__0___");
    expect(nextId).toBe(initialId);
  });

  it("同一挂载实例切换不同渐变图标（如 hoverSrc）时分配独立 ID 且切回保持稳定", () => {
    const HoverGradientIcon = (props: React.SVGProps<SVGSVGElement>) => (
      <svg width={16} height={16} fill="none" {...props}>
        <path
          data-testid="hover-fill-path"
          d="M0 0h16v16H0z"
          fill="url(#paint0_radial_hover)"
        />
        <defs>
          <radialGradient
            data-testid="hover-radial-def"
            id="paint0_radial_hover"
          >
            <stop stopColor="currentColor" />
          </radialGradient>
        </defs>
      </svg>
    );

    const { rerender } = render(<BaseIcon src={GradientIcon} />);
    const defaultId = screen.getByTestId("radial-def").id;
    expect(defaultId).toBe("___EAGLE_SVG_ID__0__0___");

    rerender(<BaseIcon src={HoverGradientIcon} />);
    const hoverDef = screen.getByTestId("hover-radial-def");
    expect(hoverDef.id).toBe("___EAGLE_SVG_ID__0__2___");
    expect(hoverDef.id).not.toBe(defaultId);
    expect(screen.getByTestId("hover-fill-path").getAttribute("fill")).toBe(
      `url(#${hoverDef.id})`,
    );

    // 切回原图标时复用既有映射，不重复分配新 ID
    rerender(<BaseIcon src={GradientIcon} />);
    expect(screen.getByTestId("radial-def").id).toBe(defaultId);
  });
});
