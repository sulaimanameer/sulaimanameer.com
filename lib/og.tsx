import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "./site";

/*
 * Shared renderer for Open Graph images (1200×630), generated at build time.
 * Fonts are WOFF files committed in /assets/fonts (Satori cannot read WOFF2).
 */

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const colors = {
  bg: "#f7f7f4",
  ridge: "#e6e8e3",
  fg: "#16212b",
  muted: "#56636f",
  accent: "#1d6787",
};

const fontFile = (name: string) => readFile(join(process.cwd(), "assets/fonts", name));

async function loadFonts() {
  const [serif, sans, mono] = await Promise.all([
    fontFile("newsreader-latin-500-normal.woff"),
    fontFile("geist-sans-latin-400-normal.woff"),
    fontFile("geist-mono-latin-400-normal.woff"),
  ]);
  return [
    { name: "Newsreader", data: serif, weight: 500 as const, style: "normal" as const },
    { name: "Geist", data: sans, weight: 400 as const, style: "normal" as const },
    { name: "Geist Mono", data: mono, weight: 400 as const, style: "normal" as const },
  ];
}

async function portraitDataUrl() {
  const data = await readFile(join(process.cwd(), "public", site.image));
  return `data:image/jpeg;base64,${data.toString("base64")}`;
}

/** Same silhouette as components/ui/RidgeLine.tsx. */
function Ridge() {
  return (
    <svg
      width="1200"
      height="140"
      viewBox="0 0 1440 72"
      preserveAspectRatio="none"
      style={{ position: "absolute", left: 0, bottom: 0 }}
    >
      <path
        fill={colors.ridge}
        d="M0 72V58l70-7 60 4 75-14 55 6 80-17 45 6 70-19 50 12 45-5 65 18 70-7 85 12 75-16 45 5 70-31 22 9 28 8 55-4 60 22 75-6 70 15 75-6 70 10 25 2V72Z"
      />
    </svg>
  );
}

export async function renderOgImage({
  eyebrow,
  title,
  subtitle,
  withPortrait = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  withPortrait?: boolean;
}) {
  const [fonts, portrait] = await Promise.all([
    loadFonts(),
    withPortrait ? portraitDataUrl() : Promise.resolve(null),
  ]);

  const titleSize = title.length > 70 ? 56 : title.length > 40 ? 66 : 78;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        backgroundColor: colors.bg,
        color: colors.fg,
        fontFamily: "Geist",
        padding: "64px 72px",
      }}
    >
      <Ridge />
      <div style={{ display: "flex", flexDirection: "column", flex: 1, position: "relative" }}>
        <div
          style={{
            display: "flex",
            fontFamily: "Geist Mono",
            fontSize: 24,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: colors.accent,
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontFamily: "Newsreader",
            fontSize: titleSize,
            lineHeight: 1.08,
            letterSpacing: -1.5,
            maxWidth: withPortrait ? 680 : 1000,
          }}
        >
          {title}
        </div>
        {subtitle ? (
          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 30,
              lineHeight: 1.4,
              color: colors.muted,
              maxWidth: withPortrait ? 660 : 960,
            }}
          >
            {subtitle}
          </div>
        ) : null}
        <div
          style={{
            display: "flex",
            marginTop: "auto",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 26,
            color: colors.fg,
          }}
        >
          <div style={{ display: "flex", fontFamily: "Newsreader", fontSize: 32 }}>{site.name}</div>
          <div
            style={{ display: "flex", fontFamily: "Geist Mono", fontSize: 22, color: colors.muted }}
          >
            {new URL(site.url).host}
          </div>
        </div>
      </div>
      {portrait ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={portrait}
          alt=""
          width={300}
          height={375}
          style={{
            position: "absolute",
            right: 72,
            top: 64,
            borderRadius: 24,
            objectFit: "cover",
            objectPosition: "top",
          }}
        />
      ) : null}
    </div>,
    { ...ogSize, fonts },
  );
}
