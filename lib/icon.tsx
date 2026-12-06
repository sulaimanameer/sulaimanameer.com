import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/** "S" monogram in Newsreader on alpine slate, used for the favicon and Apple touch icon. */
export async function renderIcon(size: number, { rounded }: { rounded: boolean }) {
  const serif = await readFile(
    join(process.cwd(), "assets/fonts/newsreader-latin-500-normal.woff"),
  );
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#16212b",
        color: "#f7f7f4",
        borderRadius: rounded ? size * 0.22 : 0,
        fontFamily: "Newsreader",
        fontSize: size * 0.78,
        lineHeight: 1,
        paddingBottom: size * 0.06,
      }}
    >
      S
    </div>,
    {
      width: size,
      height: size,
      fonts: [{ name: "Newsreader", data: serif, weight: 500, style: "normal" }],
    },
  );
}
