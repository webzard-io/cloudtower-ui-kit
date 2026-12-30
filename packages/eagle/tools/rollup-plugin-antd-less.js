const fs = require("fs");
const path = require("path");

export default function antdLessPlugin() {
  return {
    name: "antd-less",
    async buildStart() {
      try {
        const { compileAntd4Raw } = require(
          path.resolve(__dirname, "tools/antd-theme"),
        );
        const { mergeScopedThemes } = require(
          path.resolve(__dirname, "tools/scope-antd-theme"),
        );
        const light = JSON.parse(
          fs.readFileSync(
            path.resolve(__dirname, "src/styles/token/light.json"),
            "utf8",
          ),
        );
        const themes = {
          light,
          ...JSON.parse(
            fs.readFileSync(
              path.resolve(__dirname, "src/styles/themes.json"),
              "utf8",
            ),
          ),
        };
        const rawMap = {};
        for (const [name, values] of Object.entries(themes)) {
          rawMap[name] = await compileAntd4Raw(values, name);
        }
        fs.writeFileSync(
          path.resolve(__dirname, "src/styles/libs/antd.css"),
          mergeScopedThemes(rawMap),
        );
      } catch (error) {
        this.error(`Error compiling Ant Design themes: ${error.message}`);
      }
    },
  };
}
