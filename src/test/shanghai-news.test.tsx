import { render, screen, waitFor } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import NewsArticlePage from '@/pages/news/NewsArticle';
import NewsPage from '@/pages/news/News';

const route = '/news/exhibitions/automechanika-shanghai-2026/';
function show(path: string) {
  return render(<HelmetProvider><MemoryRouter initialEntries={[path]}><Routes><Route path='/news/:category/:slug' element={<NewsArticlePage />} /><Route path='/news/:category' element={<NewsPage />} /></Routes></MemoryRouter></HelmetProvider>);
}
it('renders the real photo galleries and one consistent article schema', async () => {
  const { container } = show(route);
  expect(container.querySelectorAll('article figure img')).toHaveLength(8);
  expect(screen.getAllByTestId('article-gallery')).toHaveLength(4);
  expect(screen.getByRole('link', { name: 'Become a TEYES Dealer' })).toHaveAttribute('href', '/solutions/distributors/');
  expect(screen.getByText(/These are figures for Automechanika Shanghai as a whole/)).toBeInTheDocument();
  for (const img of container.querySelectorAll('article figure img')) {
    expect(img).toHaveAttribute('alt');
    expect(img).toHaveClass('object-contain');
  }
  await waitFor(() => expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute('href', `https://teyesglobal.com${route}`));
  const schemas = [...document.querySelectorAll('script[type="application/ld+json"]')].map(el => JSON.parse(el.textContent!));
  const articles = schemas.filter(s => s['@type'] === 'NewsArticle');
  expect(articles).toHaveLength(1);
  expect(articles[0].associatedMedia).toHaveLength(8);
  expect(new Set(articles[0].associatedMedia.map((p: {contentUrl: string}) => p.contentUrl)).size).toBe(8);
  expect(schemas.filter(s => s['@type'] === 'BreadcrumbList')).toHaveLength(1);
});
it('lists Shanghai in the exhibition category', () => {
  show('/news/exhibitions/');
  expect(screen.getByRole('link', { name: /TEYES Celebrates a Successful Automechanika Shanghai 2026/ })).toHaveAttribute('href', route);
});
