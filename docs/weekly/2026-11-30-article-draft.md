# Android Head Unit Firmware Update Checklist for Dealers and Installers

An Android head-unit firmware update should be treated as a controlled change to a defined product configuration—not as a generic file that can be copied across every unit with the same screen size or Android version.

For a dealer or installation shop, the practical sequence is simple: identify the exact unit and its connected systems, preserve the update and recovery inputs, stage the release on one representative installation, verify the functions the customer needs, and expand the rollout only to configurations covered by that evidence.

This guide is an operational checklist for dealers, distributors and installers. It does not replace the manufacturer's instructions, confirm compatibility for a particular vehicle or report a TEYESGLOBAL hands-on firmware test.

## Why firmware rollout needs configuration control

A head unit's visible model name is only part of the configuration. Firmware behavior can depend on the processor or board family, MCU and CANBUS software, current build, region, connected camera hardware, audio routing, licensed applications and the vehicle integration package.

[DUDUAUTO's 28 November 2026 DUDUOS 3.8 stable release](https://forum.dudu-auto.com/d/4540-duduos-38-official-release-is-now-rolling-out) provides a useful current example. The vendor's release notes publish different packages and installation paths for several hardware platforms. They also report changes to 360-degree camera functions, ADAS, DSP phase controls, CANBUS protocols, application installation and wake-from-sleep behavior. Some packages include specific instructions for preserving or excluding a voice-assistant application.

Those details do not apply to another brand, and this article does not evaluate DUDUOS 3.8. They illustrate the procurement and service problem: an update can change several layers of an installed system at once.

[ATOTO's official firmware guide](https://www.atotodirect.com/blogs/guides/how-to-update-atoto-firmware) makes the same boundary explicit. It asks users to identify the exact model, manufacturing date or batch, hardware configuration and current firmware before choosing a package. It also says that update methods vary by product and that some service firmware should be installed only when support recommends it.

The lesson for a multi-model dealer is not “never update.” It is “do not widen the update population until you know which configuration the instructions and observations cover.”

## Step 1: decide whether there is a defined reason to update

Start with the issue or change that the release is meant to address. A new version number is not, by itself, a customer requirement.

Record:

- the observed symptom or required feature;
- the release note or support instruction that connects the update to that requirement;
- the exact models, hardware revisions and starting versions named by the source;
- any prerequisites, exclusions or known issues;
- whether the update is OTA, local, USB-based or restricted to a service procedure.

If the manufacturer does not identify the unit or starting version, stop and ask support. Do not use a successful update on a different model as evidence.

For TEYES products, the regional documentation must be matched to the exact unit. The [TEYES UK firmware page](https://www.teyes.uk/pages/firmwares) states that firmware for the CC4 range is delivered over the air, while other listed series use separate resources and instructions. It also warns against incorrect firmware and interrupted power. That is a routing rule for the documented range, not a statement that an update is currently required for every CC4-series unit.

## Step 2: create a configuration fingerprint

Before changing the unit, record enough information to distinguish it from similar-looking stock.

| Record before the update | Why it matters |
|---|---|
| Brand, full model and serial or traceability reference | Connects the service record to the physical unit. |
| Processor or hardware platform and hardware revision | Helps separate units that cannot use the same package. |
| Current system build, MCU and CANBUS versions | Establishes the starting software state and vehicle-control layer. |
| Vehicle, model year, trim and original audio system | Defines the integration being tested. |
| Fascia, harness, CANBUS box, camera interfaces and audio accessories | Shows which external components can affect the result. |
| Installed applications, licenses and regional services that matter to the job | Identifies functions that may need to be restored or re-authorized. |
| Customer settings or DSP presets that must be preserved | Prevents a successful update from becoming an incomplete customer handover. |

Photograph the system-information pages and relevant connections where appropriate. Keep customer identifiers, saved locations and other personal information out of shared support records unless they are necessary and sent through an authorized private channel.

## Step 3: freeze the update and recovery inputs

The service record should identify the exact instructions used—not merely say “latest firmware.” Keep the official source URL, package name or OTA channel, release date, checksum when the manufacturer supplies one, and the date the files or instructions were obtained.

Before starting, answer four recovery questions:

1. What stable power condition does the manufacturer require?
2. Which settings, licenses or tuning files need to be backed up?
3. What should the installer do if the update stops, fails verification or the unit does not boot?
4. Who can confirm the recovery procedure for this exact model and starting version?

Do not improvise with packages from another model or repeatedly install different files after a failure. ATOTO's official guide specifically advises recording the error and contacting support rather than cycling through unrelated firmware. TEYES UK's guidance likewise warns that the wrong package can prevent a unit from starting and instructs users to keep power connected throughout the update.

## Step 4: stage one representative installation

For mixed-model stock, begin with one unit that matches the configuration you expect to release. A bench start-up can confirm that a unit powers and loads, but it cannot demonstrate retained vehicle functions. Where the update affects CANBUS, cameras, audio routing or vehicle information, the staging record should include the intended vehicle integration.

Use the manufacturer's procedure exactly. Do not change the firmware, CANBUS profile, application package and wiring at the same time unless the instructions require it. Separating changes makes a failed result easier to diagnose.

If the staging unit does not match the next order's hardware, starting version or integration package, treat the next configuration as a new validation group.

## Step 5: verify the customer-facing functions after the update

The post-update check should be based on the job, not on every menu the unit contains.

| Check area | Evidence to record after the update |
|---|---|
| Start, shutdown, sleep and wake | Whether the unit completes the expected cycles under the documented setup, including any unresolved delay or repeat fault. |
| Steering-wheel controls, CANBUS and climate display | Which named controls and vehicle information were demonstrated; distinguish graphics from actual control. |
| Reverse camera, 360 view and ADAS-related display | Video presence, trigger behavior and the exact camera/interface setup; complete any manufacturer-required calibration separately. |
| Audio and DSP | Output channels used, amplifier turn-on, saved/loaded tuning state and any noise, clipping or routing problem observed. |
| Bluetooth, Wi-Fi, CarPlay and Android Auto | Phone model/software, wired or wireless mode and the connection result in the checked setup. |
| Applications, voice functions and licensed services | Which required applications remain installed, authorized and usable; record any subscription or network dependency separately. |
| Update and recovery status | New version, update result, error messages, actions taken and the support case if one was opened. |

Use **pass**, **fail** or **not tested** against a stated requirement. “It looks normal” is not evidence that the original camera trigger, amplifier routing or steering controls still work.

## Step 6: use rollout rings for mixed-model inventory

Do not move directly from one successful unit to every dealer or customer vehicle. A practical rollout can use three rings:

1. **Staging:** one controlled installation with full pre- and post-update records.
2. **Limited dealer release:** a small group of matching configurations handled by installers who can report results and stop the rollout.
3. **General release:** only the product and starting-version groups supported by the instructions and accumulated results.

Define stop conditions before the limited release. Examples include a repeat boot failure, loss of a required CANBUS function, camera-trigger failure, missing audio output, an unexplained change to licensed software, or instructions that do not match the unit.

Keep exceptions visible. If five units update successfully but one different hardware revision fails, do not average the result into a general “pass.” Separate the affected configuration and escalate it.

## What wholesalers should request from the supplier

For normal dealer rollout control, the record should center on package identity, version mapping, instructions and recovery support rather than confidential source code. A distributor needs a traceable service package for the products it stocks:

- affected model, hardware and starting-version list;
- release notes that distinguish fixes, new functions and known limitations;
- official delivery method, package identity and checksum when supplied;
- required power, storage, reset or backup steps;
- post-update verification points for vehicle integration and accessories;
- recovery and escalation procedure;
- regional or license dependencies;
- support contact and expected information for a case;
- a change record when the package or instructions are replaced.

For the earlier procurement decision, use the separate [head-unit supplier and sample-evaluation checklist](/news/industry/sony-exit-north-america-head-unit-supplier-checklist/). That page helps a buyer assess whether a line has usable support; this guide begins when a specific update is being considered for installed or stocked units.

## The dealer decision record

Finish the job with one of three outcomes:

- **Release to the matching group:** the defined requirements passed in the recorded configuration.
- **Hold for support:** instructions, recovery details or a required function remain unresolved.
- **Do not release to this group:** the staged configuration failed a required check.

A controlled hold is useful information. It can reduce the chance that one unresolved support question becomes a multi-vehicle return problem.

For a TEYES distribution discussion, bring the exact model, current software information, target vehicle, integration package and observed issue. The [CC4 PRO product page](/products/cc4-pro/) provides product context; firmware route and support steps still need to be confirmed for the exact unit and market. Distributors and installers can review the [TEYES partnership information](/solutions/distributors/) or [contact the team](/contact/?inquiry=distribution) with those details.

## Official sources

- [DUDUAUTO, DUDUOS 3.8 official release, 28 November 2026](https://forum.dudu-auto.com/d/4540-duduos-38-official-release-is-now-rolling-out)
- [ATOTO, Firmware Update Guide](https://www.atotodirect.com/blogs/guides/how-to-update-atoto-firmware)
- [TEYES UK, Firmwares / Diagrams / Layouts](https://www.teyes.uk/pages/firmwares)

