import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const imageDir = path.join(root, "docs", "images");
fs.mkdirSync(imageDir, { recursive: true });

const mimeTypes = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".json": "application/json",
};

function serveFile(requestPath, response) {
  const cleanPath = requestPath.split("?")[0] === "/" ? "/index.html" : requestPath.split("?")[0];
  const target = path.normalize(path.join(distDir, cleanPath));
  if (!target.startsWith(distDir)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }
  const filePath = fs.existsSync(target) ? target : path.join(distDir, "index.html");
  const ext = path.extname(filePath);
  response.writeHead(200, { "Content-Type": mimeTypes[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(response);
}

async function main() {
  if (!fs.existsSync(distDir)) {
    throw new Error("Missing dist/. Run npm run build before npm run screenshots.");
  }

  const server = http.createServer((request, response) => serveFile(request.url || "/", response));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  const port = typeof address === "object" && address ? address.port : 0;
  const baseUrl = `http://127.0.0.1:${port}`;
  console.log(`Screenshot server listening at ${baseUrl}`);

  const browser = await chromium.launch();
  const shots = [
    { name: "overview.png", tab: "Overview", width: 1440, height: 1040 },
    { name: "journey-friction.png", tab: "Journey", width: 1440, height: 1080 },
    { name: "roadmap-recommendations.png", tab: "Roadmap", width: 1440, height: 1080 },
    { name: "mobile-responsive.png", tab: "Requirements", width: 390, height: 1320 },
  ];

  try {
    for (const shot of shots) {
      const page = await browser.newPage({ viewport: { width: shot.width, height: shot.height } });
      await page.goto(baseUrl, { waitUntil: "networkidle" });
      if (shot.tab !== "Overview") {
        await page.getByRole("tab", { name: shot.tab }).click();
        await page.waitForTimeout(300);
      }
      await page.screenshot({ path: path.join(imageDir, shot.name), fullPage: true });
      await page.close();
      console.log(`Captured docs/images/${shot.name}`);
    }
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
