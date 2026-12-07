import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { splitEvents, type CalendarEvent } from "@/content/events";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming and past events, trips and meetings in the Robotics Norway network.",
};

function EventList({ items, past = false }: { items: CalendarEvent[]; past?: boolean }) {
  return (
    <ul className="mt-8 grid gap-4">
      {items.map((event) => (
        <li key={event.id} id={event.id} className="border border-border p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p className="font-heading text-sm tracking-wide text-flag">{event.dateLabel}</p>
            {event.status !== "Confirmed" && !past ? (
              <span className="border border-flag/40 px-2 py-0.5 font-heading text-xs tracking-[0.12em] text-flag uppercase">
                {event.status}
              </span>
            ) : null}
          </div>
          <h3 className="mt-2 font-heading text-2xl text-navy">{event.title}</h3>
          {event.place ? <p className="mt-1 text-sm text-muted-foreground">{event.place}</p> : null}
          <p className="mt-3 max-w-3xl leading-7">{event.summary}</p>
          {event.href ? (
            <Link href={event.href} className="mt-4 inline-block font-heading text-sm tracking-wide text-navy hover:underline">
              {event.hrefLabel ?? "Read more"}
            </Link>
          ) : null}
          {event.externalHref ? (
            <a href={event.externalHref} target="_blank" rel="noopener noreferrer" className="mt-4 ml-6 inline-block font-heading text-sm tracking-wide text-navy hover:underline">
              {event.externalLabel ?? "Visit website"} ↗
            </a>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export default async function EventsPage() {
  "use cache";
  cacheLife("hours");
  const { upcoming, past } = splitEvents();

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <p className="font-heading text-sm tracking-[0.14em] text-flag uppercase">Events</p>
      <h1 className="mt-3 font-heading text-4xl text-navy sm:text-5xl">Events calendar</h1>
      <p className="mt-5 max-w-2xl leading-7">
        Meetings, trips and events in and around the Robotics Norway network. Dates marked Planned or Proposed may still change.
      </p>

      <section aria-labelledby="upcoming" className="mt-12">
        <h2 id="upcoming" className="font-heading text-3xl text-navy">
          Upcoming events
        </h2>
        {upcoming.length > 0 ? (
          <EventList items={upcoming} />
        ) : (
          <p className="mt-6 leading-7">No upcoming events are listed right now.</p>
        )}
      </section>

      <section aria-labelledby="past" className="mt-16">
        <h2 id="past" className="font-heading text-3xl text-navy">
          Past events
        </h2>
        <EventList items={past} past />
      </section>
    </div>
  );
}
