import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";

import { locales } from "../next.config";
import { routing } from "./routing";

export default getRequestConfig(async () => {
  // This typically corresponds to the `[locale]` segment
  let locale = (await cookies()).get("NEXT_LOCALE")?.value;

  // Ensure that a valid locale is used
  if (
    !locale ||
    !routing.locales.includes(locale as (typeof locales)[number])
  ) {
    locale = routing.defaultLocale;
  }

  return {
    locale,
    messages: {
      // Monorepo-wide messages
      ...(await import(`packages/i18n/${locale}.json`)).default,
      // App-specific messages
      ...(await import(`./messages/${locale}.json`)).default,
    },
  };
});
