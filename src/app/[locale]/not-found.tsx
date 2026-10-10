import Link from "next/link";
import { getDictionary } from "@/i18n/dictionary";

export default async function NotFound() {
  const { locale, dict } = await getDictionary();

  return (
    <section className="container-page flex min-h-svh flex-col justify-center py-32">
      <p className="text-kicker text-muted-foreground">404</p>
      <h1 className="text-h1 mt-5 max-w-2xl text-balance">{dict.notFound.title}</h1>
      <p className="text-muted-foreground mt-5 text-lg">{dict.notFound.body}</p>
      <Link
        href={`/${locale}`}
        className="bg-primary text-primary-foreground mt-10 inline-flex h-11 w-fit items-center rounded-full px-6 text-sm font-medium"
      >
        {dict.notFound.back}
      </Link>
    </section>
  );
}
