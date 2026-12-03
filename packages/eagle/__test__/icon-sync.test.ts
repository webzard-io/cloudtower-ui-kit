import { execFileSync } from "child_process";
import fs from "fs";
import os from "os";
import path from "path";
import { pathToFileURL } from "url";

it("does not restore removed product logos during forced sync and still exports OS logos", () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "tower-icon-sync-"));
  const config = pathToFileURL(
    path.resolve(__dirname, "../../icons/.figmaexportrc.mjs"),
  ).href;
  const names = [
    "cloudtower",
    "smartx-logo",
    "logo-background",
    "logo-fuzzy-background",
    "os-logo-redhat",
  ];
  const components = names.map((name, index) => ({
    id: `${index}:1`,
    name,
    svg: '<svg xmlns="http://www.w3.org/2000/svg"><path fill="black"/></svg>',
    figmaExport: { id: `${index}:1`, basename: name },
  }));
  try {
    execFileSync(
      process.execPath,
      [
        "--input-type=module",
        "-e",
        `
      const { default: config } = await import(${JSON.stringify(config)});
      await config.commands[0][1].outputters[0]([{ components: ${JSON.stringify(components)} }]);
    `,
      ],
      {
        cwd: directory,
        env: {
          ...process.env,
          FIGMA_FORCE_SYNC_IDS: components.map(({ id }) => id).join(","),
          SYNC_ICON_RESULT_PATH: path.join(directory, "result.json"),
        },
      },
    );
    expect(fs.readdirSync(path.join(directory, "src"))).toEqual([
      "os-logo-redhat.svg",
    ]);
    const map = JSON.parse(
      fs.readFileSync(path.join(directory, "icon-map.json"), "utf8"),
    );
    expect(Object.keys(map)).toEqual(["4:1"]);
    expect(
      JSON.parse(fs.readFileSync(path.join(directory, "result.json"), "utf8"))
        .missingForceSyncIconIds,
    ).toEqual([]);
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});
