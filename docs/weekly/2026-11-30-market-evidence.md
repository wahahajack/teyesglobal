# TEYESGLOBAL weekly evidence — 2026-11-30

Research window: 2026-11-23 through 2026-11-30 (Asia/Shanghai).

## Evidence handling

- **Confirmed** means an official source or a dated first-party announcement supports the stated scope.
- **Vendor claim** means the manufacturer states a specification, reliability result or commercial benefit that was not independently tested in this run.
- **Trade report / attributed observation** means a named industry publication reports statements from a company or dealer.
- **Inference** is TEYESGLOBAL analysis, not a reported fact.

## Material developments

### 1. DUDUOS 3.8 stable release — global Android head-unit software / installation channel

- **Confirmed, official vendor forum, 2026-11-28:** DUDUAUTO released DUDUOS 3.8 as a stable build after its public-beta cycle. The release adds Smart Driving layout changes, right-hand-drive support, six-way 360-degree views with ADAS, split-APK installation, six-channel DSP phase inversion and expanded CANBUS support.
- **Confirmed, official release instructions:** packages and local-update instructions differ across the 7870, 7862, 7865 and 8581 platforms. The instructions publish MD5 hashes, exclude beta firmware from specified direct update paths and include model-specific handling for voice-assistant files.
- **Confirmed, vendor changelog:** fixes include 360-app frame stutter, high-output audio clipping/distortion, wake-from-sleep media failures, vehicle-information crashes, CANBUS telemetry issues and unexpected log storage growth.
- Sources:
  - https://forum.dudu-auto.com/d/4540-duduos-38-official-release-is-now-rolling-out
  - https://forum.dudu-auto.com/d/4540-duduos-38-official-release-is-now-rolling-out/1
- **Limit:** this run did not install or independently test DUDUOS 3.8. The release concerns DUDUAUTO products and does not establish TEYES compatibility or behavior.
- **B2B inference:** a distributor or installer should treat firmware as a configuration-specific controlled change. Model/SoC, current version, CANBUS profile, camera/DSP/voice components and recovery path need to be recorded before a fleet or customer-stock rollout.

### 2. ATOTO X10 flagship announcement — United States and Japan; broader global competitive signal

- **Vendor announcement, 2026-11-26:** ATOTO promoted the X10 as a flagship Android 13 line for the United States and Japan, with 8 GB RAM / 128 GB storage, screen sizes from 7 to 14.1 inches, wireless CarPlay and Android Auto, optional dual-camera recording, DriveChat AI, 36-band DSP and Wi-Fi/4G connectivity.
- **Vendor claim:** the announcement claims sub-10 mA sleep draw, wake in under two seconds, thermal control behavior and OTA firmware support. These claims were not independently tested in this run.
- **Confirmed current official-store terms:** the official store shows a one-year warranty with an extra 180 days after registration on example X10 products, a 30-day return period, and direct online/Amazon availability. Listed consumer prices and discounts vary by SKU; they are not wholesale terms.
- Sources:
  - https://www.globenewswire.com/news-release/2026/11/26/3410763/0/en/atoto-introduces-x10-ai-car-stereo-the-whole-dashboard-in-one-unit-dual-layer-qled-built-in-dual-channel-dash-cam-drivechat-ai-voice-and-36-band-dsp.html
  - https://www.atotodirect.com/pages/x10
  - https://www.atotodirect.com/blogs/guides/how-to-update-atoto-firmware
- **B2B inference:** integrated AI, camera, DSP and connectivity bundles increase the number of dependencies a dealer must demonstrate, support and restore after an update. A feature list alone does not show subscription cost, vehicle fitment, retained functions, update support or return exposure.

### 3. NVS Audio expands through a master distributor — United States motorcycle-audio channel

