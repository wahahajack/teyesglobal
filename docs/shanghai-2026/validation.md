# Validation and delivery

- Base: origin/main 2e3a33e (fetched 2026-12-09). Original local main was 48 commits behind; the existing feat/about-news-sections worktree and its uncommitted changes were preserved. Isolated branch: codex/shanghai-2026-news.
- Full production build: passed; 40 prerendered routes, 37 indexable routes. Final build repeated after narrowing the portrait-cover height rule.
- Automated suite: 19 files, 226 tests passed with --maxWorkers=2 --testTimeout=60000. First run: 223 passed, one existing file-scanning security test exceeded 5 seconds; no assertion weakened.
- Modified-file ESLint: passed.
- Additional standalone TypeScript check: 9 errors. Baseline compile using origin/main versions of changed source files reproduced the same 9 diagnostics in ProductsSection and existing tests. No diagnostics in the new article/gallery/test. Existing debt remains outside this news change.
- Desktop: 1440×1000. Mobile: 390×844. Eight article images loaded, zero page JavaScript errors, no horizontal overflow. Full-page screenshots reviewed. Native proportions retained, no destructive crop.
- Links: CC4 Pro, Android head units, car audio, distributor CTA, editorial profile and related news returned 200 with the expected H1 on the built preview.
- SEO: one H1, title and description; production self-canonical; absolute Open Graph/Twitter image; one NewsArticle with 8 associated ImageObject records, one BreadcrumbList; no extra FAQ or competing Article schema introduced.
- Sitemap and exhibition/news lists automatically discover the new article. Pre-rendered HTML contains the complete text and image descriptions without requiring search engines to execute JavaScript.
- Optimized selected images: 28,566,804 → 1,714,226 bytes (94.0% reduction).

| Image | Original bytes | WebP bytes | Reduction |
|---|---:|---:|---:|
| teyes-shanghai-2026-booth.webp | 3843684 | 254368 | 93.4% |
| teyes-shanghai-2026-cc4-pro-display.webp | 2723237 | 114748 | 95.8% |
| teyes-shanghai-2026-touchscreen-experience.webp | 3350649 | 172916 | 94.8% |
| teyes-shanghai-2026-car-audio-wall.webp | 3550352 | 220924 | 93.8% |
| teyes-shanghai-2026-table-discussion.webp | 4128717 | 258032 | 93.8% |
| teyes-shanghai-2026-visitor-conversations.webp | 3813941 | 257114 | 93.3% |
| teyes-shanghai-2026-product-demonstrations.webp | 3826537 | 269656 | 93.0% |
| teyes-shanghai-2026-accessory-display.webp | 3329687 | 166468 | 95.0% |

Full article: article.md. Sources and review boundaries: review.md. Exact source-to-image mapping: photo-manifest.json. Original ZIP and 11 extracted originals are retained locally outside the repository.

Remaining review: owner approval of wording/photos; update publication date if approved later; existing TypeScript debt. Search ranking, indexing timing and AI citations cannot be established from technical checks. No merge or production publication performed.
