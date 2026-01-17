import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

export const locales = ["en", "tr", "ar"] as const;

const withNextIntl = createNextIntlPlugin({
  requestConfig: "./i18n/request.ts",
  experimental: {
    createMessagesDeclaration: locales.flatMap((locale) => [
      `packages/i18n/${locale}.json`,
      `i18n/messages/${locale}.json`,
    ]),
  },
});

const nextConfig: NextConfig = {
  transpilePackages: ["#/packages/ui"],
};

export default withNextIntl(nextConfig);
