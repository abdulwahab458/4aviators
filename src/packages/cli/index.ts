#!/usr/bin/env node

import * as fs from "fs";
import * as path from "path";
const [, , type, ...args] = process.argv;

const ROOT = path.join(process.cwd(), "src", "Roles");


// ---------- utilities ----------
const log = (msg: string) => console.log("✓", msg);

const pascal = (str: string) =>
  str
    .replace(/[-_\s]+/g, " ")
    .split(" ")
    .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join("");

const ensureFile = (file: string, content = "") => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  log(file);
};

const ensureFolder = (folder: string) => {
  fs.mkdirSync(folder, { recursive: true });
  log(folder);
};

const showUsage = () => {
  console.log(`
Usage:

  app role <role>

  app module <role> <module>

  app page <role> <module> <name>

  app component <role> <module> <name>

  app service <role> <module> <name>
`);
  process.exit(1);
};

if (!type) showUsage();

const allowed = ["role", "module", "page", "component", "service"];
if (!allowed.includes(type)) showUsage();

// =========================================================
// ROLE
// =========================================================
if (type === "role") {
  const role = args[0];
  if (!role) showUsage();

  const base = path.join(ROOT, role);

  ensureFolder(path.join(base, "assets"));
  ensureFolder(path.join(base, "modules"));
  ensureFile(path.join(base, "routes", "index.ts"));
  ensureFile(path.join(base, "api", "index.ts"));

  console.log(`✔ role '${role}' created`);
  process.exit(0);
}

// =========================================================
// MODULE
// =========================================================
if (type === "module") {
  const [role, module] = args;
  if (!role || !module) showUsage();

  const base = path.join(ROOT, role, "modules", module);

  ensureFolder(path.join(base, "components"));
  ensureFolder(path.join(base, "pages"));
  ensureFolder(path.join(base, "services"));

  const ModuleName = pascal(module);

  ensureFile(
    path.join(base, "pages", `${ModuleName}Page.tsx`),
    `export default function ${ModuleName}Page(){return <div>${ModuleName}</div>;}`
  );

  ensureFile(
    path.join(base, "services", `${module}.service.ts`),
    `export const ${module}Service = {};`
  );

  ensureFile(
    path.join(base, "route.ts"),
    `export const ${module}Route = "/${module}";`
  );

  ensureFile(
    path.join(base, "index.ts"),
    `export * from "./route";`
  );

  console.log(`✔ module '${module}' added to role '${role}'`);
  process.exit(0);
}

// =========================================================
// PAGE
// =========================================================
if (type === "page") {
  const [role, module, name] = args;
  if (!role || !module || !name) showUsage();

  const PageName = pascal(name);

  ensureFile(
    path.join(ROOT, role, "modules", module, "pages", `${PageName}Page.tsx`),
    `export default function ${PageName}Page(){return <div>${name} page</div>;}`
  );

  console.log(`✔ page '${name}' created`);
  process.exit(0);
}

// =========================================================
// COMPONENT
// =========================================================
if (type === "component") {
  const [role, module, name] = args;
  if (!role || !module || !name) showUsage();

  const CompName = pascal(name);

  ensureFile(
    path.join(ROOT, role, "modules", module, "components", `${CompName}.tsx`),
    `export function ${CompName}(){return <div>${name}</div>;}`
  );

  console.log(`✔ component '${name}' created`);
  process.exit(0);
}

// =========================================================
// SERVICE
// =========================================================
if (type === "service") {
  const [role, module, name] = args;
  if (!role || !module || !name) showUsage();

  ensureFile(
    path.join(ROOT, role, "modules", module, "services", `${name}.service.ts`),
    `export const ${name}Service = {};`
  );

  console.log(`✔ service '${name}' created`);
  process.exit(0);
}

showUsage();
