import { useEffect, useState } from "react";

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
});

// The time where I am, like "02:14", wherever the visitor is.
export function useTimeInIndia() {
  const [time, setTime] = useState(() => clock.format(new Date()));

  useEffect(() => {
    const timer = setInterval(() => setTime(clock.format(new Date())), 10_000);
    return () => clearInterval(timer);
  }, []);

  return time;
}
