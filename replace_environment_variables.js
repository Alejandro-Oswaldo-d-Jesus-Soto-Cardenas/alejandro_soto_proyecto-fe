const fs = require("fs");

const template = fs.readFileSync("./src/environments/environment.template.ts", "utf8");
let output = template;

Object.keys(process.env).forEach(key => {
  output = output.replaceAll(`\${${key}}`, process.env[key]);
});

fs.writeFileSync("./src/environments/environment.ts", output);
