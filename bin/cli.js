#!/usr/bin/env node
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function copyDir(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  for (const item of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, item.name);
    const destPath = path.join(dest, item.name);

    if (item.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function init() {
  const target = path.join(process.cwd(), ".agent");
  const source = path.resolve(__dirname, "../.agent");

  if (fs.existsSync(target)) {
    console.log("Já existe uma pasta .agent aqui.");
    return;
  }

  copyDir(source, target);
  console.log("✅ .agent instalada com sucesso!");
}

const command = process.argv[2];

if (command === "init") {
  init();
} else {
  console.log("Use: agent-kit init");
}