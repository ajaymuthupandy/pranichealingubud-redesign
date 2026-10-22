import Image from "next/image";
import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-sage-light px-6 py-16 text-center">
      <div className="max-w-md">
        <Image src="/media/logo-pranic-healing-ubud.png" alt="" width={160} height={152} className="mx-auto w-20 rounded-full" />
        <h1 className="heading-section mt-6 text-brand">Page not found</h1>
        <p className="mt-3 text-lg leading-relaxed text-muted">
          This page has moved or no longer exists. Everything now lives on one page.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button href="/">Go to the homepage</Button>
          <Button href="/#service" variant="outline">
            See services
          </Button>
        </div>
      </div>
    </main>
  );
}
