const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const output = path.join(root, ".publication", "site");
const files = JSON.parse(fs.readFileSync(path.join(root, "publication-files.json"), "utf8"));

for (const dir of [path.join(root, ".publication"), output]) {
  if (fs.existsSync(dir) && !fs.lstatSync(dir).isDirectory()) {
    throw new Error(`Publication output must be a real directory: ${dir}`);
  }
}
if (!Array.isArray(files) || files.length === 0 || new Set(files).size !== files.length) {
  throw new Error("Publication manifest must be a non-empty list of unique paths.");
}
for (const file of files) {
  if (typeof file !== "string" || !/^[a-zA-Z0-9_./-]+$/.test(file) ||
      file.split("/").some(part => !part || part === "." || part === "..")) {
    throw new Error(`Invalid publication path: ${file}`);
  }
  const source = path.join(root, file);
  if (!fs.lstatSync(source).isFile()) throw new Error(`Not a regular source file: ${file}`);
  if (!fs.realpathSync(source).startsWith(`${fs.realpathSync(root)}${path.sep}`)) {
    throw new Error(`Source resolves outside the project: ${file}`);
  }
}

function inspect(dir, prefix = "") {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) inspect(path.join(dir, entry.name), relative);
    else if (!entry.isFile() || !files.includes(relative)) {
      throw new Error(`Unexpected output entry ${relative}; inspect it before removing it.`);
    }
  }
}

inspect(output);
for (const file of files) {
  const destination = path.join(output, file);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(path.join(root, file), destination);
}
console.log(`Built ${files.length} allowlisted files in ${output}`);
