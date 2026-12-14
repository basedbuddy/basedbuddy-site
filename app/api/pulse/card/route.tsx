import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import { getPulse } from "@/lib/pulse/server";
import {
  cardMetrics,
  changeLabel,
  dataAsOfDay,
  direction,
  formatPercent,
  formatValue,
  metricChange,
  metricValue,
  parseView,
  SECTIONS,
  SPARK_DAYS,
  windowLabel,
  type Direction,
  type Metric,
  type Range,
} from "@/lib/pulse/shared";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const WIDTH = 1200;
const HEIGHT = 675;
const c = {
  bg: "#000000",
  blue: "#0052ff",
  blueLight: "#5b95ff",
  up: "#3ddc97",
  down: "#ff6b6b",
  number: "#ffffff",
  text: "#e6ecff",
  muted: "#9fb0d8",
  glassBorder: "rgba(255, 255, 255, 0.18)",
};

const changeColor: Record<Direction, string> = {
  up: c.up,
  down: c.down,
  flat: c.muted,
  none: c.muted,
};
const changeTint: Record<Direction, string> = {
  up: "rgba(61, 220, 151, 0.14)",
  down: "rgba(255, 107, 107, 0.14)",
  flat: "rgba(159, 176, 216, 0.14)",
  none: "rgba(159, 176, 216, 0.14)",
};
const sectionTitle = new Map(
  SECTIONS.map((section) => [section.id, section.title]),
);
const assetsDir = join(process.cwd(), "assets", "og");
const LOGO_FILE = "base-pulse-logo.png";
const LOGO_HEIGHT = 60;

