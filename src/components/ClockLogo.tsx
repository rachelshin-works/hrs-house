"use client";

import { useEffect, useState } from "react";
import { useColorTheme } from "./ColorThemeProvider";
import { normalizeHex } from "@/lib/colors";

function getESTTime() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hour12: false,
  }).formatToParts(now);

  const get = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value ?? 0);

  return {
    hours: get("hour") % 12,
    minutes: get("minute"),
    seconds: get("second"),
    ms: now.getMilliseconds(),
  };
}

function toDegrees(
  hours: number,
  minutes: number,
  seconds: number,
  ms: number,
  hand: "hour" | "minute" | "second",
) {
  let angle = 0;

  switch (hand) {
    case "hour":
      angle = ((hours + minutes / 60 + seconds / 3600) / 12) * 360;
      break;
    case "minute":
      angle = ((minutes + seconds / 60 + ms / 60000) / 60) * 360;
      break;
    case "second":
      angle = ((seconds + ms / 1000) / 60) * 360;
      break;
  }

  return angle - 90;
}

export function ClockLogo() {
  const { pack } = useColorTheme();
  const [time, setTime] = useState(getESTTime);

  useEffect(() => {
    const id = setInterval(() => setTime(getESTTime()), 50);
    return () => clearInterval(id);
  }, []);

  const hourAngle = toDegrees(time.hours, time.minutes, time.seconds, time.ms, "hour");
  const minuteAngle = toDegrees(time.hours, time.minutes, time.seconds, time.ms, "minute");
  const secondAngle = toDegrees(time.hours, time.minutes, time.seconds, time.ms, "second");

  const shinColor = pack ? normalizeHex(pack.sColor) : "currentColor";
  const hebinColor = pack ? normalizeHex(pack.hColor) : "currentColor";
  const rachelColor = pack ? normalizeHex(pack.rColor) : "currentColor";

  return (
    <svg viewBox="0 0 200 200" className="clock-logo-svg" aria-hidden="true">
      <circle cx="100" cy="100" r="95" fill="none" stroke="currentColor" strokeWidth="1" />

      <g transform={`rotate(${hourAngle} 100 100)`}>
        <text
          x="100"
          y="38"
          textAnchor="middle"
          fontSize="30"
          fill={shinColor}
          fontFamily="var(--font-print-sans)"
        >
          shin
        </text>
      </g>

      <g transform={`rotate(${minuteAngle} 100 100)`}>
        <text
          x="100"
          y="38"
          textAnchor="middle"
          fontSize="30"
          fill={hebinColor}
          fontFamily="var(--font-print-sans)"
        >
          hebin
        </text>
      </g>

      <g transform={`rotate(${secondAngle} 100 100)`}>
        <text
          x="100"
          y="38"
          textAnchor="middle"
          fontSize="30"
          fill={rachelColor}
          fontFamily="var(--font-print-sans)"
        >
          rachel
        </text>
      </g>

      <style jsx>{`
        .clock-logo-svg {
          width: 100%;
          height: 100%;
        }
      `}</style>
    </svg>
  );
}
