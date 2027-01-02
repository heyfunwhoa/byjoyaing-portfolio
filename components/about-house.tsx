"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { AboutInterest } from "@/lib/about/editorial";
import { contactHref } from "@/lib/contact-reasons";
import styles from "./about-house.module.css";

const art = "/brand/scene-art/house";

/** Rooms follow the house: upstairs first, then the ground floor from left to right. */
const rooms = ["travel", "creative", "music", "making"] as const;
const more: Record<string, { href: string; label: string }> = {
  travel: { href: "/about/atlas", label: "Visit the atlas" },
  making: { href: "/about/workshop", label: "Visit the workshop" },
};

function Art({ name, shown = true, className = styles.art }: { name: string; shown?: boolean; className?: string }) {
  return (
    <Image
      src={`${art}/${name}.svg`}
      alt=""
      aria-hidden="true"
      width={1000}
      height={640}
      unoptimized
      className={`pointer-events-none ${className} ${shown ? "" : styles.hidden}`}
    />
  );
}

/**
 * The Beyond work house. Each interest is a window whose light turns on, the front door
 * and the chairs lead to Contact, and every interest's words stay visible under the picture.
 */
export function AboutHouse({ interests }: { interests: AboutInterest[] }) {
  const [lit, setLit] = useState<Record<string, boolean>>({ music: true });
  const shown = rooms.flatMap((id) => interests.filter((interest) => interest.id === id));
  const rest = interests.filter((interest) => !rooms.some((id) => id === interest.id));

  return (
    <div className="mt-8 overflow-hidden rounded-xl border border-border bg-surface-dark text-surface-dark-ink">
      <div className={styles.scene}>
        <Art name="house-wide" className={`${styles.fill} ${styles.wide}`} />
        <Art name="house-tall" className={`${styles.fill} ${styles.tall}`} />
        {shown.map((interest) => (
          <button
            key={interest.id}
            type="button"
            aria-pressed={Boolean(lit[interest.id])}
            aria-label={`${interest.title}: light`}
            onClick={() => setLit((now) => ({ ...now, [interest.id]: !now[interest.id] }))}
            className={`${styles.room} ${styles[interest.id]}`}
          >
            <Art name={`${interest.id}-off`} shown={!lit[interest.id]} />
            <Art name={`${interest.id}-on`} shown={Boolean(lit[interest.id])} />
          </button>
        ))}
        <Link href={contactHref("connect")} aria-label="Front door: start a conversation" className={styles.door} />
        {/* Same destination as the door, so it stays a pointer shortcut and is announced once. */}
        <Link href={contactHref("connect")} aria-hidden="true" tabIndex={-1} className={styles.chairs} data-testid="house-chairs" />
        <div aria-hidden="true" className={`pointer-events-none ${styles.dogs}`}>
          <Art name="dogs-asleep" shown={!lit.making} />
          <Art name="dogs-awake" shown={Boolean(lit.making)} />
        </div>
        <Art name="speckle" className={`${styles.fill} object-cover`} />
      </div>
      <p className="px-5 pt-5 text-sm leading-6 sm:px-8">Turn on a light, pull up a chair, or come in through the front door.</p>
      <ul className="grid gap-x-8 gap-y-6 px-5 pb-7 pt-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        {[...shown, ...rest].map((interest) => (
          <li key={interest.id} className={`border-t-2 pt-4 ${lit[interest.id] ? "border-surface-dark-accent" : "border-surface-dark-hover"}`}>
            <h3 className="text-base font-semibold">{interest.title}</h3>
            <p className="mt-1 text-sm leading-6">{interest.detail}</p>
            {more[interest.id] ? (
              <Link
                href={more[interest.id].href}
                className="inline-flex min-h-11 items-center text-sm font-semibold text-surface-dark-accent underline underline-offset-4"
              >
                {more[interest.id].label} →
              </Link>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
