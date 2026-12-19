// Renders public/og.png (1200x630 social preview) from src/content.ts.
// Run after changing the name, role or headline numbers: npm run og
// It is a static file because Cloudflare Workers can't read font files at runtime.
import { readFile, writeFile } from "node:fs/promises";
import { ImageResponse } from "next/og.js";
import { hero, site, waybill } from "../src/content.ts";

const root = new URL("../", import.meta.url);
const font = (f) => readFile(new URL(`src/assets/${f}`, root));
const h = (type, style, children) => ({ type, props: { style: { display: "flex", ...style }, children } });

const photo = `data:image/jpeg;base64,${(await readFile(new URL("src/assets/og-photo.jpg", root))).toString("base64")}`;

const card = (x) =>
  h("div", { flexDirection: "column", flexGrow: 1, flexShrink: 0, background: "#121722", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 16, padding: "16px 18px" }, [
    h("div", { fontFamily: "Archivo", fontSize: 32, fontWeight: 800, color: "#ff9a3c", letterSpacing: -1, whiteSpace: "nowrap" }, x.value),
    h("div", { fontSize: 20, color: "#9aa1ae", marginTop: 4 }, x.label),
  ]);

const image = h(
  "div",
  {
    width: "100%",
    height: "100%",
    flexDirection: "column",
    background: "#07090f",
    backgroundImage:
      "radial-gradient(circle at 88% 30%, rgba(255,154,60,0.16), transparent 45%), linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
    backgroundSize: "100% 100%, 40px 40px, 40px 40px",
    color: "#edeff3",
    fontFamily: "Plex",
  },
  [
    h("div", { alignItems: "center", gap: 14, background: "#0d1017", borderBottom: "1px solid rgba(255,255,255,0.08)", color: "#9aa1ae", padding: "16px 64px", fontSize: 19, letterSpacing: 3 }, [
      h("div", { width: 12, height: 12, borderRadius: 6, background: "#3dd6b5" }, []),
      h("div", {}, waybill.full.replace(/^.*?· /, "")),
    ]),
    h("div", { flex: 1, padding: "44px 64px 48px", gap: 48 }, [
      h("div", { flexDirection: "column", flex: 1 }, [
        h("div", { fontFamily: "Archivo", fontSize: 68, fontWeight: 800, letterSpacing: -2, lineHeight: 1.02 }, site.name),
        h("div", { fontSize: 26, marginTop: 18, color: "#edeff3" }, `${site.role} · ${site.employer}`),
        h("div", { fontSize: 24, marginTop: 8, color: "#9aa1ae" }, `${site.location} · Freight, Customs, SAP`),
        h("div", { gap: 14, marginTop: "auto" }, hero.headline.map(card)),
      ]),
      h("div", { width: 300, height: 375, marginTop: 8, borderRadius: 20, border: "2px solid rgba(255,154,60,0.55)", overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.6)" }, [
        { type: "img", props: { src: photo, width: 300, height: 375, style: { objectFit: "cover" } } },
      ]),
    ]),
    h("div", { height: 8, background: "#ff9a3c" }, []),
  ],
);

const res = new ImageResponse(image, {
  width: 1200,
  height: 630,
  fonts: [
    { name: "Archivo", data: await font("Archivo-ExtraBold.ttf"), weight: 800, style: "normal" },
    { name: "Plex", data: await font("IBMPlexSans-Regular.ttf"), weight: 400, style: "normal" },
  ],
});
const out = new URL("public/og.png", root);
await writeFile(out, Buffer.from(await res.arrayBuffer()));
console.log(`Wrote ${out.pathname}`);
