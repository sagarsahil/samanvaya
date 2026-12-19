import { assetPath } from "@/lib/asset";
import type { SiteImage } from "@/data/images";

type PageHeroProps = {
  image: SiteImage;
  kicker: string;
  title: string;
  body: string;
};

export function PageHero({ image, kicker, title, body }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${assetPath(image.src)})` }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-white/90 sm:bg-transparent sm:bg-gradient-to-r sm:from-white sm:via-white/90 sm:to-white/42" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <p className="kicker">{kicker}</p>
        <h1 className="mt-3 max-w-3xl font-serif text-5xl tracking-tight heading-page sm:text-6xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-soft">{body}</p>
        <p className="mt-6 text-xs text-ink-soft/80">
          Photo: {image.credit} · {image.license}
        </p>
      </div>
    </section>
  );
}
