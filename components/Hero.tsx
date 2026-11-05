
// Here is the whole hero file

"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Logo } from "./Logo";

type Event = {
  title: string;
  date: string;
  time: string;
};

const EVENT_TIME_ZONE = "America/Chicago";

function getTimeZoneOffset(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));

  const asUTC = Date.UTC(
    Number(map.year),
    Number(map.month) - 1,
    Number(map.day),
    Number(map.hour),
    Number(map.minute),
    Number(map.second)
  );

  return asUTC - date.getTime();
}

function zonedTimeToUtc(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  timeZone: string
) {
  const utcGuess = new Date(Date.UTC(year, month - 1, day, hour, minute));
  let target = utcGuess;
  for (let i = 0; i < 3; i++) {
    target = new Date(utcGuess.getTime() - getTimeZoneOffset(target, timeZone));
  }
  return target;
}

function eventExpiration(event: Event) {
  const date = new Date(event.date);
  return zonedTimeToUtc(
    date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate() + 1,
    0, 0, EVENT_TIME_ZONE
  ).getTime();
}

function Countdown({ nextEvent, events = [] }: { nextEvent?: Event; events?: Event[] }) {
  // Start with the server-selected event to keep the initial render consistent.
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const update = () => setNow(Date.now());
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const upcoming = now === null ? nextEvent : [nextEvent, ...events]
    .filter((event): event is Event => !!event && eventExpiration(event) > now)
    .sort((a, b) => eventExpiration(a) - eventExpiration(b))[0];
  const diff = upcoming && now !== null ? Math.max(0, eventExpiration(upcoming) - now) : 0;
  const timeLeft = {
    days: String(Math.floor(diff / 86400000)).padStart(2, "0"),
    hours: String(Math.floor(diff / 3600000) % 24).padStart(2, "0"),
    minutes: String(Math.floor(diff / 60000) % 60).padStart(2, "0"),
    seconds: String(Math.floor(diff / 1000) % 60).padStart(2, "0"),
  };

  if (!upcoming) return (
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="mx-auto max-w-3xl rounded-3xl bg-black/50 px-4 py-4 text-sm sm:text-xl font-bold tracking-[0.15em] uppercase"
    >
      <span className="bg-gradient-to-r from-lime-300 via-purple-400 to-amber-300 bg-clip-text text-transparent">
        THERE ARE CURRENTLY NO UPCOMING SHOWS. JOIN OUR MAILING LIST TO STAY UPDATED
      </span>
    </motion.p>
  );

  const Box = ({ value, label }: { value: string; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="min-w-[48px] rounded-2xl border border-white/10 bg-black/70 px-2 py-2 shadow-2xl backdrop-blur-md sm:min-w-[82px] sm:px-5 sm:py-4">
        <span className="text-xl sm:text-4xl font-bold uppercase bg-gradient-to-r from-lime-700 via-purple-400 to-amber-700 bg-clip-text text-transparent">
          {value}
        </span>
      </div>
      <span className="mt-2 text-[10px] uppercase tracking-[0.25em] text-white/50 sm:text-xs">
        {label}
      </span>
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center bg-black/50 px-1 py-3 rounded-3xl">
      <p className="text-sm sm:text-2xl font-bold tracking-[0.15em] uppercase bg-gradient-to-r from-lime-300 via-purple-400 to-amber-300 bg-clip-text text-transparent mb-4 ">
        Next Show is happening in
      </p>

      <div className="flex items-center justify-center gap-1 sm:gap-4">
        <Box value={timeLeft.days} label="DD" />
        <span className="text-2xl font-black text-white/40 sm:text-3xl">|</span>

        <Box value={timeLeft.hours} label="HH" />
        <span className="text-2xl font-black text-white/40 sm:text-3xl">|</span>

        <Box value={timeLeft.minutes} label="MM" />
        <span className="text-2xl font-black text-white/40 sm:text-3xl">|</span>

        <Box value={timeLeft.seconds} label="SS" />
      </div>
    </div>
  );
}

export function Hero({ nextEvent, events }: { nextEvent?: Event; events?: Event[] }) {

  async function handleEmailSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const res = await fetch("/api/subscribers", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: formData.get("email"),
      }),
    });

    if (res.ok) {
      form.reset();
      alert("You’ve been added on the list!");
    } else {
      alert("Something went wrong. Please try again.");
    }
  }
  return (
    <section id="home" className="relative min-h-[100dvh]">
      <div className="fixed inset-0 -z-10 bg-[url('/bg-cat.png')] bg-cover bg-center" />
      <div className="fixed inset-0 -z-10 bg-black/50" />
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-transparent via-transparent to-black/70" />

      <div className="container-shell relative flex min-h-[100dvh] items-center justify-center pt-[max(88px,env(safe-area-inset-top))] pb-[max(24px,env(safe-area-inset-bottom))] text-center">
        <motion.div
          className="w-full max-w-3xl flex flex-col items-center gap-[clamp(12px,3dvh,32px)]"
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
        >
          <div className="w-[min(100%,68dvh,768px)] shrink-0 text-butter drop-shadow-[0_6px_0_rgba(90,58,56,0.35)]">
            <Logo />
          </div>

          <Countdown nextEvent={nextEvent} events={events} />

          <form
            onSubmit={handleEmailSubmit}
            className="mx-auto flex w-full max-w-md gap-3"
          >
            <input
              name="email"
              type="email"
              required
              placeholder="Join our email list"
              className="w-full min-w-0 rounded-full border border-white/10 bg-black/50 px-5 py-3 text-white outline-none placeholder:text-white/40 focus:border-amber-300"
            />
            <button
              type="submit"
              className="text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:bg-gradient-to-l focus:ring-4 focus:outline-none focus:ring-purple-200 dark:focus:ring-purple-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 rounded-full"
            >
              Join
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

