import ClosingCta from "../components/home/ClosingCta";
import HowToTopics from "../components/home/HowToTopics";
import SEOHead from "../components/seo/SEOHead";
import { HowToDataLanguage } from "../data/languages/howTo";
import Layout from "../layouts/HomepageLayout";
import { useGetLanguage } from "../react-query";

// Server-rendered per request like every page here: the custom App's
// getInitialProps reads the language from the `lang` cookie.
function HowTo() {
  const language = useGetLanguage();
  const lang = language.data ?? "en";

  return (
    <Layout>
      <SEOHead
        title={HowToDataLanguage.seo_title(lang)}
        description={HowToDataLanguage.seo_description(lang)}
      />
      <main className="font-Anuphan">
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h1 className="text-4xl font-bold leading-[1.2] text-icon-color sm:text-5xl sm:leading-[1.2]">
                {HowToDataLanguage.page_heading(lang)}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-icon-color/75 sm:text-xl sm:leading-relaxed">
                {HowToDataLanguage.page_intro(lang)}
              </p>
            </div>
          </div>
        </section>

        <HowToTopics
          language={lang}
          heading={HowToDataLanguage.page_topics_heading(lang)}
        />

        <ClosingCta language={lang} />
      </main>
    </Layout>
  );
}

export default HowTo;
