import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, viewport-fit=cover",
      },
      {
        title:
          "Kavya Dresses | Ladies Tailor & Designer Blouse Stitching in Bengaluru",
      },
      {
        name: "description",
        content:
          "Kavya Dresses is a premium ladies tailoring boutique in Chandra Layout, Canara Bank Colony, Bengaluru. Designer blouse stitching, bridal blouse, lehenga, long frock, kurti stitching, aari & maggam work, alterations and custom stitching.",
      },
      {
        name: "keywords",
        content:
          "ladies tailor in Bengaluru, ladies tailoring shop, designer blouse stitching, bridal blouse stitching, custom blouse stitching, lehenga stitching, long frock stitching, kurti stitching, alteration services, silk saree blouse, machine work, hand work, embroidery, aari work, maggam work, women's boutique, tailoring shop in Chandra Layout, tailoring shop in Canara Bank Colony, best ladies tailor near me",
      },
      { name: "author", content: "Kavya Dresses" },
      { name: "theme-color", content: "#7A4B2A" },
      { name: "robots", content: "index, follow" },
      {
        property: "og:title",
        content:
          "Kavya Dresses | Ladies Tailor & Designer Blouse Stitching in Bengaluru",
      },
      {
        property: "og:description",
        content:
          "Premium ladies tailoring boutique in Bengaluru — designer blouses, bridal wear, lehenga, long frock, kurti, aari & maggam work, alterations and custom stitching.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:site_name", content: "Kavya Dresses" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Kavya Dresses | Ladies Tailor in Bengaluru",
      },
      {
        name: "twitter:description",
        content:
          "Designer blouse, bridal blouse, lehenga, long frock & kurti stitching in Chandra Layout, Bengaluru.",
      },
      { name: "geo.region", content: "IN-KA" },
      { name: "geo.placename", content: "Bengaluru" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700;800&family=Great+Vibes&family=Poppins:wght@300;400;500;600&family=Noto+Sans+Kannada:wght@400;500;600;700&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "canonical", href: "/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ClothingStore",
          name: "Kavya Dresses",
          description:
            "Premium ladies tailoring boutique specialising in designer blouse stitching, bridal wear, lehenga, long frock, kurti stitching, aari and maggam work, embroidery and alterations in Bengaluru.",
          telephone: "+918951722312",
          currenciesAccepted: "INR",
          priceRange: "₹₹",
          address: {
            "@type": "PostalAddress",
            streetAddress:
              "No.16, 8th Cross, Prasanthi Nilaya, Opposite Skyline Apartment, Chandra Layout, 2nd Stage Road, Canara Bank Colony",
            addressLocality: "Bengaluru",
            addressRegion: "Karnataka",
            postalCode: "560072",
            addressCountry: "IN",
          },
          areaServed: "Bengaluru",
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
              ],
              opens: "10:00",
              closes: "20:30",
            },
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: "Sunday",
              opens: "10:00",
              closes: "14:00",
            },
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
