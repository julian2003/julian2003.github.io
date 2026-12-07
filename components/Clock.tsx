"use client";

import { useEffect, useState } from "react";

// Local time in Guadalajara. Renders "--:--" on the server, then ticks in the browser.
export default function Clock({ style }: { style?: React.CSSProperties }) {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const tick = () =>
      setTime(new Date().toLocaleTimeString("en-GB", { timeZone: "America/Mexico_City", hour: "2-digit", minute: "2-digit" }));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return <b style={style}>{time}</b>;
}
