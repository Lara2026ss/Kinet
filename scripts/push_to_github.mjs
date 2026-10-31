import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";
import { resolve } from "node:path";

const sessionPath = "C:\\Users\\mauri\\OneDrive\\Documentos\\Sistemas\\MCP\\Zalvryx Host\\data\\github_session.json";
const raw = readFileSync(sessionPath, "utf8");
const data = JSON.parse(raw);
const token = Buffer.from(data.token, "base64").toString("utf8").trim();

console.log("Token recuperado de sesión segura.");

const authedRemote = `https://x-access-token:${token}@github.com/Lara2026ss/nexora.git`;
const cleanRemote = "https://github.com/Lara2026ss/nexora.git";

try {
  execSync(`git remote set-url origin "${authedRemote}"`, { stdio: "inherit" });
  console.log("Iniciando push a GitHub...");
  execSync(`git push -u origin main --force`, { stdio: "inherit" });
  console.log("Push completado con éxito a GitHub!");
} finally {
  execSync(`git remote set-url origin "${cleanRemote}"`, { stdio: "inherit" });
  console.log("Remote de origen restablecido a URL limpia.");
}
