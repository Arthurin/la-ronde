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
    document.getElementById("fiche-produit")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="text-nuit">
      <header className="sticky top-0 z-50 border-b border-black/10 bg-creme/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-8">
          <div>
            <p className="font-titre text-2xl font-bold">{siteContent.nom}</p>
            <p className="text-xs uppercase tracking-[0.2em] text-mousse/80">{siteContent.accroche}</p>
          </div>
          <a
            href="#contact"
            className="rounded-full bg-mousse px-5 py-2 text-sm font-semibold text-creme transition hover:bg-nuit"
          >
            Contacter
          </a>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[1.3fr_1fr] md:px-8 md:py-16">
          <div className="rounded-3xl bg-gradient-to-br from-mousse to-nuit p-8 text-creme shadow-warm md:p-12">
            <p className="mb-4 inline-block rounded-full border border-creme/20 px-4 py-1 text-xs uppercase tracking-[0.25em]">
              Collection La rOnde
            </p>
            <h1 className="font-titre text-4xl leading-tight md:text-6xl">{siteContent.accroche}</h1>
            {siteContent.accueil.map((line) => (
              <p key={line} className="mt-5 max-w-xl text-base/relaxed text-creme/90 md:text-lg">
                {line}
              </p>
            ))}
          </div>
          <div className="relative overflow-hidden rounded-3xl bg-sable p-4 shadow-warm">
            <img
              src={toAssetUrl(products[0].photos[0])}
              alt={products[0].nom}
              className="h-full min-h-72 w-full rounded-2xl object-cover"
            />
            <div className="absolute bottom-8 left-8 rounded-xl bg-creme/90 px-4 py-3">
              <p className="font-titre text-xl">{products[0].nom}</p>
              <p className="text-sm text-mousse">Près de Rennes</p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-8 md:px-8">
          <h2 className="mb-6 font-titre text-3xl md:text-4xl">Mes créations</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <button
                type="button"
                key={product.id}
                onClick={() => switchProduct(product.id)}
                className={`group overflow-hidden rounded-2xl border bg-creme text-left shadow-warm transition ${
                  selected.id === product.id ? "border-mousse" : "border-black/10 hover:border-terre/60"
                }`}
              >
                <img src={toAssetUrl(product.photos[0])} alt={product.nom} className="h-52 w-full object-cover" />
                <div className="p-4">
                  <h3 className="font-titre text-xl">{product.nom}</h3>
                  <p className="mt-2 text-sm text-black/70">{product.description[0]}</p>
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
            <article className="overflow-hidden rounded-3xl border border-black/10 bg-creme shadow-warm">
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
                      idx === imageIndex ? "border-mousse" : "border-black/10"
                    }`}
                  >
                    <img src={toAssetUrl(image)} alt={`${selected.nom} miniature ${idx + 1}`} className="h-20 w-full object-cover" />
                  </button>
                ))}
              </div>
              {selected.video ? (
                <div className="p-4 pt-0">
                  <video controls className="w-full rounded-xl border border-black/10">
                    <source src={toAssetUrl(selected.video)} type="video/mp4" />
                  </video>
                </div>
              ) : null}
            </article>

            <aside className="space-y-4 rounded-3xl bg-sable p-6 shadow-warm md:p-8">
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
          <article className="overflow-hidden rounded-2xl border border-black/10 bg-creme shadow-warm">
            <img src={toAssetUrl(selected.avant)} alt={`${selected.nom} avant transformation`} className="h-72 w-full object-cover" />
            <div className="p-5">
              <p className="text-xs uppercase tracking-[0.25em] text-mousse">Avant transformation</p>
              <p className="mt-3 text-sm/relaxed">{selected.surMesure}</p>
            </div>
          </article>

          <article id="contact" className="rounded-2xl bg-nuit p-6 text-creme shadow-warm md:p-8">
            <h2 className="font-titre text-3xl">{siteContent.contact.titre}</h2>
            <p className="mt-4 text-creme/90">{siteContent.contact.intro}</p>
            <div className="mt-5 space-y-2">
              <a className="block text-xl font-semibold hover:text-sable" href={`tel:${siteContent.contact.tel.replaceAll(" ", "")}`}>
                {siteContent.contact.tel}
              </a>
              <a className="block text-xl font-semibold hover:text-sable" href={`mailto:${siteContent.contact.mail}`}>
                {siteContent.contact.mail}
              </a>
            </div>
            <div className="mt-7 border-t border-creme/20 pt-5">
              <p className="font-titre text-2xl">{siteContent.artisane.nom}</p>
              <p className="uppercase tracking-[0.16em] text-creme/80">{siteContent.artisane.role}</p>
              {siteContent.artisane.bio.map((line) => (
                <p key={line} className="mt-3 text-sm/relaxed text-creme/90">
                  {line}
                </p>
              ))}
            </div>
          </article>
        </section>
      </main>

      <footer className="mt-8 border-t border-black/10 bg-creme/80">
        <div className="mx-auto max-w-6xl px-4 py-7 md:px-8">
          <h2 className="font-titre text-2xl">Mentions légales</h2>
          <ul className="mt-4 grid gap-2 text-sm text-black/75 md:grid-cols-2">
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
