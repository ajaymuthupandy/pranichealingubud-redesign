import Image from "next/image";
import { course } from "@/content/about";
import { mailLink, waLink } from "@/content/site";
import { Icon } from "../Icon";
import { Button, cn } from "../ui";

export function Course() {
  // Bottom spacing matches the top, so no extra white band before the reviews.
  return (
    <section id="course" aria-labelledby="course-title" className="section-t pb-(--section-top) bg-white">
      <div className="container-site grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
        <div>
          <h2 id="course-title" className="reveal heading-section text-brand">
            {course.title}
          </h2>
          <p className="reveal mt-3 text-lg leading-snug text-muted italic">{course.tagline}</p>

          <ul className="reveal mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {course.learn.map((item) => (
              <li key={item} className="flex gap-2.5 text-base leading-snug">
                <Icon name="check" className="mt-0.5 size-[18px] shrink-0 text-brand" />
                {item}
              </li>
            ))}
          </ul>

          <div className="reveal mt-6 grid gap-3 sm:grid-cols-2">
            {course.options.map((o) => (
              <div key={o.label} className="rounded-md bg-sage-mist px-4 py-3.5">
                <span className="block text-xs font-bold tracking-[0.14em] text-brand uppercase">{o.label}</span>
                <span className="mt-0.5 block text-xl font-bold tabular-nums">{o.price}</span>
                <span className="block text-sm leading-snug text-muted">{o.note}</span>
              </div>
            ))}
          </div>

          <div className="reveal mt-6 flex flex-wrap gap-3">
            <Button href={waLink("Hello, I’d like to join the Pranic Healing Course.")} external icon="whatsapp">
              Book on WhatsApp
            </Button>
            <Button href={mailLink("I want to book Pranic Healing Course")} variant="outline" icon="mail">
              Book by email
            </Button>
          </div>
        </div>

        {/* 1 large + 5 small photos fill a 3×3 grid exactly */}
        <div className="reveal course-fit grid aspect-square grid-cols-3 lg:aspect-auto grid-rows-3 gap-1.5 overflow-hidden rounded-md">
          {course.images.map((src, i) => (
            <div key={src} className={cn("relative overflow-hidden bg-sage-mist", i === 0 && "col-span-2 row-span-2")}>
              <Image
                src={src}
                alt={i === 0 ? "Pranic Healing Course in Ubud" : ""}
                fill
                sizes={i === 0 ? "(min-width: 1024px) 380px, 66vw" : "(min-width: 1024px) 190px, 33vw"}
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
