import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import type { ReactNode } from "react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import NewsPage from "@/pages/news/News";
import NewsArticlePage from "@/pages/news/NewsArticle";
import { newsArticles } from "@/data/news";
import { SEO } from "@/components/SEO";

vi.mock("@/components/layout/Layout", () => ({ Layout: ({ children }: { children: ReactNode }) => <main>{children}</main> }));
afterEach(cleanup);

function renderRoute(path: string) {
  return render(<HelmetProvider><MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <Routes>
      <Route path="/news" element={<NewsPage />} />
      <Route path="/news/:category" element={<NewsPage />} />
      <Route path="/news/:category/:slug" element={<NewsArticlePage />} />
    </Routes>
  </MemoryRouter></HelmetProvider>);
}

describe("news reading and metadata", () => {
  it.each(newsArticles)("uses the correct image, dates and CTA for $slug", async (article) => {
    const { container } = renderRoute(`/news/${article.category}/${article.slug}/`);
    const body = container.querySelector("article")!;
    const hero = body.querySelector('img[loading="eager"]');
    if (article.image) {
      expect(hero).toHaveAttribute("width", String(article.imageWidth));
      expect(hero).toHaveAttribute("height", String(article.imageHeight));
      expect(hero).toHaveAttribute("alt", article.imageAlt);
      expect(body.querySelectorAll(`img[src="${article.image}"]`)).toHaveLength(1);
    } else {
      expect(hero).toBeNull();
      expect(body.querySelectorAll("figure img")).toHaveLength(0);
    }
    expect(within(body).getByRole("link", { name: article.cta.label })).toHaveAttribute("href", article.cta.href);
    expect(body.querySelector(`time[datetime="${article.date}"]`)).not.toBeNull();
    expect(body.querySelector(`time[datetime="${article.updatedAt}"]`)).not.toBeNull();
    await waitFor(() => expect(document.querySelector('meta[property="og:image"]')).toHaveAttribute("content", article.image ? `https://teyesglobal.com${article.image}` : "https://teyesglobal.com/og-image.webp"));
    const schema = [...document.querySelectorAll('script[type="application/ld+json"]')].map(el => JSON.parse(el.textContent!)).find(value => value["@type"] === "NewsArticle");
    if (article.image) {
      expect(schema.image).toBe(`https://teyesglobal.com${article.image}`);
    } else {
      expect(schema.image).toBeUndefined();
    }
    expect(schema.dateModified).toBe(article.updatedAt);
  });

  it("indexes the industry category now that it has articles", async () => {
    renderRoute("/news/industry/");
    expect(screen.getByRole("link", { name: /Sony Exits North American Car Audio/ })).toBeInTheDocument();
    await waitFor(() => expect(document.querySelector('meta[name="robots"]')).toHaveAttribute("content", "index, follow"));
  });

  it("advertises every category that has articles", async () => {
    renderRoute("/news/");
    expect(screen.getByRole("link", { name: "Industry Insights" })).toHaveAttribute("href", "/news/industry/");
    await waitFor(() => expect(document.querySelector('meta[name="robots"]')).toHaveAttribute("content", "index, follow"));
  });

  it("shows the car audio range inside the exhibition article", () => {
    renderRoute("/news/exhibitions/automechanika-frankfurt-2026/");
    expect(screen.getByRole("img", {
      name: "TEYES car audio demonstration display with speakers, amplifiers, head units and a subwoofer",
    })).toHaveAttribute("src", "/assets/news/automechanika-2026-audio-demo-large.webp");
  });

  it("gives article media more desktop width than the reading column", () => {
    renderRoute("/news/exhibitions/automechanika-frankfurt-2026/");
    expect(screen.getByTestId("news-article-canvas")).toHaveClass("max-w-5xl");
    expect(screen.getByTestId("news-article-prose")).toHaveClass("max-w-4xl");
  });

  it("preserves nofollow for existing noindex consumers", async () => {
    render(<HelmetProvider><SEO title="Utility" description="Utility page" path="/utility/" noindex /></HelmetProvider>);
    await waitFor(() => expect(document.querySelector('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow"));
  });
});

describe("sample evaluation and complete system-choice guide", () => {
  it("renders the complete independent guide and accessible comparison table", () => {
    renderRoute("/news/industry/keep-factory-radio-or-replace-head-unit/");
    expect(screen.getByRole("img", { name: /Three planning routes/ })).toHaveClass("object-contain", "h-auto");
    expect(screen.getByRole("img", { name: /Three planning routes/ })).not.toHaveClass("object-cover");
    expect(screen.getByRole("heading", { name: "When keeping the factory radio makes sense" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "If the customer wants both, quote one coherent system" })).toBeInTheDocument();
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.queryByText(/Technically reviewed by/)).not.toBeInTheDocument();
  });
  it("adds a sample record to the existing guide without inventing test results", () => {
    renderRoute("/news/industry/sony-exit-north-america-head-unit-supplier-checklist/");
    expect(screen.getByRole("heading", { name: "How to evaluate an Android head unit sample before stocking it" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Download the blank sample evaluation record (CSV)" })).toHaveAttribute("href", "/downloads/head-unit-sample-evaluation-record.csv");
    expect(screen.getByRole("columnheader", { name: "Record after evaluation" })).toBeInTheDocument();
    expect(screen.queryByText(/Technically reviewed by/)).not.toBeInTheDocument();
  });
});

describe("regional exit reporting corrections", () => {
  it("keeps regional support and warranty distinct without a fabricated reviewer", () => {
    renderRoute("/news/industry/sony-car-audio-global-exit-transition-timeline/");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Regional Transition Timeline");
    expect(screen.getByText(/field, sales and technical support for industry partners through March 2027/)).toBeInTheDocument();
    expect(screen.getByText(/A dealer-support cutoff is not itself a warranty expiry/)).toBeInTheDocument();
    expect(screen.queryByText(/Reviewed by/)).not.toBeInTheDocument();
  });
  it("preserves the practical sample worksheet while narrowing firmware scope", () => {
    renderRoute("/news/industry/sony-exit-north-america-head-unit-supplier-checklist/");
    expect(screen.getByRole("link", { name: "TEYES UK firmware page" })).toHaveAttribute("href", "https://www.teyes.uk/pages/firmwares");
    expect(screen.getByRole("link", { name: "Download the blank sample evaluation record (CSV)" })).toHaveAttribute("href", "/downloads/head-unit-sample-evaluation-record.csv");
    expect(screen.getByRole("heading", { name: "How to evaluate an Android head unit sample before stocking it" })).toBeInTheDocument();
  });
});
