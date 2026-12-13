import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { SiteNav } from "@/components/site-nav";
import { ArtProvider } from "@/lib/art-context";
import { Toaster } from "sonner";
import appCss from "../styles.css?url";

const APP_NAME = "NotQuiteReal: AI art by Rahul Sharma";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "NotQuiteReal: AI art by Rahul Sharma. Images reality could not have volunteered. Reality, unfinished.",
      },
      { property: "og:title", content: APP_NAME },
      {
        property: "og:description",
        content:
          "NotQuiteReal: AI art by Rahul Sharma. Images reality could not have volunteered. Reality, unfinished.",
      },
      { property: "og:image", content: "https://notquitereal.art/og.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#08080a" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=IBM+Plex+Mono:wght@400;500&family=Outfit:wght@300;400;500;600&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: RootDocument,
});

function RootDocument() {
  return (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Rahul Sharma",
            url: "https://notquitereal.art",
            jobTitle: "AI artist",
            description: "AI art by Rahul Sharma. Reality, unfinished.",
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "NotQuiteReal",
            url: "https://notquitereal.art",
          })}
        </script>
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <ArtProvider>
            <div className="film-grain" aria-hidden="true" />
            <SiteNav />
            <Outlet />
            <Toaster
              theme="dark"
              position="bottom-center"
              toastOptions={{
                style: {
                  background: "var(--color-surface)",
                  color: "var(--color-fg)",
                  border: "1px solid var(--color-border)",
                },
              }}
            />
          </ArtProvider>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}
