import type { Dict } from '@/lib/i18n/en';
import { siteConfig, type Lang } from '@/lib/site-config';
import { Command } from './command';
import { Demo, ShowButton } from './demo';
import { LangLink } from './lang-link';

const VIEWS = ['sequence', 'metro', 'critical', 'ring'] as const;

const app = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: siteConfig.name,
  url: siteConfig.url,
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'macOS',
  license: siteConfig.license,
  downloadUrl: siteConfig.download,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

function Picture({ name, lang, alt }: { name: string; lang: Lang; alt: string }) {
  return <img src={`/images/${name}-${lang}.webp`} alt={alt} width={1440} height={900} loading="lazy" />;
}

export function Landing({ t, lang }: { t: Dict; lang: Lang }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ ...app, description: t.description }) }}
      />
      <header className="wrap top">
        <a className="logo" href={lang === 'ko' ? '/ko/' : '/'}>
          <img src="/favicon.svg" alt="" width={34} height={34} />
          GoViz
        </a>
        <a href={siteConfig.github}>GitHub</a>
        <LangLink to={lang === 'ko' ? 'en' : 'ko'}>{t.otherLang}</LangLink>
      </header>
      <main>
        <section className="wrap hero">
          <h1>{t.hero.title}</h1>
          <p className="lead">{t.hero.lead}</p>
          <div className="actions">
            <a className="btn" href={siteConfig.download}>
              {t.hero.download}
            </a>
            <a className="btn quiet" href={siteConfig.github}>
              GitHub
            </a>
          </div>
          <p className="fine">{t.hero.facts}</p>
        </section>

        <Demo lang={lang} {...t.demo}>
          <section className="band">
            <div className="wrap">
              <h2>{t.bug.title}</h2>
              <p className="lead">{t.bug.lead}</p>
              <div className="three">
                <article>
                  <pre className="shot" tabIndex={0}>
                    <code>
                      {'answers := make(chan string)\nfor i, server := range servers {\n    took := …\n    '}
                      <b>go</b>
                      {' ask(server, took, answers)\n}\n'}
                      <b>return</b>
                      {' <-answers'}
                    </code>
                  </pre>
                  <h3>{t.bug.code.title}</h3>
                  <p>{t.bug.code.body}</p>
                </article>
                <article>
                  <Picture name="leak" lang={lang} alt={t.bug.picture.alt} />
                  <h3>{t.bug.picture.title}</h3>
                  <p>{t.bug.picture.body}</p>
                </article>
                <article>
                  <pre className="shot" tabIndex={0}>
                    <code>
                      {'24  answers <- server\n    '}
                      <em>↑ {t.bug.fix.stuck}</em>
                      {'\n\n'}
                      <del>{'- answers := make(chan string)'}</del>
                      {'\n'}
                      <ins>{'+ answers := make(chan string, 3)'}</ins>
                    </code>
                  </pre>
                  <h3>{t.bug.fix.title}</h3>
                  <p>{t.bug.fix.body}</p>
                </article>
              </div>
            </div>
          </section>

          <section className="wrap part">
            <h2>{t.questions.title}</h2>
            <p className="lead">{t.questions.lead}</p>
            <div className="two">
              {VIEWS.map((view) => {
                const q = t.questions.items[view];
                return (
                  <article className="question" key={view}>
                    <Picture name={view} lang={lang} alt={q.alt} />
                    <h3>{q.title}</h3>
                    <p>{q.body}</p>
                    <ShowButton scene={view}>
                      {t.questions.show} {q.view}
                    </ShowButton>
                  </article>
                );
              })}
            </div>
          </section>
        </Demo>

        <section className="band" id="start">
          <div className="wrap">
            <h2>{t.start.title}</h2>
            <ol className="three steps">
              <li>
                <h3>{t.start.record.title}</h3>
                <p>{t.start.record.body}</p>
                <Command text="go test -trace trace.out ." copy={t.start.copy} copied={t.start.copied} />
                <p>{t.start.record.server}</p>
                <Command
                  text="curl -o trace.out localhost:6060/debug/pprof/trace"
                  copy={t.start.copy}
                  copied={t.start.copied}
                />
              </li>
              <li>
                <h3>{t.start.open.title}</h3>
                <p>{t.start.open.body}</p>
                <a className="btn" href={siteConfig.download}>
                  {t.hero.download}
                </a>
              </li>
              <li>
                <h3>{t.start.play.title}</h3>
                <p>{t.start.play.body}</p>
                <div className="keys" aria-hidden="true">
                  <kbd>←</kbd>
                  <kbd>→</kbd>
                  <kbd>Space</kbd>
                </div>
              </li>
            </ol>
            <div className="note">
              <h3>{t.start.first.title}</h3>
              <p>
                {t.start.first.body} <a href={siteConfig.openAnyway[lang]}>{t.start.first.link}</a>
              </p>
            </div>
          </div>
        </section>

        <section className="wrap part">
          <h2>{t.honest.title}</h2>
          <p className="lead">{t.honest.body}</p>
        </section>
      </main>
      <footer className="wrap fine">
        <span>GoViz</span>
        <a href={siteConfig.github}>GitHub</a>
        <a href={siteConfig.download}>{t.footer.releases}</a>
        <a href={siteConfig.issues}>{t.footer.issues}</a>
        <a href={siteConfig.license}>{t.footer.license}</a>
      </footer>
    </>
  );
}
