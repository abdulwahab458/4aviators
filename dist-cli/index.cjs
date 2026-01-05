#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var fs = require("fs");
var path = require("path");
var _a = process.argv, type = _a[2], args = _a.slice(3);
var ROOT = path.join(process.cwd(), "src", "Roles");
// ---------- utilities ----------
var log = function (msg) { return console.log("✓", msg); };
var pascal = function (str) {
    return str
        .replace(/[-_\s]+/g, " ")
        .split(" ")
        .map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); })
        .join("");
};
var ensureFile = function (file, content) {
    if (content === void 0) { content = ""; }
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);
    log(file);
};
var ensureFolder = function (folder) {
    fs.mkdirSync(folder, { recursive: true });
    log(folder);
};
var showUsage = function () {
    console.log("\nUsage:\n\n  app role <role>\n\n  app module <role> <module>\n\n  app page <role> <module> <name>\n\n  app component <role> <module> <name>\n\n  app service <role> <module> <name>\n");
    process.exit(1);
};
if (!type)
    showUsage();
var allowed = ["role", "module", "page", "component", "service"];
if (!allowed.includes(type))
    showUsage();
// =========================================================
// ROLE
// =========================================================
if (type === "role") {
    var role = args[0];
    if (!role)
        showUsage();
    var base = path.join(ROOT, role);
    ensureFolder(path.join(base, "assets"));
    ensureFolder(path.join(base, "modules"));
    ensureFile(path.join(base, "routes", "index.ts"));
    ensureFile(path.join(base, "api", "index.ts"));
    console.log("\u2714 role '".concat(role, "' created"));
    process.exit(0);
}
// =========================================================
// MODULE
// =========================================================
if (type === "module") {
    var role = args[0], module_1 = args[1];
    if (!role || !module_1)
        showUsage();
    var base = path.join(ROOT, role, "modules", module_1);
    ensureFolder(path.join(base, "components"));
    ensureFolder(path.join(base, "pages"));
    ensureFolder(path.join(base, "services"));
    var ModuleName = pascal(module_1);
    ensureFile(path.join(base, "pages", "".concat(ModuleName, "Page.tsx")), "export default function ".concat(ModuleName, "Page(){return <div>").concat(ModuleName, "</div>;}"));
    ensureFile(path.join(base, "services", "".concat(module_1, ".service.ts")), "export const ".concat(module_1, "Service = {};"));
    ensureFile(path.join(base, "route.ts"), "export const ".concat(module_1, "Route = \"/").concat(module_1, "\";"));
    ensureFile(path.join(base, "index.ts"), "export * from \"./route\";");
    console.log("\u2714 module '".concat(module_1, "' added to role '").concat(role, "'"));
    process.exit(0);
}
// =========================================================
// PAGE
// =========================================================
if (type === "page") {
    var role = args[0], module_2 = args[1], name_1 = args[2];
    if (!role || !module_2 || !name_1)
        showUsage();
    var PageName = pascal(name_1);
    ensureFile(path.join(ROOT, role, "modules", module_2, "pages", "".concat(PageName, "Page.tsx")), "export default function ".concat(PageName, "Page(){return <div>").concat(name_1, " page</div>;}"));
    console.log("\u2714 page '".concat(name_1, "' created"));
    process.exit(0);
}
// =========================================================
// COMPONENT
// =========================================================
if (type === "component") {
    var role = args[0], module_3 = args[1], name_2 = args[2];
    if (!role || !module_3 || !name_2)
        showUsage();
    var CompName = pascal(name_2);
    ensureFile(path.join(ROOT, role, "modules", module_3, "components", "".concat(CompName, ".tsx")), "export function ".concat(CompName, "(){return <div>").concat(name_2, "</div>;}"));
    console.log("\u2714 component '".concat(name_2, "' created"));
    process.exit(0);
}
// =========================================================
// SERVICE
// =========================================================
if (type === "service") {
    var role = args[0], module_4 = args[1], name_3 = args[2];
    if (!role || !module_4 || !name_3)
        showUsage();
    ensureFile(path.join(ROOT, role, "modules", module_4, "services", "".concat(name_3, ".service.ts")), "export const ".concat(name_3, "Service = {};"));
    console.log("\u2714 service '".concat(name_3, "' created"));
    process.exit(0);
}
showUsage();
