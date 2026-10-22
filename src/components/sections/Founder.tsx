import Image from "next/image";
import { founder } from "@/content/about";
import { waLink } from "@/content/site";
import { Icon } from "../Icon";
import { Button } from "../ui";

export function Founder() {
  return (
    <section id="founder" aria-labelledby="founder-title" className="section-t overflow-hidden bg-white">
      <div className="container-site grid gap-x-12 lg:grid-cols-[5fr_7fr]">
        <h2 id="founder-title" className="reveal heading-section text-brand lg:col-span-2">
          Founder of Pranic Healing in Ubud
        </h2>

        <div className="mt-5 self-center pb-6 lg:col-start-2 lg:row-start-2 lg:mt-7 lg:section-b">
          <div className="reveal max-w-[62ch] space-y-3 text-lg leading-relaxed">
            <p>{founder.intro}</p>
            <p className="text-muted">{founder.story}</p>
          </div>
          <ul className="reveal mt-6 grid gap-3 sm:grid-cols-2">
            {founder.credentials.map((c) => (
              <li key={c} className="flex items-center gap-3 rounded-md bg-sage-mist px-3.5 py-3 text-base leading-snug">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-white">
                  <Icon name="check" className="size-4" />
                </span>
                {c}
              </li>
            ))}
          </ul>
          <div className="reveal mt-7 flex flex-wrap gap-3">
            <Button href={waLink("Hello Ketut, I’d like to book a session with you.")} external icon="whatsapp">
              Book with Ketut
            </Button>
            <Button href="#healers" variant="outline">
              Meet our healers
            </Button>
          </div>
        </div>

        {/* Photo sits flush on the section's bottom edge — no dead space under it. */}
        <div className="reveal mx-auto w-full max-w-[400px] self-end md:max-w-[480px] lg:col-start-1 lg:row-start-2 lg:mt-7 lg:max-w-none">
          <Image
            src={founder.image}
            alt={`${founder.name}, founder of Pranic Healing Ubud`}
            width={720}
            height={798}
            sizes="(min-width: 1024px) 460px, (min-width: 768px) 480px, 400px"
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}