- **Trade report with named company statements, 2026-11-23:** NVS Audio appointed Thunderball Marketing as master distributor for nationwide dealer expansion. NVS targets about 50 qualified dealers and five distributors by the end of 2027. Dealers must be MECP certified or complete NVS training; graduates become authorized to carry the line.
- **Trade report:** NVS pairs high-power Harley-oriented speakers, wiring kits and DSP T-harnesses with week-long installer training. The source attributes a claimed two-hour installation saving per motorcycle to NVS's owner; this was not independently tested.
- Source: https://www.ceoutlook.com/2026/11/23/nvs-audio-products-go-national/
- **B2B inference:** training, fitment kits and authorization criteria are being used as channel-control tools, not merely after-sales services. This is a useful partner-program benchmark but is too motorcycle-specific to prove a general car-head-unit channel shift.

### 4. Sky High Car Audio shifts from distributor toward house brand — United States audio channel

- **Trade report with owner statements, 2026-11-23:** Sky High says it has reduced outside brands from 21 to 10 and intends to sell only its own brand within about two years. It reports around 600 storefronts and 30 international distributors, direct-to-consumer sales, and planned sell-through of remaining outside-brand inventory.
- Source: https://www.ceoutlook.com/2026/11/23/12v-distributor-becomes-its-own-brand/
- **Limit:** sales figures and future plans are company statements reported by trade media, not audited results.
- **B2B inference:** established distributors with direct consumer reach can become house-brand competitors and may reduce third-party shelf space. TEYES outreach should screen whether a prospect is committed to outside brands, building private label, or seeking exclusive territory.

### 5. RDVFL STREAMER-MINI — United States dealer add-on channel

- **Vendor announcement carried by trade media, 2026-11-23:** the Android 13 STREAMER-MINI adds Google Play applications to factory or aftermarket radios with wired CarPlay. It is stated to ship with 4 GB RAM, 32 GB storage, Wi-Fi-only connectivity, GPS, microSD expansion and a one-year warranty.
- Source: https://www.ceoutlook.com/2026/11/23/rdvfl-introduces-the-new-streamer-mini/
- **B2B inference:** add-on boxes remain an alternative where customers want applications without replacing the factory head unit. This reinforces the need to qualify the customer's desired outcome before quoting a complete Android head-unit replacement.

## Official platform and regulatory checks

- **EU:** no new CRA, RED or automotive-electronics requirement published in the window that materially changes last week's CRA importer analysis. The RED/CRA overlap and 2027 repeal timing remain unchanged.
- **United States:** no new BIS Connected Vehicles rule or NHTSA requirement identified in the window. Existing BIS aftermarket-hardware scope questions and NHTSA cybersecurity guidance remain monitoring items, not new weekly changes.
- **Canada:** ISED certification/registration pages showed no verified rule change affecting this product class.
- **South Africa:** ICASA type-approval requirements remain current; no new amendment found.
- **Middle East:** UAE TDRA Type Approval Policy v4 remains in force; no new weekly change found.
- **Australia and Southeast Asia:** no consequential verified ACMA, IMDA, MCMC/SIRIM, Indonesia Komdigi or Thailand NBTC change found for connected aftermarket head units in the window.
- **Google platform:** no material Android Auto / Android Automotive release-note change in the window that establishes a new aftermarket compatibility requirement.

## Primary-source technical baseline for the article candidate

- ATOTO's official firmware guide says similar-looking products may require different packages; buyers should verify model, manufacturing date/batch, hardware configuration and current version. Update routes differ by product; service firmware may be support-only. It warns against cross-model packages and interrupted power.
  - https://www.atotodirect.com/blogs/guides/how-to-update-atoto-firmware
- TEYES UK's firmware page states that CC4-range firmware is OTA-only, warns against incorrect firmware, instructs users to maintain power, and notes CANBUS/A/C issues that can follow incorrect app or update handling.
  - https://www.teyes.uk/pages/firmwares
- Existing TEYESGLOBAL supplier checklist already covers supplier-level firmware questions and sample evaluation. A new page must solve the distinct operational problem of controlled dealer rollout, not repeat supplier selection.
  - https://teyesglobal.com/news/industry/sony-exit-north-america-head-unit-supplier-checklist/

