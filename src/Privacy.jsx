import { siteContent } from "./content";

function Privacy() {
  const { privacy } = siteContent;

  return (
    <div id="top" className="text-creme">
      <header className="sticky top-0 z-50 border-b border-terre/45 bg-mousse/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-8">
          <div>
            <a href="/" className="font-titre text-2xl font-bold text-creme hover:text-terre">
              {siteContent.nom}
            </a>
            <p className="text-xs uppercase tracking-[0.24em] text-terre">{siteContent.accroche}</p>
          </div>
          <a
            href="/"
            className="rounded-full border border-terre/50 bg-terre px-5 py-2 text-sm font-semibold text-encre transition hover:bg-[#ffe27a]"
          >
            Retour au site
          </a>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-5xl px-4 py-10 md:px-8 md:py-14">
          <div className="rounded-3xl border border-terre/55 bg-mousse/88 p-6 shadow-warm backdrop-blur-sm md:p-10">
            <div className="border-l-4 border-terre pl-5">
              <h1 className="font-titre text-4xl leading-tight text-creme md:text-5xl">
                {privacy.titre}
              </h1>
              <p className="mt-5 max-w-3xl text-base/relaxed text-creme/90 md:text-lg">
                {privacy.intro}
              </p>
              <div className="mt-7 space-y-5">
                {privacy.sections.map((section) => (
                  <div key={section.titre}>
                    <h2 className="font-titre text-2xl text-terre">{section.titre}</h2>
                    <p className="mt-2 text-sm/relaxed text-creme/90 md:text-base/relaxed">
                      {section.texte}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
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

export default Privacy;