const svgUri = (svg: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

/** Thin blue grid with a soft glow, faded toward the edges. */
function gridBackground() {
  const step = 60;
  const lines: string[] = [];
  for (let x = step / 2; x < WIDTH; x += step) lines.push(`M${x} 0V${HEIGHT}`);
  for (let y = step / 2; y < HEIGHT; y += step) lines.push(`M0 ${y}H${WIDTH}`);
  const d = lines.join("");
  return svgUri(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
      <defs>
        <radialGradient id="fade" cx="50%" cy="50%" r="62%">
          <stop offset="0" stop-color="#fff" stop-opacity="1"/>
          <stop offset="0.45" stop-color="#fff" stop-opacity="0.7"/>
          <stop offset="1" stop-color="#fff" stop-opacity="0"/>
        </radialGradient>
        <mask id="m"><rect width="${WIDTH}" height="${HEIGHT}" fill="url(#fade)"/></mask>
        <filter id="blur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="2.5"/></filter>
      </defs>
      <g mask="url(#m)" fill="none" stroke="#0052FF">
        <path d="${d}" stroke-width="4" opacity="0.2" filter="url(#blur)"/>
        <path d="${d}" stroke-width="1" opacity="0.5"/>
      </g>
    </svg>`,
  );
}

/** Daily series as a glowing line with a soft area under it. The data is the tile's own series. */
function sparkline(
  series: number[],
  color: string,
  width: number,
  height: number,
) {
  if (series.length < 2) return null;
  const pad = 5;
  const min = Math.min(...series);
  const max = Math.max(...series);
  const span = max - min || 1;
  const points = series.map((value, i) => {
    const x = pad + (i / (series.length - 1)) * (width - pad * 2);
    const y = series.every((v) => v === series[0])
      ? height / 2
      : pad + (1 - (value - min) / span) * (height - pad * 2);
    return [Number(x.toFixed(1)), Number(y.toFixed(1))] as const;
  });
  const line = points
    .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`)
    .join("");
  const [lastX, lastY] = points[points.length - 1];
  const area = `${line}L${lastX} ${height}L${points[0][0]} ${height}Z`;
  return svgUri(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <linearGradient id="a" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${color}" stop-opacity="0.32"/>
          <stop offset="1" stop-color="${color}" stop-opacity="0"/>
        </linearGradient>
        <filter id="g" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="2.5"/></filter>
      </defs>
      <path d="${area}" fill="url(#a)"/>
      <path d="${line}" fill="none" stroke="${color}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5" filter="url(#g)"/>
      <path d="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
      <circle cx="${lastX}" cy="${lastY}" r="3.5" fill="${color}"/>
    </svg>`,
  );
}

/** The attached logo, used exactly as provided. Null until the file is added, then the old mark shows. */
async function loadLogo() {
  try {
    const file = await readFile(join(assetsDir, LOGO_FILE));
    const width = file.readUInt32BE(16);
    const height = file.readUInt32BE(20);
    if (!width || !height) return null;
    return {
      src: `data:image/png;base64,${file.toString("base64")}`,
      width: Math.round((width / height) * LOGO_HEIGHT),
      height: LOGO_HEIGHT,
    };
  } catch {
    return null;
  }
}

function Arrow({ dir, size }: { dir: Direction; size: number }) {
  const color = changeColor[dir];
  if (dir === "up" || dir === "down") {
    return (
      <svg width={size} height={size} viewBox="0 0 18 18">
        <path
          d={dir === "up" ? "M9 2 L17 15 L1 15 Z" : "M9 16 L17 3 L1 3 Z"}
          fill={color}
        />
      </svg>
    );
  }
  return (
    <div
      style={{ display: "flex", width: size - 2, height: 4, background: color }}
    />
  );
}

const glassShadow =
  "0 0 44px rgba(0, 82, 255, 0.28), 0 14px 40px rgba(0, 0, 0, 0.7)";
const glassFill =
  "linear-gradient(160deg, rgba(120, 160, 255, 0.14) 0%, rgba(10, 16, 36, 0.62) 38%, rgba(4, 8, 20, 0.78) 100%)";

/** Soft top edge highlight, standing in for an inner shadow. */
function TopHighlight() {
  return (
    <>
      <div
        style={{
          display: "flex",
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 64,
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.11) 0%, rgba(255, 255, 255, 0) 100%)",
        }}
      />
      <div
        style={{
          display: "flex",
          position: "absolute",
          top: 0,
          left: 28,
          right: 28,
          height: 1,
          background:
            "linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.7) 50%, rgba(255, 255, 255, 0) 100%)",
        }}
      />
    </>
  );
}

function Tile({
  metric,
  range,
  width,
  columns,
}: {
  metric: Metric;
  range: Range;
  width: number;
  columns: number;
}) {
  const change = metricChange(metric, range);
  const dir = direction(change);
  const value = formatValue(metricValue(metric, range), metric.unit);
  const numberSize = columns === 1 ? 80 : columns === 2 ? 68 : 58;
  const detailSize = columns === 3 ? 17 : 20;
  const innerWidth = width - 52;
  const numberWidth = Math.ceil(value.length * numberSize * 0.58);
  const sparkWidth = Math.max(0, Math.min(300, innerWidth - numberWidth - 32));
  const spark =
    sparkWidth >= 70
      ? sparkline(
          metric.series.slice(-SPARK_DAYS[range]),
          changeColor[dir],
          sparkWidth,
          56,
        )
      : null;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        position: "relative",
        overflow: "hidden",
        width,
        height: 200,
        background: glassFill,
        border: `1px solid ${c.glassBorder}`,
        borderRadius: 24,
        boxShadow: glassShadow,
      }}
    >
      <TopHighlight />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "20px 26px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 14,
              letterSpacing: 2,
              color: c.blueLight,
              fontWeight: 700,
            }}
          >
            {(sectionTitle.get(metric.section) ?? "").toUpperCase()}
          </div>
          <div
            style={{
              display: "block",
              marginTop: 5,
              fontSize: 22,
              fontWeight: 700,
              color: c.text,
              overflow: "hidden",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
            }}
          >
            {metric.label}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: numberSize,
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: -1.5,
              color: c.number,
            }}
          >
            {value}
          </div>
          {spark && <img src={spark} width={sparkWidth} height={56} alt="" />}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: detailSize,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              padding: "3px 10px",
              borderRadius: 999,
              background: changeTint[dir],
              border: `1px solid ${changeColor[dir]}55`,
            }}
          >
            <Arrow dir={dir} size={detailSize - 3} />
            <div
              style={{
                display: "flex",
                fontWeight: 700,
                color: changeColor[dir],
              }}
            >
              {formatPercent(change)}
            </div>
          </div>
          <div style={{ display: "flex", color: c.muted }}>
            {changeLabel(metric, range)}
          </div>
          <div
            style={{
              display: "flex",
              marginLeft: "auto",
              fontSize: 14,
              color: c.muted,
            }}
          >
            {metric.scope ?? windowLabel(metric, range)}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Same rule as the tiles: the data day when it trails the fetch day, otherwise when the payload was built. */
function asOfLabel(shown: Metric[], generatedAt: string) {
  const days = shown
    .filter((metric) => dataAsOfDay(metric) !== null)
    .sort((a, b) => (b.asOf ?? "").localeCompare(a.asOf ?? ""));
  const latest = days[0] ? dataAsOfDay(days[0]) : null;
  if (latest) return `Data as of ${latest} UTC`;

  const date = new Date(generatedAt);
  const day = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  const time = date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "UTC",
  });
  return `As of ${day}, ${time} UTC`;
}

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const { selection, range } = parseView({
    m: params.get("m"),
    r: params.get("r"),
  });
  const [pulse, bold, regular, logo] = await Promise.all([
    getPulse(),
    readFile(join(assetsDir, "Geist-Bold.woff")),
    readFile(join(assetsDir, "Geist-Regular.woff")),
    loadLogo(),
  ]);

  const shown = cardMetrics(pulse.metrics, selection, range);
  const columns = Math.min(3, Math.max(1, shown.length));
  const gap = 18;
  const tileWidth = Math.floor((WIDTH - 80 - gap * (columns - 1)) / columns);

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        position: "relative",
        width: WIDTH,
        height: HEIGHT,
        padding: 40,
        background: c.bg,
        fontFamily: "Geist",
        color: c.text,
      }}
    >
      <img
        src={gridBackground()}
        width={WIDTH}
        height={HEIGHT}
        alt=""
        style={{ position: "absolute", top: 0, left: 0 }}
      />

      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          {logo ? (
            <img
              src={logo.src}
              width={logo.width}
              height={logo.height}
              alt="Base Pulse"
            />
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  display: "flex",
                  width: 30,
                  height: 30,
                  background: c.blue,
                }}
              />
              <div
                style={{
                  display: "flex",
                  fontSize: 52,
                  fontWeight: 700,
                  letterSpacing: -1.5,
                  lineHeight: 1,
                  color: c.number,
                }}
              >
                Base Pulse
              </div>
            </div>
          )}
          <div
            style={{
              display: "flex",
              marginTop: 12,
              fontSize: 20,
              color: c.muted,
            }}
          >
            {asOfLabel(shown, pulse.generatedAt)}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            height: 48,
            padding: "0 24px",
            background:
              "linear-gradient(180deg, rgba(0, 82, 255, 0.55) 0%, rgba(0, 82, 255, 0.28) 100%)",
            border: "1px solid rgba(120, 165, 255, 0.7)",
            borderRadius: 999,
            boxShadow: "0 0 28px rgba(0, 82, 255, 0.55)",
            fontSize: 22,
            fontWeight: 700,
            color: c.number,
          }}
        >
          {`Range ${range}`}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          position: "relative",
          flexWrap: "wrap",
          justifyContent: "center",
          gap,
          marginTop: 26,
          marginBottom: 8,
          flexGrow: 1,
          alignContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: -30,
            left: -40,
            right: -40,
            bottom: -30,
            background:
              "radial-gradient(ellipse at center, rgba(0, 82, 255, 0.3) 0%, rgba(0, 82, 255, 0.1) 45%, rgba(0, 0, 0, 0) 72%)",
          }}
        />
        {shown.length > 0 ? (
          shown.map((metric) => (
            <Tile
              key={metric.id}
              metric={metric}
              range={range}
              width={tileWidth}
              columns={columns}
            />
          ))
        ) : (
          <div
            style={{
              display: "flex",
              position: "relative",
              overflow: "hidden",
              alignItems: "center",
              justifyContent: "center",
              width: WIDTH - 80,
              height: 380,
              background: glassFill,
              border: `1px solid ${c.glassBorder}`,
              borderRadius: 24,
              boxShadow: glassShadow,
              fontSize: 32,
              fontWeight: 700,
              color: c.number,
            }}
          >
            <TopHighlight />
            Live Base stats on basedbuddy.dev
          </div>
        )}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 20,
        }}
      >
        <div style={{ display: "flex", color: c.muted }}>
          All Roads Lead to Base
        </div>
        <div style={{ display: "flex", fontWeight: 700, color: c.blueLight }}>
          basedbuddy.dev
        </div>
      </div>
    </div>,
    {
      width: WIDTH,
      height: HEIGHT,
      fonts: [
        { name: "Geist", data: regular, weight: 400, style: "normal" },
        { name: "Geist", data: bold, weight: 700, style: "normal" },
      ],
      // The shared payload refreshes every 2 minutes, so the image must not outlive it by much.
      headers: {
        "Cache-Control":
          "public, max-age=60, s-maxage=60, stale-while-revalidate=60",
      },
    },
  );
}
