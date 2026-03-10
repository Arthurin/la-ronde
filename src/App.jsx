import { useEffect, useMemo, useRef, useState } from "react";
import { products, siteContent } from "./content";

const toAssetUrl = (path) => `/${encodeURI(path)}`;

function App() {
  const [selectedId, setSelectedId] = useState(products[0].id);
  const [imageIndex, setImageIndex] = useState(0);
  const [maxDescriptionLines, setMaxDescriptionLines] = useState(1);
  const descriptionRefs = useRef([]);
  const creationsGridRef = useRef(null);

  const selected = useMemo(
    () => products.find((p) => p.id === selectedId) ?? products[0],
    [selectedId]
  );

  const switchProduct = (id) => {
    setSelectedId(id);
    setImageIndex(0);
    document
      .getElementById("fiche-produit")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const isVideoActive = selected.video && imageIndex === selected.photos.length;
  const getPhotoAlt = (productId, index, fallback) =>
    siteContent.photoDescriptions?.[productId]?.[index] ?? fallback;

  useEffect(() => {
    const measure = () => {
      let maxLines = 1;

      for (const el of descriptionRefs.current) {
        if (!el) {
          continue;
        }

        const previousMinHeight = el.style.minHeight;
        el.style.minHeight = "0px";

        const lineHeight = parseFloat(getComputedStyle(el).lineHeight);
        if (lineHeight > 0) {
          const lines = Math.max(1, Math.ceil(el.scrollHeight / lineHeight));
          maxLines = Math.max(maxLines, lines);
        }

        el.style.minHeight = previousMinHeight;
      }

      setMaxDescriptionLines(maxLines);
    };

    const raf = requestAnimationFrame(measure);

    const grid = creationsGridRef.current;
    if (!grid) {
      return () => cancelAnimationFrame(raf);
    }

    const observer = new ResizeObserver(() => {
      requestAnimationFrame(measure);
    });
    observer.observe(grid);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  return (
    <div id="top" className="text-creme">
      <header className="sticky top-0 z-50 border-b border-terre/45 bg-mousse/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-8">
          <div>
            <a href="#top" className="font-titre text-2xl font-bold text-creme hover:text-terre">
              {siteContent.nom}
            </a>
            <p className="text-xs uppercase tracking-[0.24em] text-terre">{siteContent.accroche}</p>
          </div>
          <a
            href="#contact"
            className="rounded-full border border-terre/50 bg-terre px-5 py-2 text-sm font-semibold text-encre transition hover:bg-[#ffe27a]"
          >
            Contacter
          </a>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-4 py-10 md:px-8 md:py-14">
          <div className="rounded-3xl border border-terre/55 bg-mousse/88 p-6 shadow-warm backdrop-blur-sm md:p-10">
            <div className="border-l-4 border-terre pl-5">
              <h1 className="font-titre text-4xl leading-tight text-creme md:text-6xl">{siteContent.accroche}</h1>
              {siteContent.accueil.map((line) => (
                <p key={line} className="mt-5 max-w-3xl text-base/relaxed text-creme/90 md:text-lg">
                  {line}
                </p>
              ))}
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#creations"
                  className="inline-flex items-center gap-2 rounded-full border border-terre/50 bg-terre px-5 py-2 text-sm font-semibold text-encre transition hover:bg-[#ffe27a]"
                >
                  <span aria-hidden="true">↓</span>
                  Découvrir mes créations
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="creations" className="mx-auto max-w-6xl px-4 py-8 md:px-8">
          <h2 className="mb-6 flex items-center gap-3 font-titre text-3xl text-creme md:text-4xl">
            <span className="h-7 w-1 rounded-full bg-terre" />
            Mes créations
          </h2>
          <div ref={creationsGridRef} className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, productIndex) => (
              <button
                type="button"
                key={product.id}
                onClick={() => switchProduct(product.id)}
                className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-mousse/85 text-left shadow-warm transition ${
                  selected.id === product.id
                    ? "border-terre"
                    : "border-terre/35 hover:border-terre"
                }`}
              >
                <img
                  src={toAssetUrl(product.photos[0])}
                  alt={getPhotoAlt(product.id, 0, product.nom)}
                  className="aspect-square w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-titre text-xl text-creme">{product.nom}</h3>
                  <p
                    ref={(el) => {
                      descriptionRefs.current[productIndex] = el;
                    }}
                    className="mt-2 text-sm leading-6 text-creme/85"
                    style={{ minHeight: `calc(${maxDescriptionLines} * 1.5rem)` }}
                  >
                    {product.description[0]}
                  </p>
                  <span className="mt-auto pt-4 text-xs uppercase tracking-[0.2em] text-terre group-hover:text-creme">
                    Voir la fiche
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section id="fiche-produit" className="mx-auto max-w-6xl px-4 py-10 md:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <article className="overflow-hidden rounded-3xl border border-terre/40 bg-sable/95 shadow-warm">
              {isVideoActive ? (
                <video controls className="aspect-square w-full object-cover">
                  <source src={toAssetUrl(selected.video)} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={toAssetUrl(selected.photos[imageIndex])}
                  alt={getPhotoAlt(selected.id, imageIndex, `${selected.nom} - visuel ${imageIndex + 1}`)}
                  className="aspect-square w-full object-cover"
                  decoding="async"
                />
              )}

              <div className="grid grid-cols-4 gap-3 p-4">
                {selected.photos.map((image, idx) => (
                  <button
                    type="button"
                    key={image}
                    onClick={() => setImageIndex(idx)}
                    className={`overflow-hidden rounded-lg border ${
                      idx === imageIndex ? "border-terre" : "border-terre/30"
                    }`}
                  >
                    <img
                      src={toAssetUrl(image)}
                      alt={getPhotoAlt(selected.id, idx, `${selected.nom} miniature ${idx + 1}`)}
                      className="aspect-square w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                ))}

                {selected.video ? (
                  <button
                    type="button"
                    onClick={() => setImageIndex(selected.photos.length)}
                    className={`relative overflow-hidden rounded-lg border ${
                      isVideoActive
                        ? "border-terre"
                        : "border-terre/30"
                    }`}
                  >
                    <img
                      src={toAssetUrl(selected.photos[selected.photos.length - 1])}
                      alt={getPhotoAlt(
                        selected.id,
                        selected.photos.length - 1,
                        `${selected.nom} miniature vidéo`
                      )}
                      className="aspect-square w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-nuit/35 text-[10px] font-bold uppercase tracking-[0.2em] text-creme">
                      Vidéo
                    </span>
                  </button>
                ) : null}
              </div>
            </article>

            <aside className="space-y-4 rounded-3xl border border-terre/40 bg-sable/95 p-6 shadow-warm md:p-8">
              <h2 className="font-titre text-3xl text-nuit">{selected.nom}</h2>
              {selected.description.map((line) => (
                <p key={line} className="text-base/relaxed text-nuit/90">
                  {line}
                </p>
              ))}

              <h3 className="pt-2 font-titre text-2xl text-mousse">Du bois recyclé</h3>
              <ul className="space-y-2 text-sm/relaxed text-nuit/85">
                {selected.bois.map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <span className="mt-1 block h-4 w-[3px] shrink-0 rounded-full bg-terre" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </aside>

            <aside className="space-y-4 rounded-3xl border border-terre/40 bg-sable/95 p-6 shadow-warm md:p-8">
              <h3 className="font-titre text-2xl text-mousse">Une seconde vie pour les piétements</h3>
              <ul className="space-y-2 text-sm/relaxed text-nuit/85">
                {selected.pietement.map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <span className="mt-1 block h-4 w-[3px] shrink-0 rounded-full bg-terre" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <h3 className="pt-2 font-titre text-2xl text-mousse">Dimensions</h3>
              <ul className="space-y-2 text-sm/relaxed text-nuit/85">
                {selected.dimensions.map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <span className="mt-1 block h-4 w-[3px] shrink-0 rounded-full bg-terre" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <h3 className="pt-2 font-titre text-2xl text-mousse">Tarifs</h3>
              <ul className="space-y-2 text-sm/relaxed text-nuit/85">
                {selected.tarifs.map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <span className="mt-1 block h-4 w-[3px] shrink-0 rounded-full bg-terre" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </aside>

            <article className="flex min-h-[560px] flex-col items-center justify-center rounded-3xl p-4">
              <div className="flex aspect-square w-full max-w-[450px] items-center justify-center overflow-hidden rounded-t-2xl">
                <img
                  src={toAssetUrl(selected.avant)}
                  alt={`${selected.nom} avant transformation`}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="w-full max-w-[450px] rounded-2xl border border-terre/45 bg-sable/95 p-3 shadow-warm">
                <p className="text-sm/relaxed text-nuit/85">{selected.surMesure}</p>
              </div>
            </article>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-8 md:px-8">
          <article
            id="contact"
            className="overflow-hidden rounded-2xl border border-terre/45 bg-sable/95 shadow-warm"
          >
            <div className="border-b border-terre/45 bg-terre/25 px-6 py-3 md:px-8">
              <h2 className="font-titre text-3xl text-mousse">{siteContent.contact.titre}</h2>
            </div>
            <div className="grid gap-6 p-6 md:grid-cols-[1.1fr_1fr] md:p-8">
              <div>
                <p className="text-sm/relaxed text-nuit/85">{siteContent.contact.intro}</p>
                <div className="mt-5 space-y-3">
                  <a
                    className="flex items-center justify-between rounded-xl border border-terre/40 bg-creme/65 px-4 py-3 text-base font-semibold text-mousse transition hover:border-terre hover:bg-creme"
                    href={`tel:${siteContent.contact.tel.replaceAll(" ", "")}`}
                  >
                    <span>Téléphone</span>
                    <span>{siteContent.contact.tel}</span>
                  </a>
                  <a
                    className="flex items-center justify-between rounded-xl border border-terre/40 bg-creme/65 px-4 py-3 text-base font-semibold text-mousse transition hover:border-terre hover:bg-creme"
                    href={`mailto:${siteContent.contact.mail}`}
                  >
                    <span>Email</span>
                    <span>{siteContent.contact.mail}</span>
                  </a>
                </div>
              </div>
              <div className="rounded-xl border border-terre/35 bg-creme/60 p-4">
                <p className="font-titre text-2xl text-nuit">{siteContent.artisane.nom}</p>
                <p className="uppercase tracking-[0.16em] text-nuit/70">{siteContent.artisane.role}</p>
                {siteContent.artisane.bio.map((line) => (
                  <p key={line} className="mt-3 text-sm/relaxed text-nuit/80">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </article>
        </section>
      </main>
      <footer className="mt-8 border-t border-terre/40 bg-mousse/85">
        <div className="mx-auto max-w-6xl px-4 py-7 md:px-8">
          <h2 className="font-titre text-2xl text-terre">Mentions légales</h2>
          <ul className="mt-4 grid gap-2 text-sm text-creme/90 md:grid-cols-2">
            {siteContent.legal.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <div className="mt-4 grid gap-2 text-sm text-creme/90 md:grid-cols-2">
            <a href="/privacy.html" className="text-terre hover:underline">
              Politique de confidentialité
            </a>
            <p>
              Site réalisé par{" "}
              <a
                className="font-semibold text-terre hover:underline"
                href="https://github.com/Arthurin"
                target="_blank"
                rel="noopener noreferrer"
              >
                Rouge gorge
              </a>
              .
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

