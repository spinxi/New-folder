import fs from "node:fs";
import path from "node:path";

export interface BrandAssetsInfo {
  logoUrl: string | null;
  availableFiles: string[];
}

export function scanBrandAssets(): BrandAssetsInfo {
  const brandDir = path.join(process.cwd(), "public", "brand");
  if (!fs.existsSync(brandDir)) {
    return { logoUrl: null, availableFiles: [] };
  }

  try {
    const entries = fs.readdirSync(brandDir, { withFileTypes: true });
    const files = entries
      .filter((e) => e.isFile())
      .map((e) => e.name)
      .filter((name) => /\.(png|jpe?g|webp|svg|avif)$/i.test(name));

    const logoMatch = files.find((name) => /^logo\./i.test(name)) ||
      files.find((name) => name.toLowerCase().includes("logo"));

    return {
      logoUrl: logoMatch ? `/brand/${logoMatch}` : null,
      availableFiles: files.map((f) => `/brand/${f}`),
    };
  } catch {
    return { logoUrl: null, availableFiles: [] };
  }
}
