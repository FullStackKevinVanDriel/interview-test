const fs = require("fs");

const env = fs
  .readFileSync(".env", "utf8")
  .split("\n")
  .filter((line) => line && !line.startsWith("#"))
  .reduce((acc, line) => {
    const [key, ...rest] = line.split("=");
    acc[key.trim()] = rest.join("=").trim();
    return acc;
  }, {});

const config = "const CONFIG = " + JSON.stringify(env, null, 2) + ";";
fs.writeFileSync("config.js", config);
console.log("Generated config.js from .env");
