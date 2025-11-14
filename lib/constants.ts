// lib/constants.ts

export type EventType = {
  image: string;
  title: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: EventType[] = [
  {
    image: "/images/event1.png",
    title: "React Summit 2025",
    slug: "react-summit-2025",
    location: "Amsterdam, Netherlands",
    date: "2025-03-18",
    time: "09:00 AM",
  },
  {
    image: "/images/event2.png",
    title: "Google I/O 2025",
    slug: "google-io-2025",
    location: "Mountain View, California, USA",
    date: "2025-05-14",
    time: "10:00 AM",
  },
  {
    image: "/images/event3.png",
    title: "Microsoft Build 2025",
    slug: "microsoft-build-2025",
    location: "Seattle, Washington, USA",
    date: "2025-05-20",
    time: "09:30 AM",
  },
  {
    image: "/images/event4.png",
    title: "Next.js Conf 2025",
    slug: "nextjs-conf-2025",
    location: "San Francisco, California, USA",
    date: "2025-10-10",
    time: "08:45 AM",
  },
  {
    image: "/images/event5.png",
    title: "HackZurich 2025",
    slug: "hackzurich-2025",
    location: "Zurich, Switzerland",
    date: "2025-09-12",
    time: "07:00 PM",
  },
  {
    image: "/images/event6.png",
    title: "Web Summit 2025",
    slug: "web-summit-2025",
    location: "Lisbon, Portugal",
    date: "2025-11-03",
    time: "09:00 AM",
  },
];