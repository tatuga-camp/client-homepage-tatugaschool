import { MdArrowForward, MdOutlineSchedule } from "react-icons/md";
import type { Language } from "../../interfaces";
import { HOW_TO_TOPICS, howToDemoUrl } from "../../data/howTo";
import { HowToDataLanguage } from "../../data/languages/howTo";

/**
 * The how-to topics. Each card opens that topic's demo in the teacher app or the student app,
 * where the visitor follows the steps on the real screens with sample data.
 */
function HowToTopics({
  language,
  heading,
}: {
  language: Language;
  /** Replaces the default "Try it yourself" heading. */
  heading?: string;
}) {
  return (
    <section className="bg-background-color py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold leading-tight text-icon-color sm:text-4xl">
            {heading ?? HowToDataLanguage.section_heading(language)}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-icon-color/70">
            {HowToDataLanguage.section_line(language)}
          </p>
        </div>

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-5">
          {HOW_TO_TOPICS.map((topic, index) => (
            <li key={topic.id} className="flex">
              <a
                href={howToDemoUrl(topic.id, language)}
                className="group flex w-full flex-col rounded-[2rem] bg-white p-6 ring-1 ring-icon-color/10 transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(56,55,103,0.45)] hover:ring-primary-color/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-color sm:p-7"
              >
                <span className="flex items-center justify-between gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-warning-color/30 text-lg font-bold text-icon-color"
                  >
                    {index + 1}
                  </span>
                  <span className="flex items-center gap-1.5 text-sm text-icon-color/60">
                    <MdOutlineSchedule aria-hidden="true" className="h-4 w-4" />
                    {HowToDataLanguage.minutes(language, topic.minutes)}
                  </span>
                </span>
                {topic.app === "student" && (
                  <span className="mt-5 inline-flex w-max items-center rounded-full bg-info-color/20 px-3 py-1 text-sm font-semibold text-icon-color">
                    {HowToDataLanguage.student_view(language)}
                  </span>
                )}
                <span
                  className={`block text-xl font-semibold leading-snug text-icon-color ${
                    topic.app === "student" ? "mt-3" : "mt-5"
                  }`}
                >
                  {topic.title(language)}
                </span>
                <span className="mt-2 block flex-1 leading-relaxed text-icon-color/70">
                  {topic.summary(language)}
                </span>
                <span className="mt-6 inline-flex h-11 w-max items-center justify-center gap-2 rounded-full bg-primary-color px-5 font-semibold text-white transition-colors group-hover:bg-primary-color-hover group-active:bg-primary-color-focus">
                  {HowToDataLanguage.try_it(language)}
                  <MdArrowForward
                    aria-hidden="true"
                    className="h-5 w-5 transition-transform motion-safe:group-hover:translate-x-0.5"
                  />
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default HowToTopics;
