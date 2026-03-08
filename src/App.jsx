import { useMemo, useState } from "react";
import { products, siteContent } from "./content";

const toAssetUrl = (path) => `/${encodeURI(path)}`;

function App() {
  const [selectedId, setSelectedId] = useState(products[0].id);
  const [imageIndex, setImageIndex] = useState(0);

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

  return (
    <div className="text-nuit">
      <header className="sticky top-0 z-50 border-b border-terre/35 bg-mousse/95 text-creme backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-8">
          <div>
            <p className="font-titre text-2xl font-bold">{siteContent.nom}</p>
            <p className="text-xs uppercase tracking-[0.2em] text-terre/90">
              {siteContent.accroche}
            </p>
          </div>
          <a
            href="#contact"
            className="rounded-full border border-terre/40 bg-terre px-5 py-2 text-sm font-semibold text-encre transition hover:bg-[#d4b376]"
          >
            Contacter
          </a>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-4 py-10 md:px-8 md:py-16">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-mousse via-[#173133] to-nuit p-8 text-creme shadow-warm md:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-terre/35 blur-sm" />
            <div className="pointer-events-none absolute -left-8 bottom-8 h-44 w-44 rounded-full border border-terre/35" />
            <div className="pointer-events-none absolute right-1/3 top-24 h-24 w-24 rounded-full bg-creme/10" />
            <div className="pointer-events-none absolute bottom-[-52px] right-20 h-40 w-40 rounded-full bg-nuit/45 blur-sm" />
            <p className="mb-4 inline-block rounded-full border border-terre/45 bg-creme/10 px-4 py-1 text-xs uppercase tracking-[0.25em] text-terre">
              Collection La rOnde
            </p>
            <h1 className="relative z-10 font-titre text-4xl leading-tight md:text-6xl">
              {siteContent.accroche}
            </h1>
            {siteContent.accueil.map((line) => (
              <p
                key={line}
                className="relative z-10 mt-5 max-w-3xl text-base/relaxed text-creme/90 md:text-lg"
              >
                {line}
              </p>
            ))}
            <div className="relative z-10 mt-8 flex flex-wrap gap-3">
              <a
                href="#creations"
                className="rounded-full border border-terre/70 bg-terre px-5 py-2 text-sm font-semibold text-encre transition hover:bg-[#d6b67c]"
              >
                Découvrir les créations
              </a>
              <a
                href="#contact"
                className="rounded-full border border-terre/40 bg-mousse/35 px-5 py-2 text-sm font-semibold text-creme transition hover:bg-mousse/55"
              >
                Demander un devis
              </a>
            </div>
          </div>
        </section>

        <section id="creations" className="mx-auto max-w-6xl px-4 py-8 md:px-8">
          <h2 className="mb-6 font-titre text-3xl text-nuit md:text-4xl">Mes créations</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <button
                type="button"
                key={product.id}
                onClick={() => switchProduct(product.id)}
                className={`group overflow-hidden rounded-2xl border bg-creme text-left shadow-warm transition ${
                  selected.id === product.id
                    ? "border-terre"
                    : "border-mousse/20 hover:border-terre/80"
                }`}
              >
                <img
                  src={toAssetUrl(product.photos[0])}
                  alt={product.nom}
                  className="h-52 w-full object-cover"
                />
                <div className="p-4">
                  <h3 className="font-titre text-xl">{product.nom}</h3>
                  <p className="mt-2 text-sm text-nuit/75">
                    {product.description[0]}
                  </p>
                  <span className="mt-4 inline-block text-xs uppercase tracking-[0.2em] text-mousse group-hover:text-terre">
                    Voir la fiche
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section id="fiche-produit" className="mx-auto max-w-6xl px-4 py-10 md:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr]">
            <article className="overflow-hidden rounded-3xl border border-mousse/20 bg-creme shadow-warm">
              <img
                src={toAssetUrl(selected.photos[imageIndex])}
                alt={`${selected.nom} - visuel ${imageIndex + 1}`}
                className="h-[420px] w-full object-cover"
              />
              <div className="grid grid-cols-4 gap-3 p-4">
                {selected.photos.map((image, idx) => (
                  <button
                    type="button"
                    key={image}
                    onClick={() => setImageIndex(idx)}
                    className={`overflow-hidden rounded-lg border ${
                      idx === imageIndex ? "border-terre" : "border-mousse/20"
                    }`}
                  >
                    <img
                      src={toAssetUrl(image)}
                      alt={`${selected.nom} miniature ${idx + 1}`}
                      className="h-20 w-full object-cover"
                    />
                  </button>
                ))}
              </div>
              {selected.video ? (
                <div className="p-4 pt-0">
                  <video controls className="w-full rounded-xl border border-mousse/20">
                    <source src={toAssetUrl(selected.video)} type="video/mp4" />
                  </video>
                </div>
              ) : null}
            </article>

            <aside className="space-y-4 rounded-3xl border border-terre/20 bg-creme p-6 shadow-warm md:p-8">
              <h2 className="font-titre text-3xl">{selected.nom}</h2>
              {selected.description.map((line) => (
                <p key={line} className="text-base/relaxed">
                  {line}
                </p>
              ))}

              <h3 className="pt-2 font-titre text-2xl">Du bois recyclé</h3>
              <ul className="space-y-2 text-sm/relaxed">
                {selected.bois.map((line) => (
                  <li key={line}>• {line}</li>
                ))}
              </ul>

              <h3 className="pt-2 font-titre text-2xl">Une seconde vie pour les piétements</h3>
              <ul className="space-y-2 text-sm/relaxed">
                {selected.pietement.map((line) => (
                  <li key={line}>• {line}</li>
                ))}
              </ul>

              <h3 className="pt-2 font-titre text-2xl">Dimensions</h3>
              <ul className="space-y-2 text-sm/relaxed">
                {selected.dimensions.map((line) => (
                  <li key={line}>• {line}</li>
                ))}
              </ul>

              <h3 className="pt-2 font-titre text-2xl">Tarifs</h3>
              <ul className="space-y-2 text-sm/relaxed">
                {selected.tarifs.map((line) => (
                  <li key={line}>• {line}</li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-8 md:grid-cols-[1fr_1.2fr] md:px-8">
          <article className="overflow-hidden rounded-2xl border border-mousse/20 bg-creme shadow-warm">
            <img
              src={toAssetUrl(selected.avant)}
              alt={`${selected.nom} avant transformation`}
              className="h-72 w-full object-cover"
            />
            <div className="p-5">
              <p className="text-xs uppercase tracking-[0.25em] text-mousse">
                Avant transformation
              </p>
              <p className="mt-3 text-sm/relaxed">{selected.surMesure}</p>
            </div>
          </article>

          <article
            id="contact"
            className="rounded-2xl border border-terre/30 bg-gradient-to-br from-mousse to-nuit p-6 text-creme shadow-warm md:p-8"
          >
            <h2 className="font-titre text-3xl">{siteContent.contact.titre}</h2>
            <p className="mt-4 text-creme/90">{siteContent.contact.intro}</p>
            <div className="mt-5 space-y-2">
              <a
                className="block text-xl font-semibold text-terre hover:text-creme"
                href={`tel:${siteContent.contact.tel.replaceAll(" ", "")}`}
              >
                {siteContent.contact.tel}
              </a>
              <a
                className="block text-xl font-semibold text-terre hover:text-creme"
                href={`mailto:${siteContent.contact.mail}`}
              >
                {siteContent.contact.mail}
              </a>
            </div>
            <div className="mt-7 border-t border-creme/20 pt-5">
              <p className="font-titre text-2xl">{siteContent.artisane.nom}</p>
              <p className="uppercase tracking-[0.16em] text-creme/80">
                {siteContent.artisane.role}
              </p>
              {siteContent.artisane.bio.map((line) => (
                <p key={line} className="mt-3 text-sm/relaxed text-creme/90">
                  {line}
                </p>
              ))}
            </div>
          </article>
        </section>
      </main>

      <footer className="mt-8 border-t border-terre/30 bg-mousse text-creme">
        <div className="mx-auto max-w-6xl px-4 py-7 md:px-8">
          <h2 className="font-titre text-2xl text-terre">Mentions légales</h2>
          <ul className="mt-4 grid gap-2 text-sm text-creme/85 md:grid-cols-2">
            {siteContent.legal.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  );
}

export default App;
