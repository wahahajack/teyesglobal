# Editorial brief — Android head-unit firmware rollout control

## Candidate decision

**Proceed to draft and independent review.**

Working title: **Android Head Unit Firmware Update Checklist for Dealers and Installers**

Content family: Technical & Installation Guide. Existing site taxonomy: Industry Insights (do not create a new category without an architecture change).

Target audience: overseas Android head-unit distributors, dealer service managers, installation shops and technical-support teams.

Reader question: How should a dealer or installer stage a head-unit firmware update across customer vehicles or mixed-model stock without treating one file or one successful unit as proof for the whole range?

Direct answer: Identify the exact unit and dependencies, freeze the update and recovery inputs, test one representative installation, verify retained functions and audio/camera/connectivity behavior, then release only to the matching configuration while keeping a version and incident record.

Incremental value: Existing TEYESGLOBAL supplier content asks whether a supplier has an update and recovery process. This guide explains the post-purchase operational rollout: configuration fingerprint, staging ring, pre/post evidence, stop conditions and mixed-model release control.

Search intent: primarily procedural B2B/installer intent. Search demand is **unknown**; keyword phrases are hypotheses, not volume findings.

Primary keyword hypothesis: `Android head unit firmware update checklist`

Secondary hypotheses:

- `car stereo firmware update dealer`
- `Android head unit firmware compatibility`
- `head unit firmware update recovery`
- `CC4 firmware update`

## Candidate score

| Dimension | Score / 5 | Reason |
|---|---:|---|
| B2B customer utility | 5 | Reduces support, installation and return risk for dealers handling repeated jobs. |
| Source quality | 5 | Official DUDUAUTO release/instructions, ATOTO official guide and TEYES official regional documentation. |
| Distinct original analysis | 5 | Converts vendor-specific instructions into a configuration-bound rollout and evidence workflow. |
| TEYESGLOBAL fit | 5 | Directly supports distributors/installers and can discuss the verified CC4-range OTA boundary without making product-performance claims. |
| Evergreen potential | 5 | The change-control method remains useful beyond this week's release. |
| SEO/search opportunity | 3 | Clear procedural phrasing and observable existing answers, but no verified volume or difficulty data. |
| **Total** | **28 / 30** | Passes the mandatory content gate, subject to independent review. |

## Cannibalization check

- `/news/industry/sony-exit-north-america-head-unit-supplier-checklist/` covers supplier selection and a sample evaluation record. Link to it for procurement questions; do not repeat its supplier checklist.
- `/news/industry/keep-factory-radio-or-replace-head-unit/` covers system choice, not update execution.
- No existing TEYESGLOBAL page was found whose primary intent is dealer firmware rollout and recovery control.

## Scope and evidence limits

- Do not claim hands-on testing of DUDUOS 3.8, ATOTO X10 or any TEYES firmware.
- Do not present DUDUAUTO or ATOTO instructions as applying to TEYES.
- Do not claim a firmware update is necessary, safe or compatible without exact product documentation.
- Do not describe CC4 PRO performance or current update availability. The verified TEYES-specific statement is limited to the TEYES UK page's statement that CC4-range firmware is OTA-only and its published precautions.
- Do not imply the checklist replaces the manufacturer's instructions or a qualified installer.

## Metadata

- Proposed slug: `android-head-unit-firmware-update-checklist-dealers`
- SEO title: `Android Head Unit Firmware Update Checklist for Dealers`
- Meta description: `Android head-unit firmware checklist for dealers: identify the exact unit, stage one installation, verify integrations, record results and plan recovery.`
- Category in current site: Industry Insights
- Byline: TEYES Editorial
- Publication date: 2026-11-30
- CTA: ask distributors/installers to bring the exact model, current software, vehicle, integration package and observed issue to a TEYES distribution discussion.

## Internal links

- `/news/industry/sony-exit-north-america-head-unit-supplier-checklist/` — supplier selection and sample-evaluation context.
- `/products/cc4-pro/` — product context only; no update claim.
- `/solutions/distributors/` — B2B channel context.
- `/contact/?inquiry=distribution` — commercial/technical enquiry CTA.

## External sources

- https://forum.dudu-auto.com/d/4540-duduos-38-official-release-is-now-rolling-out
- https://www.atotodirect.com/blogs/guides/how-to-update-atoto-firmware
- https://www.teyes.uk/pages/firmwares

## Technical/editorial plan

- Use the existing NewsArticle and BreadcrumbList rendering; do not add FAQ, Product or certification markup.
- Owner visual decision (30 November 2026): publish the article without a hero or inline illustration rather than reuse a product image that does not document the firmware workflow. Use the existing image-free news-card placeholder; use the site's generic social image; omit the NewsArticle image property for this article.
- Alt: `Dealer firmware rollout sequence from unit identification through staged verification and controlled release`
- Caption: `Suggested configuration-bound firmware rollout sequence for dealers and installers.`
- Use the site's supported `seoTitle` field for the HTML title only if it is present in the current article type and renderer; otherwise use the H1/title as the title element and remove the separate SEO-title proposal. Do not add a dormant metadata field.
- Verify rendered title/meta/H1, canonical, robots, structured data, absence of article imagery, category listing, sitemap and mobile layout on the exact preview.
- Before merge, require a named TEYES technical reviewer to check the workflow and all TEYES-specific wording against current approved documentation. Record the reviewer and reviewed commit only after that review occurs; do not invent attribution.
- Final legal/safety position: operational guidance only; manufacturer instructions and exact-product support take priority.

