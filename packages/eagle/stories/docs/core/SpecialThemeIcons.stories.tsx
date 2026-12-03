import {
  AdjustConfig16GradientGrayIcon,
  ArrowChevronLeftSmall16Ontint1Icon,
  CheckmarkAddedCircleFill24SecondaryIcon,
  CsvIcon,
  ErPolicyInterBlock16Icon,
  InfoICircleFill16QuaternaryIcon,
  Kafka16Icon,
  Kafka24Icon,
  NoAlert80GradientGrayIcon,
  NoAlertDisconnected80GradientGrayIcon,
  NoCache80GradientGrayIcon,
  NoCriticalAlert80GradientGrayIcon,
  NoDataRecovery80GradientGrayIcon,
  NoInfoAlert80GradientGrayIcon,
  NoNoticeAlert80GradientGrayIcon,
  NoStorage80GradientGrayIcon,
  NoStorageCluster80GradientGrayIcon,
  NoVm80GradientGrayIcon,
  Os16LinuxRedflagIcon,
  Os16LinuxRedhatIcon,
  OsLogoRedflagIcon,
  OsLogoRedhatIcon,
  PhysicalDisk16SecondaryIcon,
  PortNetwork16SecondaryIcon,
  SsoOkta16Icon,
  Star16FillGrayIcon,
  Star16GrayIcon,
  WitnessNodeNormalCriticalRedIcon,
  WitnessNodeNormalHealthyGreenIcon,
  WitnessNodeNormalInfoBlueIcon,
  WitnessNodeNormalNoticeYellowIcon,
  WitnessNodeSmallCriticalRedIcon,
  WitnessNodeSmallHealthyGreenIcon,
  WitnessNodeSmallInfoBlueIcon,
  WitnessNodeSmallNoticeYellowIcon,
  XlsxIcon,
} from "@cloudtower/icons-react";
import Breadcrumb from "@src/core/Breadcrumb";
import themes from "@src/styles/themes.json";
import light from "@src/styles/token/light.json";
import React from "react";

const meta = { title: "Core/SpecialThemeIcons | 特殊主题图标" };

export default meta;

const variables = (values: Record<string, string>) =>
  Object.fromEntries(
    Object.entries(values).map(([key, value]) => [`--${key}`, value]),
  ) as React.CSSProperties;

const Comparison = ({
  icons,
}: {
  icons: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>>;
}) => (
  <div
    data-testid="special-theme-icons"
    style={{
      display: "grid",
      gridTemplateColumns: "minmax(280px, 1fr) repeat(3, minmax(160px, 1fr))",
      gap: 8,
    }}
  >
    <strong>图标 / 组件</strong>
    <strong>无主题回退</strong>
    <strong>浅色</strong>
    <strong>暗色</strong>
    {Object.entries(icons).map(([name, Glyph]) => (
      <React.Fragment key={name}>
        <code style={{ alignSelf: "center" }}>{name}</code>
        {[
          [
            "fallback",
            Object.fromEntries(
              Object.keys(light).map((key) => [key, "initial"]),
            ),
          ],
          ["light", light],
          ["dark", themes.dark],
        ].map(([mode, tokens]) => (
          <div
            key={mode as string}
            data-theme={mode === "dark" ? "dark" : "light"}
            data-mode={mode}
            style={{
              ...variables(tokens as Record<string, string>),
              background:
                mode === "dark"
                  ? themes.dark["fill-neutral-white"]
                  : light["fill-neutral-white"],
              color:
                mode === "dark"
                  ? themes.dark["text-neutral-primary"]
                  : light["text-neutral-primary"],
              padding: 12,
              minHeight: 64,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Glyph />
          </div>
        ))}
      </React.Fragment>
    ))}
  </div>
);

const BreadcrumbSample = () => (
  <Breadcrumb
    items={[
      { id: "home", resource: "demo", name: "首页", onClick: () => {} },
      { id: "icons", resource: "demo", name: "图标", onClick: () => {} },
    ]}
  />
);

export const Confirmed = () => (
  <Comparison
    icons={{
      CheckmarkAddedCircleFill24SecondaryIcon,
      PhysicalDisk16SecondaryIcon,
      PortNetwork16SecondaryIcon,
      ArrowChevronLeftSmall16Ontint1Icon,
      InfoICircleFill16QuaternaryIcon,
      Star16GrayIcon,
      Star16FillGrayIcon,
      Breadcrumb: BreadcrumbSample,
      AdjustConfig16GradientGrayIcon,
      ErPolicyInterBlock16Icon,
    }}
  />
);

export const WitnessNodes = () => (
  <Comparison
    icons={{
      WitnessNodeNormalCriticalRedIcon,
      WitnessNodeNormalHealthyGreenIcon,
      WitnessNodeNormalInfoBlueIcon,
      WitnessNodeNormalNoticeYellowIcon,
      WitnessNodeSmallCriticalRedIcon,
      WitnessNodeSmallHealthyGreenIcon,
      WitnessNodeSmallInfoBlueIcon,
      WitnessNodeSmallNoticeYellowIcon,
    }}
  />
);

export const Preserved = () => (
  <Comparison
    icons={{
      CsvIcon,
      XlsxIcon,
      NoAlert80GradientGrayIcon,
      NoAlertDisconnected80GradientGrayIcon,
      NoCache80GradientGrayIcon,
      NoCriticalAlert80GradientGrayIcon,
      NoDataRecovery80GradientGrayIcon,
      NoInfoAlert80GradientGrayIcon,
      NoNoticeAlert80GradientGrayIcon,
      NoStorage80GradientGrayIcon,
      NoStorageCluster80GradientGrayIcon,
      NoVm80GradientGrayIcon,
      Kafka16Icon,
      Kafka24Icon,
      SsoOkta16Icon,
      Os16LinuxRedflagIcon,
      Os16LinuxRedhatIcon,
      OsLogoRedflagIcon,
      OsLogoRedhatIcon,
    }}
  />
);
