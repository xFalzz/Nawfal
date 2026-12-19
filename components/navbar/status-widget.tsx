"use client";

import { useEffect, useState, useRef } from "react";
import { Cloud } from "lucide-react";

export function StatusWidget() {
  const [time, setTime] = useState<string>("");
  const [mounted, setMounted] = useState(false);
  const [temperature, setTemperature] = useState<number | null>(null);
  const timeOffsetRef = useRef<number>(0);

  useEffect(() => {
    setMounted(true);

    const updateTimeDisplay = () => {
      const now = new Date(Date.now() + timeOffsetRef.current);
      const formatted = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Jakarta",
        hourCycle: "h23",
      }).format(now);
      setTime(`${formatted} WIB`);
    };

    updateTimeDisplay();
    const timer = setInterval(updateTimeDisplay, 15000);

    const fetchWeather = async () => {
      try {
        const res = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=-7.7956&longitude=110.3695&current=temperature_2m&timezone=auto"
        );
        const data = await res.json();
        setTemperature(Math.round(data.current.temperature_2m));
      } catch {
        // Silent fallback
      }
    };

    fetchWeather();
    return () => clearInterval(timer);
  }, []);

  if (!mounted) return null;

  return (
    <div className="flex items-center gap-3 font-mono text-[11px] text-muted-foreground">
      <span className="inline-flex items-center gap-1.5 tabular-nums">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-emerald-500"
        />
        {time}
      </span>
      {temperature !== null && (
        <span className="inline-flex items-center gap-1 tabular-nums">
          <Cloud aria-hidden="true" className="h-3 w-3" />
          {temperature}°C
        </span>
      )}
    </div>
  );
}
