import Link from "next/link";
import type { Language } from "../../interfaces";
import { HomeDataLanguage } from "../../data/languages/home";
import { useGetUser } from "../../react-query/user";

/**
 * The blue band that closes a page: sign up (or go to your school when
 * already signed in) and compare plans.
 */
function ClosingCta({ language }: { language: Language }) {
  const user = useGetUser();
  const mainUrl = process.env.NEXT_PUBLIC_MAIN_CLIENT_URL;

  const primaryCta = user.data
    ? {
        href: user.data.favoritSchool
          ? `${mainUrl}/school/${user.data.favoritSchool}`
          : `${mainUrl}`,
        label: HomeDataLanguage.cta_go_school(language),
      }
    : {
        href: `${mainUrl}/auth/sign-up`,
        label: HomeDataLanguage.cta_sign_up(language),
      };

  return (
    <section className="bg-primary-color">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-4 py-16 sm:px-6 sm:py-20 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
            {HomeDataLanguage.closing_heading(language)}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/80">
            {HomeDataLanguage.closing_body(language)}
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a
            href={primaryCta.href}
            className="inline-flex h-14 items-center justify-center rounded-full bg-white px-8 text-lg font-semibold text-primary-color transition-colors hover:bg-background-color"
          >
            {primaryCta.label}
          </a>
          <Link
            href="/price"
            className="inline-flex h-14 items-center justify-center rounded-full px-7 text-lg font-semibold text-white ring-1 ring-white/40 transition-colors hover:ring-white"
          >
            {HomeDataLanguage.compare_plans(language)}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ClosingCta;
