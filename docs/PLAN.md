# Forty-hour execution plan

Update this file after every Codex milestone. Record active human/agent working
time rather than unattended calendar time.

## Budget

| Milestone | Budget | Actual | Status |
|---|---:|---:|---|
| 0. Contract and scaffold | 2 h | 1.5 h | Complete |
| 1. Zero-permission preview | 5 h | 4.25 h | In progress — physical offline check pending |
| 2. Frame engine | 6 h | 4 h | Complete |
| 3. Smart Reel curator | 10 h | 6 h | Implementation complete — physical validation pending |
| 4. Wall Mode | 5 h | 3.5 h | Implementation complete — physical soak pending |
| 5. Purchases | 4 h | 3.75 h | Complete — physical purchase check remains a release gate |
| 6. Hardening and release | 8 h | 27.7 h | 1.6.1 artifacts prepared; native Duo release gate incomplete |
| **Total** | **40 h** | **50.7 h** | **In progress** |

## Milestone 0 — Contract and scaffold

- [x] Xcode project is universal and targets iOS/iPadOS 15.
- [x] Application and test targets build.
- [x] Production bundle identifiers and Jenny Media LLC signing team are set.
- [x] Repository folders follow the documented architecture.
- [x] Root navigation/state shell exists without premature feature code.
- [x] Bundled sample-photo asset location exists.
- [x] Current build/test command is recorded below.

Acceptance: a clean checkout builds and launches on available iPhone and iPad
Simulators.

Status: complete. The generic Simulator build passes, Xcode detects FrameWink
as an archivable app product, and the app installs and launches on iOS 27
iPhone 17 Pro Max and `iPad (A16)` Simulators.

## Milestone 1 — Zero-permission preview

- [x] First launch is implemented as a polished sample experience without Photos access.
- [x] Sample photos are clearly labelled as examples.
- [x] PHPicker supports selecting up to 500 personal candidates across sessions.
- [x] A first reel becomes playable from ten imports while later checkpoints
      refine up to 100 recommendations without replacing it with samples.
- [x] Imports are downsampled to display-appropriate local copies.
- [x] Import progress, cancellation, partial failure, and retry are implemented.
- [x] The warned `Delete All FrameWink Photos` action removes app photo files,
      selections, and derived records.
- [x] Import and deletion have compiling unit tests.

Acceptance: after import, a user can view personal photos in Airplane Mode and
can delete every app-controlled copy.

Status: implementation and all five unit tests pass on the iOS 27 `iPad (A16)`
Simulator. The first-launch sample experience was visually verified without a
Photos prompt. Picker interaction, offline playback, and delete-all UI
verification remain pending.

## Milestone 2 — Frame engine

- [x] Single-photo Fit and Fill layouts.
- [x] Two compatible portrait photos can be paired on a landscape display.
- [x] Tap/swipe previous and next.
- [x] Adjustable interval and pause.
- [x] Stable shuffle/order behavior.
- [x] Full-screen controls recede without making navigation undiscoverable.
- [x] Reduce Motion is respected.
- [x] Pure layout-selection tests cover faces and awkward aspect ratios.
- [x] Album preparation never substitutes bundled samples for the chosen source.
- [x] Compact, wide, tall, and entitled large-window layouts respond to live
      geometry without adding settings.
- [x] Window reflow preserves a stable photo anchor, playback state, remaining
      interval, and display-history semantics.
- [x] System chrome and gesture guidance recede in Frame Mode; single-photo
      motion pauses during resize and respects Reduce Motion.

Acceptance: a 30-photo fixture reel plays repeatedly without incorrect bounds,
stuck timers, or losing manual navigation.

Status: complete. The deterministic layout chooser produces bounded Fit, Fill,
face-safe fallback, occasional portrait-pair/landscape-stack, compact single,
entitlement-gated event Mosaic, and rotated/resized layouts. The pure frame-session
controller replays a 30-page fixture, wraps manual navigation, changes timing,
and pauses/resumes without timer drift, including an interactive-resize hold
that preserves the remaining interval. Frame Mode was visually exercised in
portrait on the iOS 27 `iPad (A16)` Simulator with system chrome absent and a
clean photo-only state after both controls and guidance receded. Real-device
window resizing and long-running playback remain release checks rather than
blockers to the pure frame engine.

## Milestone 3 — Smart Reel curator

- [x] High-confidence filters and basic quality signals.
- [x] Burst and near-duplicate suppression.
- [x] Vision face quality and saliency integration.
- [x] Bounded similarity comparisons.
- [x] Date/event diversity and recent/older balance.
- [x] Layout fitness contributes to ranking.
- [x] Review Suggestions grid.
- [x] `Never Show Again` applies immediately and persists.
- [x] Algorithm revision is persisted with cached scores.
- [x] Ranking is deterministic under test.

Acceptance: the first ten candidates produce a playable reel in under 30
seconds on the oldest target device, a 500-candidate import completes without
exceeding the memory gate, duplicate suppression exceeds 90% in fixtures, and
at least 80% of a small human-labelled evaluation set is considered
displayable.

Status: implementation complete; physical acceptance remains open. The pure
100-candidate fixture selects 30 photos in under one second and the bounded
Simulator analysis test processes 100 thumbnails in 0.24 seconds using the
conventional-signal fallback. A conservative run that attempted unavailable
Simulator Vision requests took 1.899 seconds with 54.6 MB peak resident-memory
growth. Duplicate/burst fixtures collapse all labelled duplicates. The picker,
analysis, review grid, immediate exclusion, curated playback, cache/reel
persistence, and relaunch flow were exercised end to end with three imported
photos. Physical Vision execution, the oldest-device 30-second/memory gate, and
a licensed human-labelled displayability set still prevent marking the full
acceptance criterion complete.

## Milestone 4 — Wall Mode

- [x] Idle timer is disabled only during active Frame Mode.
- [x] Original app-controlled display behavior is restored when leaving.
- [x] Scheduled visual dimming and blackout work while foregrounded.
- [x] Guided Access setup checklist uses truthful language.
- [x] Wall setup includes power, ventilation, battery, cable, orientation, and
      reboot-recovery warnings.
- [x] Current state survives normal app termination where practical.
- [x] Seven-day real-device soak-test record is initialized.

Acceptance: repeated enter/exit and foreground/background transitions do not
leave global brightness or idle behavior in an unexpected state.

Status: implementation complete; the physical soak remains open. FrameWink now
owns and restores only the idle-timer flag, and only while Frame Mode is active
in a foreground scene. The schedule evaluator provides foreground-only visual
dimming and blackout without changing system brightness or promising wake.
Configuration and ten commissioning checks persist locally. Injected-adapter
tests cover repeated activation, deactivation, foregrounding, backgrounding,
and restoration of a pre-existing idle-timer value. The Wall Mode setup and
lower safety/reboot checklist were visually inspected on the iPad Simulator.
Brightness appearance, Guided Access transitions, thermal behavior, mounting,
and the seven-day run require physical hardware under blocker B-005.

## Milestone 5 — Purchases

- [x] Local StoreKit configuration contains a non-consumable Wall Mode product.
- [x] Production product identifier and App Store Connect product are configured.
- [x] Verified transactions drive entitlement.
- [x] Purchase, cancellation, pending, failure, restore, offline, revocation,
      and StoreKit-unavailable states are handled.
- [x] App screens clearly distinguish free and paid behavior.
- [x] Family Sharing configuration is documented.
- [x] Purchase controller has unit tests using an injected client.

Acceptance: StoreKit Test purchase and restoration unlock Wall Mode, while all
failure states leave Free Smart Reel usable.

Status: complete. App Store Connect configuration and local implementation are
both complete; physical purchase behavior remains a release-validation item.
The Debug scheme uses the explicitly local, non-consumable
`media.jenny.FrameWink.wallmode.local` product, while Release uses the confirmed
`media.jenny.FrameWink.wallmode` production identifier. Verified StoreKit
2 entitlements and transaction updates gate all paid Wall Mode capabilities;
refunds and revocations restore app-owned display state without deleting the
free reel or cached automatic-album data.
StoreKit Test exercises product loading, purchase, `AppStore.sync`, refund,
Ask to Buy/pending, and simulated purchase failure. Injected-client tests cover
cancellation, successful and no-purchase restore, unavailable StoreKit,
unverified updates, revocation, and an offline StoreKit-verified entitlement.
The local purchase scenarios and entitlement gates pass on the iOS 27 `iPad
(A16)` Simulator. The paywall, $9.99 local price, visible Restore Purchases
action, included paid-scope copy, and recoverable StoreKit failure are covered
locally. The production non-consumable is App Store Connect Apple ID
`6800849862`, with a $9.99 U.S. base price, all 175 current and future
storefronts, English (U.S.) localization, and Family Sharing permanently
enabled.

## Milestone 6 — Hardening and release

- [ ] Test on the oldest supported 2 GB target and one current iPad.
- [ ] Peak memory during 500-photo import/analysis is below approximately 300 MB.
- [ ] No visible slideshow hitching while background analysis is active.
- [x] Accessibility labels, Dynamic Type where appropriate, contrast, and Reduce
      Motion are reviewed.
- [x] Fault-injected local seams recover from denied/Limited authorization
      states, cloud-only and deleted assets, failed persistence, and corrupted
      caches without losing the last durable photo/configuration state.
- [ ] Real-device Limited Photos, iCloud residency, storage exhaustion, memory
      warning, and thermal transitions are recoverable.
- [x] App privacy responses and privacy policy match the implementation.
- [x] App Store screenshots distinguish free and paid behavior.
- [x] App Review notes explain Photos permissions and Wall Mode unlock.
- [ ] Seven-day soak results are recorded in `docs/TESTING.md`.
- [x] Xcode Cloud clean archive succeeds and its post-action distributes to
      TestFlight.

Acceptance: release checklist passes with no critical known defect and no claim
contradicts `docs/PRODUCT.md`.

Status: local hardening is complete; physical-device and cloud-boundary
acceptance remains open. The current iOS 27 iPad Simulator scheme passes 128
tests with one intentional physical-only PhotoKit test skipped, zero failures,
and zero runtime warnings. Coverage includes honest automatic-album and initial
personal-import preparation, responsive single/pair/stack/Mosaic layout,
resize anchor/timer/history continuity, immersive overlay behavior, and
blackout escape. Xcode static analysis completes without warnings after
excluding the StoreKit test bundle from the Analyze action, and an unsigned
Release device build succeeds. The built product is
iPad-only with a 15.0 minimum, contains the opaque AppIcon and root privacy
manifest, contains no third-party framework or StoreKit test configuration, and
contains the production Wall Mode product ID and non-exempt-encryption
declaration. Source and binary inspection
found no developer networking, analytics, tracking, PhotoKit mutation, or
system-brightness mutation. The Photos usage description supports the paid
automatic-album flow; authorization is requested only after a user explicitly
chooses that feature.

The import store now repairs a missing or corrupt manifest, prunes records for
deleted local image files, eagerly decodes display images off the main thread,
and supplies bounded review thumbnails. Wall Mode no longer republishes an
unchanged visual state four times per second, curation progress is UI-throttled,
and optional Vision work is skipped at serious/critical thermal states. Tests
cover recovery and unchanged-state publication. Simulator UI review passed at
the largest text size with Increase Contrast and Reduce Motion enabled. The app
keeps Frame Mode controls visible when VoiceOver is enabled; Apple's first-run
VoiceOver tutorial prevented a complete spoken-navigation pass, so that remains
a physical accessibility check rather than a claimed acceptance result.

The slideshow now checks its schedule once per second, publishes session state
only for an actual visible page change, and preloads the next page through a
bounded four-image/80 MiB decoded-image cache. Duplicate loads are coalesced;
memory warnings cancel in-flight work, clear the cache, and prevent late results
from repopulating it. A 32.13-second iPad Simulator recording captured five
automatic dissolves without a sustained blank/spinner or overlapping captions.
This closes the known simulator transition defect but not the physical 2 GB
memory and smoothness gates under concurrent real Vision analysis.

The original paid-scope mismatch is resolved locally. A verified entitlement
now unlocks selected-album PhotoKit refresh, an unlimited eligible input pool,
display-history repeat reduction, a four-photo Mosaic layout, and a durable
active frame configuration. Automatic album images are downsampled to
2,560 pixels, cached separately, refreshed from PhotoKit change notifications,
and never mutate the Photos library. Apple Photos can fetch iCloud originals
when needed; failed items preserve a prior usable local copy.

Permission denial, revocation, partial automatic-album failure, corrupt album
metadata, deleted assets, display-history persistence, and configuration
persistence have automated recovery coverage. Actual Limited Photos behavior,
iCloud download behavior, large-album performance, change delivery,
memory-pressure behavior, thermal response, and slideshow smoothness during
real Vision work still require physical hardware.

Automatic-album configuration writes are transactional. Selecting a different
album or changing the automatic refresh policy updates live state
only after the durable configuration succeeds, so a storage/write failure keeps
the active album, options, and reel usable. Album image refresh follows the same
rule: a changed cloud-only asset keeps its last good copy, metadata-write
failure removes newly committed images and preserves the prior cache, and
best-effort orphan cleanup cannot invalidate an already committed metadata
transaction.

Durable Never Show corruption now has an explicit non-destructive recovery in
both Free Smart Reel and paid automatic albums: reset only the local veto list,
keep the photo copies, and rebuild suggestions. A fault-injected manifest-write
test also proves failed persistence removes the just-committed image and leaves
the source retryable. Photo copies, automatic-album caches, and derived analysis
data are excluded from device backup and the resource flags are covered by
tests.

The shared scheme also runs an iPad UI test target with bundle identifier
`media.jenny.FrameWinkUITests`. It isolates launch state, proves Sample Mode
does not request Photos authorization, opens PHPicker only from the explicit
photo action, cancels the picker, and returns safely. A second isolated flow
loads a persisted personal reel from app-controlled local copies, displays it
in Frame Mode, confirms `Delete All FrameWink Photos`, and verifies the app returns
to Samples with no delete action remaining. A third flow rotates the iPad to
landscape, enters Frame Mode, swipes to an exact next photo, returns to portrait,
and verifies navigation state survives rotation. The destructive and local-veto
reset controls expose at least 44-point label hit areas. The same target will
run inside Xcode Cloud's Test action.

The paid analysis cache now keys persisted signals to the asset content
revision, archives reusable Vision feature prints, skips image decode and Vision
for unchanged assets, uses bounded checkpoint frequency, and throttles paid
progress publication. Simulator regressions exercise both the curator and full
pipeline with 5,000 candidates. Xcode Cloud's pre-build archive guard is also
committed and validates the confirmed production IAP identifier before a
TestFlight archive.

Large automatic albums now become useful progressively instead of blocking on
the full candidate pool. PhotoKit requests the 2,560-pixel representation used
by FrameWink's display cache, the synchronizer prioritizes a date-spanning
first batch, and durable records are checkpointed so an interruption resumes
from app-controlled copies instead of starting over. The initial batch produces
a playable reel while the complete album continues to download and improve
recommendations. A ready home preview also accepts
horizontal swipes before Frame Mode. The complete Simulator scheme passes 131
runnable tests plus one intentional physical-only skip with zero failures or
runtime warnings after these changes.

The first playable automatic-album stage now begins after ten representative
candidates instead of thirty, refines again at thirty, and then uses the
complete-album result. The existing reel remains usable during refinement.
Album choice is now a responsive Photos-familiar grid with square covers,
names, counts, and a selected checkmark. Covers use cancellable local PhotoKit
thumbnail requests and a bounded cache, so the album metadata grid still
appears independently of cover availability. The complete iPad Simulator
scheme passes 135 tests with two intentional physical-only skips, zero
failures, and zero runtime warnings. The grid was visually checked at both
iPad (A16) and iPad mini Simulator sizes, and the unsigned Release build
succeeds. Real-library cover behavior and time-to-first ten-photo reel remain
physical checks under B-004.

Immediate playback from that provisional reel now also repairs a stale internal
page count even when the responsive layout signature already matches. Manual
advance updates the stable photo anchor atomically so a simultaneous Frame Mode
geometry reflow cannot restore the prior page. The final complete Simulator
scheme passes 132 tests with two intentional real-PhotoKit physical-only skips,
zero failures, and zero runtime warnings. A configured-real-album regression on
the connected iPad Pro proves both the Next control and a subsequent swipe show
distinct cached photos from the current 30-photo reel.

A Debug-only screenshot harness now isolates its fixture state from normal app
data. It produces an upload-ready set of ten native 13-inch iPad JPEGs at 2064 x
2752 without alpha, plus an eleven-image source library, using bundled
project-owned media. The submission set explicitly orders three Free Smart Reel
screens before seven paid screens covering purchase/restore, automatic-album
privacy, Frame Settings, Mosaic, night scheduling, and honest mounted-iPad
guidance. Release builds ignore the harness. Marketing
caption overlays remain optional polish rather than a release gate.

## Current build and test commands

```text
DEVELOPER_DIR=/Applications/Xcode-beta.app/Contents/Developer xcodebuild -quiet -project FrameWink.xcodeproj -scheme FrameWink -configuration Debug -sdk iphonesimulator -destination 'generic/platform=iOS Simulator' -derivedDataPath /private/tmp/FrameWink-DerivedData CODE_SIGNING_ALLOWED=NO build

DEVELOPER_DIR=/Applications/Xcode-beta.app/Contents/Developer xcodebuild -quiet -project FrameWink.xcodeproj -scheme FrameWink -configuration Debug -sdk iphonesimulator -destination 'generic/platform=iOS Simulator' -derivedDataPath /private/tmp/FrameWink-DerivedData CODE_SIGNING_ALLOWED=NO build-for-testing

DEVELOPER_DIR=/Applications/Xcode-beta.app/Contents/Developer xcodebuild -quiet -project FrameWink.xcodeproj -scheme FrameWink -configuration Debug -destination 'platform=iOS Simulator,id=B3A8D8D4-D576-4245-A0EC-ED914C0C744F' -derivedDataPath /private/tmp/FrameWink-DerivedData CODE_SIGNING_ALLOWED=NO test
```

## Current risks and blockers

- Product name `FrameWink`, app identifier `media.jenny.FrameWink`, test
  identifiers `media.jenny.FrameWinkTests` and `media.jenny.FrameWinkUITests`,
  and Jenny Media LLC team
  `5736QK4NZX` are confirmed and configured.
- Production StoreKit product identifier is confirmed as
  `media.jenny.FrameWink.wallmode`.
- Family Sharing is confirmed for the production non-consumable and enabled in
  the local StoreKit test configuration.
- Public open-source license is undecided.
- A physical iPad Pro 12.9-inch (3rd generation) on iPadOS 26.6 is now connected
  and has physical install/launch plus partial automated-test evidence. Older
  deployment-target coverage and the broader legacy-device matrix remain open.
- An iPad mini (6th generation) on iPadOS 27 is connected, registered to the
  Jenny Media LLC development team, signed, installed, and running the physical
  acceptance harness. Its real 653-item album prepared successfully and the
  process remained live at nominal thermal state.
- Milestone 3 now has on-device Vision and curator performance evidence, but
  real Photos/iCloud behavior, oldest-device coverage, and human-labelled
  displayability acceptance remain open as blocker B-004.
- Milestone 4 now has physical install, launch, rotation, and local-frame UI
  evidence. Idle-timer/Guided Access/thermal/brightness behavior and the
  seven-day mounted-device soak remain open as blocker B-005. A Debug-only
  physical acceptance harness and host monitor now automate app/process,
  idle-timer, Guided Access, thermal, battery, lock-state, and screenshot
  evidence while the physical safety and visual checks remain human-owned.
- Milestone 5's implementation, tests, production product, Family Sharing,
  pricing, storefronts, and Paid Apps agreement are configured. Local StoreKit
  purchase/restore/refund behavior passes on the physical iPad; a TestFlight
  sandbox account check remains part of B-004, not product setup.
- The public GitHub remote and App Store Connect app record are configured.
  Repository-scoped Xcode Cloud access is owner-approved and successfully
  connected. The GitHub App is restricted to `Jenny-Media/FrameWink`. Xcode is
  waiting at its Apple Account authentication sheet before it can create the
  first workflow; B-010 tracks that remaining login boundary. Local
  implementation and validation are unaffected.
- The public privacy-policy/support URLs and monitored support email are
  confirmed and B-007 is resolved.
- B-008 is resolved locally: the paid implementation and paywall now match the
  authoritative automatic-album, scale, repeat-avoidance, layout, and saved-
  configuration contract. Physical PhotoKit validation remains under B-004.
- A real-library album-picker stall found after Full Photos authorization on
  the physical iPad is resolved: PhotoKit album/asset discovery no longer runs
  on the UI actor, album rows avoid eager per-album scans, failure/empty states
  are recoverable, and a physical-only ten-second UI regression now passes.
  Full selected-album synchronization acceptance remains under B-004.
- Physical count-only diagnostics traced an apparent one-photo album reel to
  Strict Offline: one of 326 originals was local and 325 required iCloud.
  PhotoKit's network-required result is classified correctly, the simplified
  experience allows the owner-authorized iCloud preparation, and the same album
  completed all 326 durable records without a refresh-loop reset. The completed
  run exposed and then verified a separate Vision-distance fix: the album now
  produces 86 ready photos instead of two.
- Installed Simulator runtimes begin at iOS 27. The app compiles with an
  iPadOS 15 deployment target; the unit-test target uses iOS 17 because the
  XCTest libraries bundled with Xcode 27 no longer link cleanly at 15.0.
- PHPicker cancellation and delete-all are covered in isolated Simulator UI
  flows. Large/iCloud-backed selections and physical Airplane Mode behavior
  remain real-device interaction checks.
- The content-first refinement replaces the mode dashboard with one primary
  action, one contextual secondary action, and one More menu. Frame playback
  hides captions and keeps only previous, pause/play, next, and More controls.
  The compact Frame Settings screen persists one active configuration, hides
  legacy Wall Mode/Strict Offline terminology, and keeps mounted-iPad guidance
  collapsed. The current full Simulator suite passes 128 tests with one
  real-PhotoKit UI test skipped by design, covering honest preparation,
  responsive composition/resize continuity, the independent hint/control
  lifecycle, deterministic swipe navigation, and blackout escape. The
  replacement build is installed on the physical iPad. The 326-photo
  iCloud-backed preparation and corrected 86-photo curated result now both have
  physical evidence.
- A second large-album physical pass resolved the remaining latency/interaction
  defect under B-018. The target-sized PhotoKit path sustained roughly 5–7
  prepared photos per second on the connected Pro and mini. The Pro exposed an
  initial 30-photo reel and enabled **Start Frame** while its full 1,925-item
  analysis continued; progress is visible on both the neutral backdrop and
  setup card, durable sync checkpoints survive relaunch, and the ready preview
  is swipeable before Frame Mode.
- B-019 is resolved on the connected iPad Pro. Count-only inspection confirmed
  30 unique selections and distinct cached images, then instrumented physical
  UI testing found and repaired the matching-signature/zero-page playback race.
  The configured real album now advances to a distinct photo with Next and to
  another distinct page with a swipe immediately after entering Frame Mode.
- The playback/source-state audit is complete. Speed and display-style edits
  now persist the photo source that is actually on screen and no longer
  reactivate a stale saved source. Saved-configuration source application is
  limited to launch and explicit configuration-ID changes; entitlement
  publication and background personal-photo curation no longer override a
  later user source choice.
- Automatic layout now attempts a compatible pair or stack on the anchored
  first page of a sufficiently large non-compact window, so expanding a live
  frame produces an immediately visible reflow when the photos support it.
  Single-photo Fit/Fill crops continue to recompute from live geometry without
  distortion, and compact windows remain single-photo.
- The complete iOS 27 `iPad (A16)` Simulator scheme passes 139 tests with two
  intentional physical-only skips, zero failures, zero expected failures, and
  zero runtime warnings. The unsigned generic iPadOS Release build succeeds.
  The signed audited Debug build is installed and launched over existing data
  on the connected iPad Pro and iPad mini 6. Human Stage Manager resize
  observation remains a required real-device check because XCTest cannot drag
  the window resize handle.

Album covers now use a bounded four-request PhotoKit queue, request 384-pixel
tiles through `PHCachingImageManager`, try up to six recent eligible local
assets before allowing Apple Photos to fetch the preferred iCloud-backed cover,
and invalidate both cover identity and image caches on library changes. Tiles
show distinct loading and unavailable states. The real-cover UI regression is
installed on both connected iPads but iPadOS timed out enabling XCTest
automation before the test body ran; B-020 records the remaining manual or
unlocked-device confirmation.

Single-photo playback now uses deterministic 3.5–7% zoom, zoom-out, and up to
1.8% pan plans that must preserve detected important regions. The movement
reaches its first endpoint within the active slide interval, pauses with
playback/resizing, and remains disabled for Reduce Motion and multi-photo
pages. Manual navigation adds a restrained 32-point directional dissolve.
Automatic tall layouts remain two-up in ordinary portrait windows, expand to
three around a 1:2 viewport, cap at four for exceptional tall/narrow geometry,
retain a 220-point minimum cell height, and retry smaller face-safe groups.
The complete Simulator scheme passes 145 tests with three intentional
physical-only skips, zero failures, zero expected failures, and zero runtime
warnings. A clean unsigned Release build and the archive-mode Xcode Cloud guard
pass. The signed Debug build is installed and launched on the connected iPad
Pro and iPad mini 6 without clearing their app data.

The owner has now manually confirmed on a physical iPad that album covers
appear progressively, Living Photo motion behaves as intended, 3–4-photo tall
stacks appear in narrow Stage Manager geometry, and important-content safety is
preserved. B-020 is resolved by that owner-observed real-library evidence.

Album discovery now returns each album's bounded recent eligible cover
candidates with its metadata, avoiding a second per-tile collection lookup.
The first eighteen covers are preheated, on-screen tile requests use the
measured tile width and display scale, and the existing four-request gate,
32 MiB cache, local-first policy, alternate-asset fallback, and cancellation
remain bounded. If no local candidate succeeds, every eligible candidate may
fall back through PhotoKit's iCloud-enabled request while the tile shows an
explicit cloud-loading state.

Multi-photo composition now audits visual occupancy. A photo must safely crop
full-bleed or occupy at least 78% of its tile; otherwise Mosaic retries a smaller
group and ultimately returns that item to a single-photo page. Pair and stack
paths continue to require safe full-bleed crops. Long-press targets are scoped
to each placement and open the native system share sheet for the exact image;
an equivalent VoiceOver custom action is exposed. Living Photo remains
deterministic at 4–7% scale and up to 2.5% pan, reaches an endpoint within the
slide interval, and is governed by a tested policy that disables it for Reduce
Motion, resize, pause, preview, and multi-photo scenes.

Frame playback avoids the top-leading window-control region and now uses a
receding top-right close control. Frame Controls exposes one **Share Photo** or
**Share Photos** action for the whole visible scene plus **Exit Frame**, while
long-press remains an exact-tile shortcut and the slideshow swipe recognizer
coexists with context-menu recognition. The album picker preserves an already
loaded catalog during background refresh, retains revision-keyed bounded cover
images across PhotoKit change notifications, and retargets preheating to the
measured tile pixel size. The complete iOS 27 `iPad (A16)` Simulator scheme
passes 153 tests with four intentional physical-only skips and zero failures.
The unsigned Release build, static analysis, and archive guard pass; built
`UIDeviceFamily` remains `[2]` (iPad only). A symbolicated ETTrace launch capture
recorded 0.226 seconds of active main-thread work, with about 0.031 seconds in
the largest FrameWink-specific slideshow construction stack and no album or
PhotoKit work on first launch. iOS 27 beta emitted two private UIKit context-menu
hierarchy warnings during the long-press UI test. The new real-library
close/reopen two-second timing regression is installed on the connected iPad
Pro, but iPadOS timed out enabling UI automation before the tests ran; B-021
records that non-blocking device-runner boundary.

Playback `More` now opens an anchored Frame Controls popover instead of a
cascading command menu. Display Style and Slideshow Speed are visible as direct
selection grids, the panel remains open while either setting changes, and Share
plus Exit Frame remain in the same surface. Focused UI regressions cover panel
reachability, direct Fit/5-second changes without a photo-source regression,
and blackout escape. The first release remains iPad-only; an iPhone adaptation
is recorded as a separate post-MVP product decision rather than widening the
release matrix during hardening. The final iOS 27 `iPad (A16)` Simulator scheme
passes 153 tests with four intentional physical-PhotoKit skips and zero
failures. The clean unsigned iPadOS 15 Release build succeeds. One Jenny Media
LLC-signed Debug artifact was installed and launched over existing data on both
the iPad Pro 12.9-inch (3rd generation) and iPad mini 6.

Compact-width inspection on the temporary iPhone compatibility build exposed
that the popover's adaptive sheet inherited the playback bar's white foreground
and defaulted to an oversized modal. The panel now establishes system semantic
colors, adapts to a bounded draggable sheet on iOS 16+, and presents Share as a
full-width prominent direct action. The iPad popover behavior and committed
iPad-only target remain unchanged.

Owner testing then found that an uncached album catalog could remain behind a
blank loading state for more than ten seconds. Album discovery now publishes
only fast collection metadata; cover-candidate scans and screen-sized images
start lazily for visible tiles through the existing four-request limiter. The
grid therefore becomes selectable before its covers finish, while in-memory
covers and candidate identifiers are reused when the picker is reopened and
invalidated on a real PhotoKit change. PHPicker remains the system UI for Free
Smart Reel photo selection because it cannot identify a persistent album for
automatic refresh. The physical regression now requires the first metadata
grid within three seconds and continues to verify progressive cover and reopen
cache behavior.

The compact Frame Controls sheet now uses one system-background surface without
a second grabber band. Share is a softer bordered action with geometrically
centered text, and a receding top-right close control exits Frame Mode without
opening More. A temporary iPhone 17 Pro Max compatibility run visually confirms
the single sheet edge and centered action; its project-family change was
reverted. The complete iPad Simulator suite passes 154 tests with four
intentional physical-PhotoKit skips and zero failures (158 total). Active work
for this refinement was approximately 2 hours. The exact final source is
installed and open on the physical iPad Pro, and a temporary compatibility
build is installed and open on the physical iPhone 17 Pro Max; the committed
release target remains iPad-only. The remaining risk is the
initial-catalog and cover timing on a large real iCloud Photos library, which
cannot be represented faithfully in Simulator and is covered by the tightened
physical acceptance checks.

Owner testing then exposed that a multi-photo scene changed the direct share
control into `Share Featured` plus an `Other Photos` menu. Frame Controls now
keeps one stable action: `Share Photo` for one image and `Share Photos` for a
collage. The latter sends all currently displayed images to the native share
sheet as one multi-item share; long-press still shares only the touched image.
A new UI regression proves that Mosaic presents one share action and removes
the featured/other split. The complete iPad Simulator scheme passes 159 tests:
155 passed and the same four physical-PhotoKit tests skipped intentionally. The
unsigned iPadOS 15 Release build also succeeds. Active work for this refinement
was approximately 0.5 hour. A temporary signed Release compatibility build of
the exact sharing source was installed and launched on the physical iPhone 17
Pro Max for owner testing; its device-family setting was then restored with no
project-file diff.

Real-device testing exposed that the production lifetime product was still
unavailable on both iPhone and iPad even though the Release artifacts used
`media.jenny.FrameWink.wallmode`. App Store Connect showed the root cause: the
all-region availability edit was still pending behind an enabled Save action.
After owner confirmation, that change was published successfully; the product
now reports Saved with 175 countries or regions, Family Sharing, and Add for
Review enabled. Both physical iPads were relaunched. The remaining check is
StoreKit sandbox propagation and price loading; the first non-consumable still
travels with the first app-version submission.

Local paid-feature testing no longer depends on that propagation. The existing
Debug physical-acceptance harness grants a process-scoped test entitlement
while retaining the real PhotoKit client, and is now installed and running on
both the physical iPad Pro and iPad mini 6. Release and TestFlight continue to
derive access only from verified StoreKit transactions. The harness discovery
gate was updated for Xcode 27's paired Wi-Fi metadata: it accepts only a paired
physical iPad and then proves current reachability with a read-only lock-state
query before building. Both device builds, installs, launches, and health
samples succeeded with live processes and nominal thermal state.

The presentation refinement removes the remaining configuration-dashboard
feel. Responsive Fit, Fill, pair, stack, and Mosaic decisions are automatic;
the only visible timing choices are literal `10s`, `30s`, `1m`, and `5m`, with
`30s` selected by default. Frame Controls now contains timing and one stable
scene-share action, while the receding top-right close control is the direct
exit. Frame Settings no longer duplicates album choice, review, layout, timing,
or manual refresh. It retains foreground display behavior, an optional night
schedule with its times behind disclosure, concise mounted-iPad guidance, and
local data controls. Legacy saved sources and album identifiers remain intact;
unsupported layout/timing values migrate to automatic presentation and a
visible timing choice.

The complete iOS 27 `iPad (A16)` Simulator scheme passes 158 tests with four
intentional physical-PhotoKit skips and zero failures out of 162 total. Two
private iOS 27 UIKit context-menu hierarchy warnings remain unchanged. The
unsigned generic iPadOS Release build, Xcode static analysis, and archive-mode
Xcode Cloud guard pass.
Five focused UI flows verify source integrity, blackout escape, direct timing
and sharing, one multi-photo share action, and the shorter Frame Settings
surface. The ten native 13-inch submission screenshots were regenerated and
visually checked; the obsolete saved-configuration asset is replaced by the
literal timing panel. The signed Debug acceptance build installed on both
physical iPads, but both were locked and refused only the foreground launch.
Active work for this refinement was approximately 1.25 hours.

The hand-picked collection refinement raises the cumulative PHPicker boundary
to 500 display-sized local copies, produces a first playable reel from ten,
and refines the active result at bounded checkpoints to at most 100
recommendations. The simplified home menu now routes source selection, picker
import, and review through one **Photos** sheet; destructive app-data controls
live under **Privacy & Data**. Frame Controls applies a **Photo Duration** tap
immediately, manual swipes follow the finger and transition directionally, and
safe Fit images receive restrained deterministic zoom without bypassing Reduce
Motion or resize suspension. Unsplash is not integrated: personal images remain
an explicit system-picker choice, and bundled examples remain project-owned or
licensed.

The final iOS 27 `iPad (A16)` Simulator scheme passes 166 tests with four
intentional physical-PhotoKit skips and zero failures out of 170 total. The
same two private iOS 27 UIKit context-menu hierarchy warnings remain. The
unsigned generic iPadOS Release build, static analysis, ten-screenshot
validation, and archive-mode Xcode Cloud guard all pass. Active work for this
refinement was approximately 3 hours. B-022 records the final device-state
boundary: the signed build installed over existing data on the physical iPad
Pro, but its locked screen refused only the foreground launch; the paired iPad
mini 6 was not reachable and therefore could not receive this exact build.
Wake and unlock either device, then rerun its `prepare` command. Large real
PHPicker selection, low-storage behavior, first-ten latency, Fit motion with
Reduce Motion, and finger-following swipe quality remain human device checks.

## Ten-photo sample refinement — 2026-08-14

- Status: implementation and local verification complete. Ten sanitized,
  publisher-supplied photos replace the three generated PNGs. Their real
  portrait/landscape dimensions flow through responsive layout; the shared
  loader, debug fixtures, curation tests, accessibility IDs, current App Review
  copy, asset record, and both screenshot libraries are aligned.
- Verification: 167 Simulator tests pass, four physical-PhotoKit tests skip by
  design, and zero fail out of 171. The unsigned Release build, static analysis,
  archive guard, built-product resource/privacy inspection, ten native
  submission screenshots, and eleven 1640 × 2360 source screenshots pass. The
  known iOS 27 context-menu and post-test `simctl` diagnostics are unchanged.
- Physical-install status: the exact signed build installed over existing data
  on the paired iPad Pro, but its locked screen refused foreground launch. The
  paired iPad mini 6 is visible over the local network but has not been unlocked
  recently and refused even installation. These are external device-state
  boundaries, not source, signing, or build failures. Unlock each device and
  rerun `prepare` for the remaining physical visual smoke check.
- Privacy/size: originals remain outside the repository and were not modified;
  every 2,048-pixel derivative is free of private embedded metadata. The full
  ten-photo JPEG set is approximately 5.1 MiB, smaller than the former three
  PNGs. Active work was approximately 1.5 hours.

## First-tap duration and compact-caption refinement — 2026-08-14

- Status: implementation and local verification complete. Frame Controls now
  writes through one playback binding and uses a panel-lifetime optimistic
  selection only for immediate feedback. Duration buttons have stable
  checkmark geometry and 48-point touch targets. Compact preview captions use
  viewport-aware type and bottom clearance instead of the iPad-only fixed
  offset.
- Verification: the rapid five-change duration regression and caption/card
  geometry regression pass on both iPad (A16) and temporarily compatible
  iPhone 17 Pro Max Simulators. The complete iPad Simulator scheme reports 169
  passed, four intentional physical-PhotoKit skips, and zero failures out of
  173. The unsigned generic-device Release build, static analysis, and
  archive-mode Xcode Cloud guard pass; the release product remains iPad family
  2 with iPadOS 15.0 minimum.
- Visual/install status: the ten 13-inch submission screenshots and eleven
  source QA screenshots were regenerated and inspected. The exact signed
  temporary compatibility source installed and launched on the physical iPhone
  17 Pro Max; its screenshot confirms the compact caption clears the setup
  card. The repository device family was restored after each compatibility
  build.
- Blocker: B-023 records two physical iPhone XCTest attempts that timed out
  enabling iOS Automation Mode before the one-tap test body ran. This does not
  invalidate the Simulator results or physical install. Manual first-tap
  confirmation on the installed phone remains the only device interaction
  check. Active work was approximately 1.25 hours.

## Native control and reversible-review refinement — 2026-08-14

- Status: implementation and local verification complete. Playback now shows
  Share, pause/play, and More while preserving finger-following swipe navigation
  and named VoiceOver previous/next actions. Frame Controls is a native Form
  with a four-option segmented Photo Duration picker. Dismiss-only sheets use
  leading Close actions; photo import uses a native modal Form; the home menu is
  symbol-labelled and grouped; local album covers use quiet placeholders; and
  both review sources provide a persisted five-second Undo for Never Show Again.
- Verification: the exact iOS 27 iPad (A16) Simulator scheme passes 172 tests,
  skips four intentional physical-PhotoKit checks, and fails zero of 176. The
  two existing private UIKit context-menu hierarchy warnings remain. The
  unsigned iPadOS 15 Release build, Xcode static analysis, archive-mode cloud
  guard, ten 2064 × 2752 submission screenshots, and eleven 1640 × 2360 QA
  screenshots pass. Visual inspection confirms one native popover edge, a
  centered title, native duration segments, and the direct playback share.
- Physical status: the signed exact source installed on the iPad Pro but could
  not launch while that iPad was locked. The paired iPad mini 6 was not
  reachable. Unlocking each and rerunning its scoped acceptance `prepare`
  command remains the device smoke check. Existing real Photos, oldest-2-GB,
  TestFlight sandbox, Xcode Cloud, and seven-day-soak gates remain open and are
  unchanged. Active work was approximately 2.25 hours.

## Universal iPhone and StoreKit retry refinement — 2026-08-14

- Status: implementation and local verification complete. FrameWink now ships
  as one iPhone/iPad target (`TARGETED_DEVICE_FAMILY = 1,2`) with iOS/iPadOS 15
  minimum. iPad remains the large-display experience; compact iPhone geometry
  intentionally prioritizes a readable single photo. Device-specific privacy,
  mounted-display, permission, and restart wording is now universal.
- StoreKit correction: directly launched Debug and Release builds use
  `media.jenny.FrameWink.wallmode`. The `.local` identifier remains confined to
  the scheme Test action and `SKTestSession`; normal Run no longer attaches the
  local fixture. A failed or empty product lookup exposes a retry action and
  can recover without restarting the app. Automated coverage proves that an
  unavailable product loads on the next request and restores the free state.
- Verification: the iPhone 17 Pro Max Simulator passes all 156 unit tests and
  17 UI tests, with four physical-PhotoKit UI checks skipped by design. The
  complete iPad (A16) Simulator scheme passes 173 tests, skips the same four,
  and fails zero out of 177. The universal unsigned Release build, static
  analysis, archive-mode Xcode Cloud guard, plist/JSON/shell validation, diff
  hygiene, built-product inspection, ten 6.9-inch iPhone screenshots, ten
  13-inch iPad submission screenshots, and eleven iPad QA screenshots pass.
  The two known private UIKit context-menu warnings and Xcode's post-test
  `simctl` diagnostic remain unchanged.
- Physical status: the exact signed Debug build installed and launched on the
  paired iPhone 17 Pro Max running iOS 27. Its built app reports device families
  1 and 2, iOS 15.0 minimum, the production app/product identifiers, and the
  bundled privacy manifest. It is running the normal Apple StoreKit sandbox
  path. The owner must still use Apple's account UI to confirm localized price,
  authorize the sandbox transaction, restore it, and exercise Family Sharing;
  those commerce steps cannot be automated or bypassed. Active work was
  approximately 2.5 hours.

## Compact edge-face composition refinement — 2026-08-14

- Status: implementation, local verification, and physical iPhone installation
  complete. Narrow portrait Fill now requires a comfortable important-content
  position as well as strict visibility. When source boundaries prevent that
  composition, FrameWink automatically uses whole-photo Fit. Centered faces
  retain full-bleed Fill, and wider iPad crop behavior is unchanged.
- Verification: all 158 iPhone unit tests pass. The complete iPad scheme passes
  175 tests, skips four intentional physical-PhotoKit cases, and fails zero of
  179. The focused 29-test layout suite, unsigned universal Release build,
  Xcode static analysis, and archive-mode Xcode Cloud guard also pass. The two
  known private iOS 27 UIKit hierarchy warnings and post-test `simctl`
  diagnostic remain unrelated and unchanged.
- Physical status: the exact signed Debug build installed over existing data
  and launched on the paired iPhone 17 Pro Max, iOS 27, with the production
  StoreKit sandbox path. Revisit the two owner-reported edge-face photos and
  confirm each switches to whole-photo Fit rather than clipping the subject.
  This final photo-specific visual judgment remains a human check because the
  private originals are not copied into the repository or automated artifacts.
  Active work was approximately 1 hour.

## Compact crop-retention refinement — 2026-08-14

- Status: implementation, full local verification, and physical iPhone
  installation complete. A compact single-photo scene now uses Fill only when
  at least 70% of the source remains. More severe aspect-ratio mismatches use
  whole-photo Fit even when Vision found no face or saliency rectangle. The
  prior edge-face placement rule remains additive, near-matching compact photos
  still fill, and established iPad/multi-photo composition is unchanged.
- Verification: the focused 31-test layout suite passes. Complete iPhone and
  iPad schemes each pass 177 tests, skip four intentional physical-PhotoKit
  cases, and fail zero of 181. The unsigned universal Release build, Xcode
  static analysis, and archive-mode Xcode Cloud guard also pass. Only the known
  private iOS 27 UIKit hierarchy warnings and post-test `simctl` diagnostic
  remain.
- Physical status: the exact signed Debug build installed over the existing
  reel and launched on the paired iPhone 17 Pro Max, iOS 27, using the normal
  StoreKit sandbox path. Revisit the owner-reported moon, dome, and statue
  photos in portrait and landscape and confirm FrameWink preserves the whole
  source instead of magnifying the incompatible crop. These private-photo
  judgments remain human checks; no attachment or device photo was added to
  the repository or automated evidence. Active work was approximately 1 hour.

## App Review candidate preparation — 2026-08-14

- Status: local release candidate complete; source publication and external
  App Store/Xcode Cloud setup remain in progress. The app target now ships as
  version 1.0 build 1, and the archive-mode CI guard rejects any other marketing
  version in addition to the established bundle, team, product, device-family,
  deployment-target, and privacy checks.
- Icon: a delegated three-variant image-generation pass produced and compared
  clean-gallery, integrated-wink, and compact-horizon marks at full and
  32-pixel sizes. The clean-gallery variant was selected, normalized to an
  opaque 1,024-pixel sRGB PNG, integrated into the asset catalog, and compiled
  into both iPhone and iPad icon renditions. Exact prompts and alternatives are
  retained under `Design/AppIconIterations/`.
- Screenshots: the ten-shot 1320 × 2868 iPhone and ten-shot 2064 × 2752 iPad
  submission sets were regenerated from the current app. Contact-sheet review
  found no clipping, blank scenes, stale display-style controls, private media,
  or misleading Free/Paid boundary. Every upload image is a JPEG without alpha.
  A standalone validation script now rechecks both exact filename manifests,
  counts, dimensions, alpha state, uniqueness, the IAP review image, and the
  production icon without booting a Simulator.
- Verification: the complete iPhone 17 Pro Max and iPad (A16) Simulator schemes
  each pass 177 tests, intentionally skip four physical-PhotoKit checks, and
  fail zero out of 181. The unsigned universal Release build, static analysis,
  unsigned local archive, plist/StoreKit/shell validation, archive-mode cloud
  guard, icon hash/dimension check, and diff hygiene all pass. The only runtime
  warnings are the two previously documented private iOS 27 UIKit context-menu
  hierarchy warnings; Xcode's successful test cleanup again reports its known
  internal `simctl` lookup diagnostic.
- Live release audit: App Store Connect still has no build or Xcode Cloud
  workflow, one obsolete iPad screenshot, stale iPad-only product copy/subtitle,
  blank App Review phone/email, unpublished privacy answers, and unset age-
  rating/content-rights declarations. Ten current iPhone screenshots are now
  uploaded but need ordering, and the required private IAP review screenshot is
  accepted. Xcode itself is signed out. Those externally mutable or publisher-
  attested items remain under B-009 through B-011. Active work for the local
  candidate was approximately 1.5 hours.
- EU compliance: App Store Connect marks Jenny Media LLC as a non-trader. The
  combination of an LLC, all-region distribution, and a paid IAP makes that a
  publisher/legal review item rather than an engineering assumption; B-024
  records the decision and any verification needed for EU storefronts.

## Live App Store and Xcode Cloud preparation — 2026-08-14

- Status: in progress. The App Privacy response is published, current universal
  copy and ordered iPhone/iPad screenshot galleries are live, content rights
  and the 4+ age rating are complete, and the private App Review contact is
  saved. The lifetime IAP is `Ready for Review` in Draft Submission 1. Build 6
  is intentionally internal-only and cannot be selected for customers. The
  submission-capable Build 8 succeeded from commit `037c4ab`; version 1.0 (8)
  and FrameWink Lifetime are together in a `Ready for Review` draft.
- Xcode Cloud: Build 1 succeeded on Apple infrastructure at commit `b8691b9`
  with Xcode 26.6 and macOS 26.6.2. `Validation` now analyzes and tests pushes
  to `main` on recommended iPhone and iPad destinations. `Internal TestFlight`
  is manual-only and archives with App Store Connect preparation, then
  distributes specifically to `Jenny Media Internal`.
- Build 3 failed before compilation because Xcode Cloud 26.6 exposed
  `CI_TEAM_ID` as Jenny Media LLC's App Store Connect team UUID, while Apple's
  current documentation describes the variable as the 10-character Developer
  Team ID. The project still resolved `DEVELOPMENT_TEAM = 5736QK4NZX`. The
  fail-closed guard now accepts those two verified identifiers and rejects all
  other teams before the archive rerun.
- Validation Build 2 passed static analysis and its shared build-for-testing
  source guard, then failed when Xcode Cloud reran the script in artifact-only
  `test-without-building` workers that do not contain the repository. The guard
  now skips only that exact missing-project worker phase; every phase that owns
  a source checkout still performs the full identity and privacy validation.
- Repository state: Xcode generated a project-level cloud manifest after the
  successful connection. It is committed with this release record so future
  clones preserve the product-to-cloud target mapping.
- Remaining legal decision: B-024 remains open. Apple and EU guidance strongly
  point toward trader status for an LLC selling a paid lifetime product, but
  the live declaration is intentionally unchanged until the owner decides.
- Active work for this live release pass is approximately 2.5 hours.

### Xcode Cloud archive and distributed-test repair — 2026-08-14

- `Internal TestFlight` Build 6 at commit `6f59253` completed its clean archive
  and TestFlight internal-distribution post-action. App Store Connect reports
  FrameWink 1.0 (6) as `Ready to Test` for `Jenny Media Internal`.
- Validation Build 5 analyzed successfully and ran 181 tests on recommended
  iPhone and iPad destinations. It passed 172, intentionally skipped four
  physical-PhotoKit checks, and exposed five deterministic failures: four
  StoreKit tests in artifact-only workers and one compact-height settings UI
  assertion.
- The StoreKit test catalog is now an explicit hosted-test resource, and Debug
  app startup defers the production StoreKit connection while a hosted XCTest
  configuration is active. A fresh iPad artifact-only run passes all four
  purchase/loading/refund/failure tests. The UI test now scrolls to the native
  `Mounted Display Tips` disclosure control and passes on iPad; the equivalent
  targeted iPhone run also passes.
- Validation Build 7 confirmed the compact UI fix and all non-StoreKit suites,
  but its iOS 26.5 artifact workers still could not expose the installed
  StoreKitTest catalog to `Product.products`. The suite now validates the
  bundled product contract structurally on every runner and reports explicit
  skips for the four runtime transactions only when that product is absent on
  an identified Xcode Cloud worker. Those runtime tests remain fail-closed
  elsewhere and pass locally, without skips, on both iPhone and iPad.
- The lifetime IAP is `Ready for Review` and is present in Draft Submission 1.
  Content rights are saved. Apple's internal-only Build 6 cannot be selected
  for customers, so the workflow was corrected to App Store Connect
  preparation. Build 8 succeeded from `037c4ab`, processed immediately, and is
  attached to version 1.0 in the same two-item `Ready for Review` draft. Final
  submission remains intentionally owner-gated and was not clicked.
- B-024 remains the only publisher/legal decision: whether Jenny Media LLC is
  an EU trader. No declaration was changed without the owner's choice.
- Validation Build 9 showed one Apple-infrastructure-only failure: the iPad
  (10th generation) worker's SpringBoard remained busy and denied all 17 UI
  test launches before test code executed. The identical clean manual retry,
  Build 10, succeeded in Analyze and Test on all eight destinations with 174
  passed, eight explicit skips, and zero failures out of 182. The cloud
  validation gate is closed.

### Submission-gate finalization — 2026-08-14

- Release control: App Store Connect now has version 1.0 saved for manual
  release. Approval will not automatically publish the app.
- EU compliance: the owner selected trader status for Jenny Media LLC and
  supplied the business contact details already approved for App Review. Apple
  is waiting for its email verification code; any later phone/document check
  and the final legal certification remain owner-gated under B-024.
- TestFlight preparation: Build 8 is attached to `Jenny Media Internal`, and
  the Account Holder is now its first tester. The paired physical iPhone 17 Pro Max,
  iPad Pro, and iPad mini 6 are visible to Xcode. The iPhone Mirroring session
  can open TestFlight; the iPad Pro currently contains the earlier local
  development build rather than TestFlight Build 8.
- Physical TestFlight smoke: iPhone Mirroring opened the installed version 1.0
  Build 8, completed TestFlight onboarding, loaded the paid automatic album
  with 86 prepared photos, started playback, and completed a manual swipe to a
  different photo. This proves launch, retained production entitlement,
  PhotoKit-backed preparation, playback, and navigation on the exact review
  binary; a new purchase, restore, refund, and Family Sharing remain untested.
- Submission audit: the submitted two-item package contains iOS 1.0 (8) and
  FrameWink Lifetime. App Store Connect reports version 1.0 `Waiting for
  Review`; manual release remains selected.
- Platform scope: the owner confirmed iPhone and iPad as the only supported
  first-release platforms. Public Apple-silicon Mac and Apple Vision Pro
  availability are disabled, and both `Jenny Media Internal` platform-testing
  options report `Not Available`. Xcode already disables Mac Catalyst and
  Designed for iPhone/iPad on Mac.
- Remaining follow-up gates are Apple's DSA verification/certification and
  exact-build sandbox purchase/restore, refund, Family Sharing, and physical
  iPad checks. These remain tracked while the submitted package waits for
  review.
- Documentation-only verification: `git diff --check` passes, and both Debug
  and Release target settings retain device family `1,2` while disabling Mac
  Catalyst and Designed for iPhone/iPad on Mac. No app binary changed, so the
  build and test suites were not rerun. Active documentation work was about
  0.3 hours; App Store Connect remains externally mutable and should be checked
  again if review or availability status changes.

### Public website launch — 2026-08-14

- Added a responsive public Next.js website under `website/` with landing,
  privacy, support, terms, robots, and sitemap routes. It reuses the production
  app icon and approved App Store screenshots and accurately describes the
  iPhone/iPad-only, local-first Free Smart Reel and $9.99 lifetime boundary.
- The site has no account, form, analytics, advertising, tracking script, or
  marketing cookie. The privacy page distinguishes ordinary Vercel hosting
  request processing from the app, which continues to have no Jenny Media LLC
  server.
- Local website validation passes: four Node tests, ESLint, the Next.js
  production build with all six public routes statically generated, and
  `npm audit` with zero known vulnerabilities.
- The Vercel project `framewink` uses Node 24 and `website` as its root.
  Final production deployment `dpl_6usSR2HTYPEuAa2WJJ4JfjejYgs8` from commit
  `4d89326` reached `Ready` with a clean Node 24 build, and
  `https://frame.jenny.media` serves the canonical site over HTTPS. The landing
  page, privacy, support, terms, robots, sitemap, and Open Graph image routes all
  returned HTTP 200 from the public domain. A root `.vercelignore` keeps Xcode
  sources, screenshots, and local artifacts out of the website upload.
- Automatic Git deployment remains pending authorization of the Vercel GitHub
  App for `Jenny-Media/FrameWink`. Xcode Cloud's Validation workflow also needs
  a Files and Folders exclusion for website-only changes. Neither item blocks a
  direct production website deployment.
- Active implementation, deployment, and validation time is approximately 2.1
  hours.

### Permanent price, website review, and marketing screenshots — 2026-08-14

- Status: implementation, production-price update, and public description
  correction are complete. The owner selected and
  confirmed a permanent $4.99 U.S. base price for
  FrameWink Lifetime while preserving the existing feature boundary and Family
  Sharing. App Store Connect now reports $4.99 in the United States, $4.24
  proceeds, and comparable prices across all 175 storefronts. The StoreKit
  catalog, deterministic purchase fixtures, product and distribution
  documentation, public website, and website regression tests use that price.
  Historical records of the former $9.99 plan remain intact.
- Local validation passes: the targeted 16-test purchase and StoreKit suite on
  both iPhone 17 Pro Max and iPad (A16) Simulators, six website tests, ESLint, the
  six-route static production build, `npm audit` with zero known
  vulnerabilities, and diff hygiene. The StoreKit transaction-update warnings
  in three direct StoreKitTest cases are unchanged test-harness warnings.
- The Xcode target now resolves
  `SUPPORTS_XR_DESIGNED_FOR_IPHONE_IPAD = NO` in Debug and Release. Xcode
  destinations no longer contain an eligible compatible Vision Pro target, and
  the Xcode Cloud archive guard fails closed unless both Mac and Vision Pro
  compatibility switches remain disabled.
- All ten iPhone, ten iPad, eleven source-QA, and the private IAP review
  screenshot in the repository were regenerated from the current `$4.99`
  source state. `scripts/validate_app_store_assets.sh` passes, and contact-sheet
  inspection confirms distinct, populated screens. App Store Connect's already
  submitted galleries and private review image retain the former amount until
  Apple makes the submission editable.
- Three independent read-only website reviews covered visual quality,
  conversion/messaging, and accessibility/interaction. Their shared highest
  priorities were implemented: price and product-boundary accuracy, WCAG
  contrast and focus visibility, a working keyboard skip target, compact
  navigation, a hero launch CTA, shorter mobile FAQ pacing, 44-point touch
  targets, plain product language, route-specific metadata, image placeholders,
  and restrained motion that respects Reduce Motion. No launch-blocking visual
  or conversion finding remains; a broader future image set is optional polish.
- Production deployment `dpl_9HTSp5UmemJfy3WTT1wU3LFg8Bfk` reached `Ready`
  and is aliased to `https://frame.jenny.media`. The canonical Home, Privacy,
  Support, and Terms routes return HTTP 200; the live homepage contains `$4.99`
  and no `$9.99`. Final keyboard verification confirms the header availability
  link moves focus to the callout and the next Tab reaches its email action.
- After the owner's action-time confirmation, the submitted version 1.0
  description was corrected from `$9.99` to `$4.99` and saved in App Store
  Connect. A separate deterministic marketing-card generator now produces ten
  iPhone and ten iPad candidates from the native source captures. The cards use
  one benefit-led headline per image, real FrameWink UI, project-owned media,
  and the FrameWink palette; visual contact-sheet review and the App Store asset
  validator pass. Apple's `Waiting for Review` state prevents replacing the
  submitted screenshot galleries without first withdrawing the submission, so
  the marketing cards remain local candidates pending an owner decision or the
  next editable version. Active work is approximately 2.2 hours.

### Authentic landscape screenshot expansion — 2026-08-14

- Added a deterministic landscape UI capture test and regeneration script for
  a 13-inch iPad and 6.9-inch iPhone. The native source library now contains
  four distinct 2752 x 2064 iPad scenes and three distinct 2868 x 1320 iPhone
  scenes; the intentionally compact iPhone layout no longer wastes a slot on a
  duplicate Mosaic capture.
- Rejected the first AI-generated lifestyle draft because its generic tablet
  did not read as authentic Apple hardware. The replacement App Store cards
  use native FrameWink output directly, label it as an actual in-app screen,
  and contain no simulated device shell. The website is now iPad-first and
  uses the same native landscape captures for its hero and showcase.
- The expanded asset validator passes counts, dimensions, alpha, and uniqueness
  checks across the native and captioned portrait and landscape sets. Seven
  website regression tests, ESLint, and the static Next.js production build
  pass. Local browser inspection covers the settled hero and landscape/iPhone
  showcase. The owner subsequently withdrew version 1.0 so the galleries can be
  replaced; approval and upload are tracked below. Active work was approximately
  1.1 hours.

### Landscape-first gallery and authentic website pass — 2026-08-14

- Status: local implementation and verification complete; owner visual approval
  and App Store upload remain pending. The owner withdrew version 1.0 from
  review to make the galleries editable.
- Expanded the 13-inch iPad landscape capture from four to ten current native
  screens: single frame, Mosaic, review, automatic album selection, controls,
  zero-permission sample, night schedule, mounted guidance, lifetime purchase,
  and lifetime features. The proposed iPhone gallery remains ten portrait
  images so each family is presented in its natural geometry.
- Removed all pseudo-device shells from the marketing generators. Each card now
  labels and shows the unmodified native screen directly. Generated contact
  sheets are committed under `AppStore/Screenshots/Review/ContactSheets/` for
  owner review before any App Store Connect mutation.
- Reworked the local website hero: the wide yellow corner glow is gone, the
  oversized sentence headline is replaced by `Your photos. Beautifully
  framed.`, and `No second photo cloud.` is replaced by the connected promise
  `Your photos stay yours.` The hero uses a project-owned room background with
  a restrained, finite crossfade of actual landscape FrameWink screens, while
  the iPhone section shows actual portrait Frame and Review screens.
- Browser inspection passes at 1920 x 1080 and 500 x 1000. Seven website tests,
  ESLint, the static production build, the expanded UI capture, and the complete
  App Store asset validator pass. The owner then authorized Apple's Design
  Resources License, B-026 was resolved, and the temporary floating-screen hero
  was replaced by actual FrameWink captures composited into Apple's official
  13-inch iPad Pro landscape bezel. Active work was approximately 2.2 hours.

### Realistic lifestyle hero and portrait iPhone refinement — 2026-08-14

- Status: implemented and available in the retained local website preview.
  The owner rejected the first pristine room composition because the device
  lacked a believable physical relationship with the scene.
- Generated one new restrained apartment scene using the licensed official
  iPad-bezel composite as the product reference. The device now rests on a real
  tabletop stand with matching perspective, ambient light, contact shadow, and
  ordinary room texture. To protect product accuracy, the AI-rendered screen was
  replaced deterministically with exact FrameWink single-photo and Mosaic
  captures using the same perspective transform. The two otherwise identical
  scene assets crossfade only the screen content and still honor Reduce Motion.
- Added a Debug-only `portrait-frame` scenario that presents the bundled
  portrait city-tower sample as one iPhone frame page. The website now uses that
  native 1320 x 2868 capture instead of another stacked layout, and the iPhone
  heading is shortened to `Your photos, wherever you are.`
- Both iPhone 17 Pro Max and iPad Pro 13-inch Simulator Debug builds pass. The
  portrait scenario was launched and visually inspected on the iPhone
  Simulator. Seven website tests, ESLint, and the static production build pass.
  Active work was approximately 1.2 hours.

### Website and screenshot content audit — 2026-08-14

- Status: local implementation and verification complete; owner review and App
  Store Connect upload remain pending. The audit covers every image currently
  referenced by the website plus all proposed iPhone and iPad App Store cards.
- Playback imagery now uses deterministic Debug-only clean-frame states. The
  close button, playback bar, hint, and bottom options are absent from single-
  photo and Mosaic marketing captures. Native controls remain only where the
  card explicitly demonstrates timing, sharing, review, album selection,
  scheduling, mounted guidance, or purchase behavior.
- Removed artificial screenshot outlines, white figure cards, dark caption
  bands, and the nested-card presentation from the website and marketing asset
  generators. Images retain only restrained corner rounding and a shadow where
  separation from the page background is useful.
- Simplified the public copy around the direct product benefits: `Your photos.
  Beautifully framed.`, `Beautiful by default.`, `Made for the places you
  love.`, and `Your photos, wherever you are.` The iPhone showcase now pairs
  two clean playback captures instead of prioritizing controls or review UI.
- Rejected early blank/unsettled portrait captures during visual review. Both
  portrait capture scripts now wait six seconds by default and fail if a
  captured image has insufficient luminance variance, preventing blank cards
  from silently reaching the generated gallery.
- The replacement contact sheets pass visual inspection. The App Store asset
  validator, seven website tests, ESLint, and the static production build all
  pass. Active audit, recapture, and verification time was approximately 1.4
  hours.

### Subject-safe screenshot and website flow refinement — 2026-08-15

- Status: local implementation and verification complete; production website
  deployment and App Store Connect upload remain pending owner approval.
- Fixed the reported bird failure at the layout-policy level. Multi-photo
  placements now reject crops that retain less than 68% of the source, even
  when Vision produced no subject rectangle. The bundled white-bird sample also
  carries an explicit protected region covering the bird and its reflection,
  so it falls back to Fit instead of losing the head or body.
- Reworked deterministic screenshot fixtures to use more of the approved sample
  set. The iPad Mosaic now combines the aerial coast, spring flowers, open road,
  and sunset; review and album grids use the same brighter varied group. The
  primary iPhone frame shows the complete bird portrait, and the second frame
  uses the city tower instead of repeating the aerial image.
- Fixed the apparently blank website iPhone card by replacing it with a newly
  versioned Review Suggestions asset and loading both iPhone showcase images
  eagerly. The second card now visibly contains aerial, flower, and sunset
  review rows.
- Replaced the bare `1`, `2`, and `3` treatment in the camera-roll flow with
  compact Choose, Review, and Play symbols in restrained cards. The ordered-list
  semantics remain available to assistive technology without displaying the
  visually heavy numerals.
- Focused layout and sample-catalog tests pass on iPhone 17 Pro Max and iPad Pro
  13-inch Simulators. Landscape and portrait capture scripts pass their clean-
  chrome and blank-image guards; App Store asset validation, seven website
  tests, ESLint, production build, shell syntax, and diff hygiene pass. Active
  implementation and verification time was approximately 1.5 hours.

### Website image-cache invalidation — 2026-08-15

- Status: local implementation and browser verification complete; production
  deployment remains pending.
- Diagnosed the apparent return of the cut-bird Mosaic and repeated Taipei
  screenshots as stale Next.js image-optimizer output. The regenerated source
  WebP files were correct, but their reused public paths allowed an earlier
  transformed response to survive a development-server restart.
- Versioned the regenerated iPad showcase and lifestyle-scene filenames, wired
  both generation scripts to the new paths, and added regression assertions so
  the page cannot silently return to the stale paths.
- Seven website tests, ESLint, the static production build, generator shell
  syntax, asset dimensions, and browser rendering pass. The local hero now
  displays aerial, flower, road, and sunset imagery; the iPad showcase uses the
  same varied Mosaic and a distinct autumn-leaf controls example; the iPhone
  showcase uses clean bird and city-tower playback. Active work was
  approximately 0.4 hours.

### Website content-first showcase refinement — 2026-08-15

- Status: local implementation and verification complete; production website
  deployment and App Store Connect upload remain pending.
- Reduced the feature-card dead space by lowering the desktop card height from
  360 to 310 pixels and the number-to-title margin from 116 to 58 pixels, with
  proportional tablet and compact adjustments. The numbers remain useful as a
  scanning cue without floating apart from their content.
- Gave the deterministic Frame Controls capture its own bright autumn-leaf
  photo. It no longer repeats the aerial photo already visible in the adjacent
  four-photo Mosaic; the versioned website asset prevents the previous
  optimized image from reappearing through cache reuse.
- Replaced the iPhone Review Suggestions card with the clean, native city-tower
  playback capture. The iPhone showcase now demonstrates the primary product
  experience twice—whole-photo bird framing and clean tower playback—without
  transient controls or advanced setup UI.
- The ten-state iPad and three-state iPhone landscape screenshot workflow,
  App Store asset validation, seven website tests, ESLint, static production
  build, generator syntax, diff hygiene, dimensions, and local browser review
  all pass. Active implementation and verification time was approximately 0.6
  hours.

### iPad-first website positioning refinement — 2026-08-15

- Status: local implementation and verification complete; production website
  deployment remains pending.
- Removed the oversized two-screen iPhone showcase from the public homepage so
  the website keeps its visual emphasis on the primary iPad photo-frame use
  case. The App Store iPhone screenshot set remains available for customers who
  inspect the iPhone product page.
- Replaced the removed showcase with the compact compatibility note `Works on
  iPhone too.` and `The same private reel, adapted for a smaller screen.` The
  redundant `Also on iPhone` kicker was removed. On wide layouts the note is a
  single restrained row rather than another full feature section. This
  preserves clear universal-app positioning without asking the iPhone
  experience to compete with the iPad story.
- Replaced the time promise `From camera roll to frame in minutes.` with `From
  your photos to a frame in a few taps.` The new wording emphasizes ease,
  avoids outdated Camera Roll terminology, and does not overpromise a fixed
  processing time for local curation.
- Added source-level regression coverage preventing portrait iPhone marketing
  captures and their former layout styles from returning to the homepage.
  Seven website tests, ESLint, the static production build, diff hygiene, and
  local browser review all pass. Active implementation and verification time
  was approximately 0.4 hours.

### Website typography and wrapping audit — 2026-08-15

- Status: implementation and local verification complete; production website
  deployment remains pending.
- Audited every homepage heading and supporting copy block at a 1280 x 720
  desktop viewport, then reviewed the Privacy, Support, and Terms routes. No
  route has horizontal document overflow, clipped text, or an unbroken string
  escaping its container.
- Reduced the hero headline's fluid desktop scale so `Your photos.` and
  `Beautifully framed.` form two deliberate lines instead of leaving
  `Beautifully` alone. Reduced the iPad showcase heading so `Made for the
  places you love.` forms a balanced two-line statement instead of three short
  lines in its narrower column.
- Added balanced heading wrapping and safe long-word wrapping across the site,
  plus a calmer compact-screen hero scale. The existing feature, workflow,
  pricing, availability, FAQ, Privacy, Support, and Terms typography required
  no copy or structural changes.
- Seven website tests, ESLint, the static production build, diff hygiene, and
  browser review pass. Active audit and implementation time was approximately
  0.5 hours.

### Website type-spacing and lifestyle-screen alignment — 2026-08-15

- Status: implementation and local verification complete; production website
  deployment remains pending.
- Relaxed the negative tracking used by the hero, section headings, feature
  cards, workflow cards, pricing, and document headings. The hero scale was
  adjusted at the same time so `Your photos.` and `Beautifully framed.` remain
  a deliberate two-line composition at the audited desktop width instead of
  returning to an awkward third line.
- Corrected the lifestyle generator's perspective mask and target corners with
  a restrained screen-only overscan. The generated photo now reaches the real
  iPad display boundary without exposing the older screen at the top or lower-
  right edges, while preserving the physical bezel and stand.
- Versioned both lifestyle scenes as `v6` so the local and deployed Next.js
  image caches cannot serve the misaligned composite. Added focused source
  coverage for the looser type settings, screen-mask radius, perspective
  corners, and versioned output paths. Active implementation and verification
  time was approximately 0.4 hours.

### Regenerated lifestyle hero device composite — 2026-08-15

- Status: implementation and local browser verification complete; production
  website deployment remains pending.
- Replaced the earlier approximate screen overlay with a regenerated
  photorealistic base whose iPad display, inner corners, bezel, stand, lighting,
  and room read as one physical scene. The generation pass used the existing
  room as the edit target and the clean native aerial capture as the exact
  screen-content reference.
- Kept the regenerated single-photo scene as the authoritative base and built
  the Mosaic state from those same room pixels. A destination-space Bezier mask
  now traces the real inner display, while an oversized perspective warp is
  clipped beneath it. This removes gaps and bezel overlap without introducing
  background shimmer during the automatic crossfade.
- Versioned both website hero outputs as `v7` and added focused source coverage
  for the new base, traced screen path, perspective overscan, and public paths.
  Active generation, compositing, and verification time was approximately 0.7
  hours.

### Dual-scenario iPad website photography — 2026-08-15

- Status: implementation and local verification complete; production
  website deployment remains pending.
- Replaced the wire-easel hero concept with a restrained matte-black pedestal
  stand and added a separate wall-mounted room scene to the iPad-first section.
  The tabletop scene carries the primary everyday-use story; the mounted scene
  demonstrates the optional long-term display use case without adding another
  configuration-heavy section.
- Kept generated imagery limited to the room, stand, mounting context, and
  natural shadows. The final derivatives cover the generated placeholder
  device with Apple's licensed iPad Pro bezel and place actual native
  FrameWink captures beneath that bezel. No generated device hardware is used
  as product representation.
- Reworked the lifestyle generator around the official 3000 x 2300 bezel,
  its exact 2752 x 2064 screen opening, and independent perspective mappings
  for the tabletop and wall scenes. Seven website contract tests, ESLint, the
  static production build, generator syntax, exact dimensions, and diff
  hygiene pass. Active generation, implementation, and verification time was
  approximately 1.0 hour.

### Flat iPad website presentation — 2026-08-15

- Status: implementation and local verification complete; production
  website deployment remains pending.
- Replacing the tabletop and wall-room composites after owner review found
  that the generated environments made the iPad feel less credible. The new
  presentation uses Apple's licensed iPad Pro bezel with actual clean
  FrameWink single-photo and Mosaic captures on a simple graphic stage.
- The bezel and stage remain fixed while a finite crossfade changes only the
  displayed FrameWink screen. Reduce Motion keeps the initial single-photo
  state static. Review and configuration screens are intentionally excluded
  from the hero so the primary experience remains clear and control-free.
- The prior lifestyle assets remain available in Git history but are no longer
  referenced by the public homepage or retained in the branch output. The
  generator produces two matching 1500 x 1150 transparent device derivatives.
  Seven website contract tests, generator syntax and output inspection,
  ESLint, the static production build, diff hygiene, and local preview source
  verification pass. Active implementation and verification time was
  approximately 0.5 hours.

### Background-free iPad presentation — 2026-08-15

- Status: implementation and local verification complete; production
  website deployment remains pending.
- Removed the rounded graphic backdrop around the hero device and the nested
  light card behind the iPad-first showcase. Kept the pale-green section
  background as the only sectional boundary so the licensed iPad bezel can be
  larger and visually direct.
- Kept the hero grounded in actual clean FrameWink captures. The fixed bezel
  crossfades between the real single-photo and automatic Mosaic states
  three times, then settle, while Reduce Motion remains static.
- Focused style regression coverage confirms that neither figure can regain
  the removed card treatments and that the real-capture cycle remains finite
  and Reduce Motion-safe. Seven website contract tests, ESLint, the static
  production build, preview source verification, and diff hygiene pass. Active
  implementation and verification time was approximately 0.3 hours.

### Side-by-side iPad website showcase — 2026-08-15

- Status: implementation and local verification complete; production
  website deployment remains pending.
- Replaced the repeated four-photo Mosaic in the iPad-first section with an
  actual clean two-photo side-by-side FrameWink capture. It uses the automatic
  paired-portrait layout with the bundled water-bird and city-tower samples so
  this section introduces a distinct layout and does not repeat the hero's
  coast, flower, road, or sunset images.
- Added a Debug-only deterministic screenshot scenario and a focused iPad UI
  capture that verifies two visible photo targets and no playback chrome. Keep
  the existing App Store screenshot set unchanged; the new capture is a
  website-only source.
- Native iPad capture, licensed-bezel generation, the focused UI and layout
  tests, an iPhone Simulator build, all seven website tests, lint, the static
  production build, preview verification, script syntax, asset dimensions,
  and diff hygiene pass. Active implementation and verification time was
  approximately 0.5 hours.

### Released-app website and expanded sample reel — 2026-09-03

- Status: implementation and local verification complete. Website deployment
  and a future App Store build containing the expanded bundled reel remain
  pending owner approval.
- Replaced pre-release calls to action with Apple's official, unmodified
  Download on the App Store badge linked to the released FrameWink listing.
  Updated availability copy, structured data, header/footer links, release
  documentation, and Apple trademark attribution to match the live product.
- Added ten publisher-supplied photos while retaining the original ten so the
  sample reel now contains twenty varied images and keeps the portrait pair
  needed for the side-by-side layout. Every new derivative is sRGB JPEG,
  bounded to a 2,048-pixel longest edge, and stripped of EXIF, GPS, IPTC, TIFF,
  and XMP metadata. The user-supplied originals remain unchanged.
- Updated deterministic review, album, single-frame, Mosaic, and controls
  scenarios to use the new photography. Regenerated the three website-only
  native iPad capture sources and flat-bezel derivatives without changing the
  released App Store screenshot galleries.
- The focused sample-loader/privacy tests pass on iPhone 17 Pro Max and iPad
  Pro 13-inch (M5) simulators. The focused website capture UI test passes on
  iPad, all eight website tests pass, ESLint is clean, the production build
  succeeds, both desktop and mobile browser checks return HTTP 200 with no
  console/page/network errors, shell syntax passes, asset dimensions are
  correct, and metadata inspection is clean. The beta SDK emits only its known
  StoreKitTest deprecation warning. Active implementation and verification
  time was approximately 1.5 hours.

### Experience-led website refinement — 2026-09-03

- Status: implementation and local verification complete; production website
  deployment remains pending owner approval.
- Kept the warm light presentation rather than adding a theme switch. The
  existing dark sections continue to provide contrast without adding another
  preference control or a second visual system to maintain.
- Made the official App Store badge the hero's sole primary action and replaced
  the competing filled Explore button with a quieter `See how it works` link.
  The download note now has its own row, and the responsive layout stacks the
  actions cleanly on narrow screens.
- Replaced the site-wide rounded body face with the native system text stack,
  reserving the rounded face for the brand, labels, and controls. Relaxed the
  hero tracking and line height while preserving the approved headline and its
  deliberate two-line desktop composition.
- Rewrote the hero, feature cards, three-step flow, and iPad showcase around
  what visitors choose, see, and enjoy. Detailed privacy, entitlement, and
  purchase boundaries remain available in the pricing, FAQ, and policy copy.
- All eight website tests, ESLint, and the static production build pass.
  Desktop and mobile Chrome checks return HTTP 200 with no console, page,
  overlay, or failed-network errors; the App Store badge, CTA hierarchy,
  relaxed headline metrics, and all three iPad images render correctly. Active
  implementation and verification time was approximately 0.4 hours.

### Post-review website hardening — 2026-09-04

- Status: implementation is committed in PR #4 and local verification is
  complete; production deployment remains pending owner approval.
- Repaired the hero between 901 and 1,180 pixels, corrected the privacy-summary
  selector, and resolved the two reported contrast failures. The shared header
  and footer now remain server-rendered while a small client component owns only
  active-route state.
- Reworked the hero, privacy, Lifetime, pricing, workflow, iPhone, and final-call
  copy around the visitor experience while preserving the exact local-only,
  foreground-only, one-album, free-limit, and compatibility boundaries. The
  price now identifies the U.S. storefront and notes that local pricing can vary.
- Added a compact iPhone proof using the supplied cyclist photo, regenerated the
  authentic iPad pair with the bird and sail captures, tightened the Free plan,
  and gave the workflow cards restrained boundaries and tints. Added lightweight
  48-pixel and 180-pixel icon routes and replaced the stale 854 KB social image
  with a verified 1200 x 630, 165 KB card using the current headline.
- Restyled the hero's `See how it works` link as a restrained secondary pill,
  with a consistent vector down arrow, 52-pixel touch target, and coordinated
  hover and keyboard-focus treatment beside the official App Store badge.
- Enlarged the iPhone proof so the photo reads as product evidence rather than
  decoration. Audited the home, privacy, support, terms, metadata, navigation,
  alt text, and FAQ copy; replaced internal terms such as StoreKit, entitlement,
  cache, curation records, authorization, and Mac Catalyst with plain-language
  explanations while preserving every product and privacy boundary.
- Replaced the hand-styled iPhone proof with Apple's licensed, unmodified Deep
  Blue iPhone 17 Pro Max bezel. The real FrameWink cyclist frame is aligned to
  the bezel's exact 1320 x 2868 screen opening, clipped to the display's rounded
  corners so no photo escapes the hardware edge, and displayed at a legible
  200–230 pixel width without added shadows or simulated device details.
- All nine website contract tests, ESLint, the static production build, native
  website capture UI test, browser accessibility checks, target-width overflow
  checks, and diff hygiene pass. The local preview is active at
  `http://127.0.0.1:3001/`. Active implementation and verification time was
  approximately 0.9 hours.

### Xcode Cloud playback-test alignment — 2026-09-05

- Status: implementation and local validation complete; the replacement Xcode
  Cloud Validation run remains pending the resulting main-branch update.
- Reproduced the failed main-branch Validation action on both device families.
  The app correctly opened the clean `blackout-frame` and `mosaic-frame`
  scenarios without playback chrome, while two older UI assertions still
  expected controls to be visible immediately.
- Updated the tests to verify the clean initial state, reveal controls with the
  same tap a user performs, and derive the singular or plural Share label from
  the photos actually visible rather than from screen dimensions. No app
  runtime, product behavior, release metadata, or bundled photo changed.
- The focused tests and the complete shared scheme pass on iPhone 17 Pro Max
  and iPad (A16) iOS 27.0 Simulators. Release Analyze and the Xcode Cloud
  release guard also pass. Because the change is test-only, no additional
  physical-device check is required; a real Xcode Cloud run remains the final
  infrastructure confirmation. Active diagnosis, implementation, and
  verification time was approximately 0.6 hours.

### Version 1.0.1 release preparation — 2026-09-06

- Status: local verification complete; review and distribution pending. The app
  marketing version, release guard, TestFlight notes, and App Store release
  record now describe the focused 1.0.1 update.
- Scope is intentionally narrow: twenty bundled sample photos, safer protected
  portrait framing, and less aggressive multi-photo cropping. There is no
  entitlement, privacy, platform, product-ID, or pricing change.
- Verification: the complete shared scheme passed on iPhone 17 Pro Max with
  181 passed, 5 skipped, and 0 failed tests, and on iPad (A16) with 182 passed,
  4 skipped, and 0 failed tests. The unsigned Release build, Release Analyze,
  archive guard, resolved settings, plist/privacy files, StoreKit JSON, shell
  syntax, and diff checks pass. The built app reports version 1.0.1, minimum OS
  15.0, device families 1 and 2, and non-exempt encryption disabled.
- Remaining release path: merge through review; create the authoritative archive
  with the manual Xcode Cloud Internal TestFlight workflow; then complete the
  physical iPhone/iPad smoke checks before requesting owner approval for App
  Store submission. Active release-preparation and verification time was
  approximately 0.6 hours.

### Favorites album and eligible-photo counting — 2026-09-07

- Status: implementation and Simulator verification complete; physical
  Favorites visibility and selection are user-confirmed. Command-line version
  overrides produced signed development builds without changing project
  versioning; build 22, including the Photos-familiar title, heart, checkmark,
  and selection-outline treatment, is installed and running on the paired
  iPhone 17 Pro Max. The updated appearance, video-only state, and interaction
  checks remain manual.
- Keeps Favorites and every supported user album in the chooser independently
  of its media mix. A defensive PhotoKit favorite-image source covers the case
  where Photos omits the Favorites smart-album collection. Favorites is pinned
  above the alphabetical catalog. Album titles now sit over a bottom image
  gradient, Favorites carries a top-right heart, and the selected album keeps a
  separate top-left checkmark plus outline.
- Replaces PhotoKit's mixed-media estimated total with a progressively loaded
  count of displayable still photos. Album names appear first; count scans run
  sequentially at utility priority outside the UI actor and yield between
  albums. Starting album preparation or leaving the chooser cancels outstanding
  count work. A zero-photo album remains visible with an explanatory disabled
  state.
- Added controller regressions for immediate catalog publication, sequential
  counting, count cancellation, zero-photo album retention, and Favorites
  fallback insertion. The complete shared scheme passes on iPhone 17 Pro Max
  with 184 passed, 5 environment-limited skips, and 0 failures, and on iPad
  (A16) with 185 passed, 4 environment-limited skips, and 0 failures. Release
  Analyze also completes. Remaining evidence is one full-access
  physical-library check with
  mixed photo/video Favorites and video-only Favorites. Active implementation
  and verification time was approximately 1.0 hour.

### Direct photo actions and clear frame review — 2026-09-07

- Status: implementation, visual inspection, and Simulator verification are
  complete. A command-line-only build 25 override, including the fixed review
  controls, was installed and launched on the paired iPhone 17 Pro Max and iPad
  Pro, with installed metadata confirming 1.0.1 (25) on both devices; the
  project version remains unchanged. Final physical interaction and VoiceOver
  checks remain to be completed before replacing the current 1.0.1 candidate.
- Replaced the generic `Photos…` intermediate sheet with direct More-menu
  actions for choosing or adding photos, choosing or changing an album, and
  reviewing the active frame. `Switch Photo Source…` appears only when there
  is another source to switch to, and its sheet now does only that job.
- Renamed the review experience to `Photos in This Frame`. It reports how many
  photos will appear, names the source, explains that `Never Show Again`
  changes only FrameWink, uses a quieter but still explicit 44-point action,
  describes Undo as `Removed from this frame`, and exposes every durable
  exclusion through `Hidden from Frame`. A user can allow one older choice
  again or confirm `Allow All`, even after the five-second Undo has expired.
- Fixed an aspect-ratio-dependent layout bug that could clip `Never Show Again`
  or `Allow Again`. Each action is now overlaid on the fixed card bounds, so
  every reviewed photo has the same visible, tappable control.
- Added regressions for direct picker access, direct source/review actions, the
  focused source sheet, review copy and controls, durable exclusion loading,
  individual recovery, cached-album recuration, and allow-all recovery. The
  complete shared scheme passes on iPhone 17 Pro Max with 190 passed, 5
  environment-limited skips, and 0 failures, and on iPad (A16) with 191 passed,
  4 environment-limited skips, and 0 failures. Release Analyze and the release
  guard pass. Remaining manual evidence is one compact-iPhone and one iPad
  check of the More-menu ordering, source-switch dismissal, Hidden from Frame
  flow, and VoiceOver wording.
  Active implementation and verification time was approximately 0.9 hours.

### Resilient lifetime purchase action — 2026-09-07

- Status: implementation and focused Simulator verification complete. A
  command-line-only build 26 override is installed and launched on the paired
  iPhone 17 Pro Max and iPad Pro, with installed metadata confirming 1.0.1 (26)
  on both; live StoreKit confirmation remains pending.
- Replaced the product-loading fallback label `Try Again` with the explicit
  `Purchase FrameWink Lifetime` primary action. Tapping it now enters the real
  purchase path, which retries StoreKit product loading and presents Apple's
  confirmation when available. A successfully loaded product continues to show
  its localized App Store price; `Restore Purchases` remains separate.
- Added a deterministic unavailable-product UI scenario and regression. It
  proves the fallback purchase action is visible and tappable alongside Restore
  Purchases on both iPhone and iPad, and that tapping it reports the recoverable
  StoreKit error rather than silently performing only a metadata refresh.
- Physical iPad build 26 reaches that recoverable state because its Apple
  sandbox product request returns no product. The built app uses the verified
  production bundle and product identifiers and an explicit Jenny Media
  development profile, while Apple's public U.S. product page currently lists
  FrameWink Lifetime at $4.99. This isolates the remaining check to the iPad's
  sandbox session/account or Apple sandbox service, not the paywall action or
  committed identifiers.
- After the same result with an explicit Sandbox Apple Account, inspection
  found the test-only `FrameWink.storekit` catalog in the physical app bundle
  through automatic synchronized-folder membership. The catalog is now
  excluded from the app target but remains in the unit-test bundle. Corrected
  development build 27 is installed and running on the paired iPad, with its
  metadata and clean bundle independently verified. If Apple still returns no
  product, compare with the TestFlight or App Store binary before changing any
  product configuration.
- The user retried on physical iPad build 27 and Apple still returned no
  product. Do not add a fabricated In-App Purchase entitlement: Apple's DTS
  states that no such entitlement exists and an explicit App ID is eligible by
  default. The next diagnostic is Build 19 from Internal TestFlight (preferred)
  or the released App Store binary. Loading a localized price is sufficient;
  no purchase is needed for this comparison.
- The user installed Internal TestFlight build 19 on the same iPad and confirmed
  that FrameWink Lifetime loads correctly. This verifies the production product
  identifier, App Store Connect product, Apple sandbox account, and StoreKit
  request path. Treat the earlier empty catalog as specific to the generic
  development build installed and launched with `devicectl`; use TestFlight for
  the real-product release gate and the local StoreKit catalog for deterministic
  development tests. The next release task is to merge this refinement branch
  and distribute a new Internal TestFlight build from the exact merged commit.
- Final pre-merge verification passes the complete shared scheme with 192
  passed, 5 environment-limited skips, and 0 failures on iPhone 17 Pro Max, and
  193 passed, 4 environment-limited skips, and 0 failures on iPad (A16).
  Release Analyze and the archive release guard also pass.

### Hosted review-card test resilience — 2026-09-07

- Status: complete. Focused Simulator verification and exact-head Xcode Cloud
  validation pass; the corrected build is available to internal testers.
- Exact-head Xcode Cloud Validation Build 20 passed Analyze but reported two
  assertions in one review-card UI test. The test treated all three controls in
  a scroll view as simultaneously tappable on every cloud destination and
  compared a rendered 44-point target without allowing sub-pixel rounding.
- The regression now scrolls each stable `Never Show Again` control into view
  before checking tappability and allows a half-point rendering tolerance while
  preserving the 44-point design target. The focused test passes on iPhone 17
  Pro Max and iPad (A16) iOS 27.0 Simulators. No production UI behavior changed.
- PR #8 merged the focused test correction as
  `2f23f472c73966757e144ec2d4ca97eeb7e028db`. Exact-head Xcode Cloud Validation
  Build 21 passed both Analyze and Test. Manual Internal TestFlight Build 22
  then passed Archive and its internal-distribution post-action. App Store
  Connect shows FrameWink 1.0.1 (22) as `Ready to Submit` in
  `Jenny Media Internal`. The owner subsequently confirmed that the new
  photo-source flow works in the TestFlight installation. This is positive
  physical interaction evidence for the flow, but it does not replace the
  remaining cross-device smoke and VoiceOver checks. No App Review submission
  occurred.

### Outcome-based photo choice — 2026-09-07

- Status: implementation, visual inspection, and Simulator verification
  complete; physical touch and VoiceOver checks remain open.
- Replaced the competing `Add Photos`, `Choose an Album`, and
  `Switch Photo Source` More-menu commands with one `Choose What Plays`
  destination. It explains `Pick Individual Photos` and `Use an Album`, marks
  the active choice, keeps samples separate, and makes the paid album boundary
  visible without presenting a price.
- Preserved one-tap routine actions on the home card as `Add More Photos` and
  `Choose a Different Album`, and renamed the separate review action to
  `Review Photos in This Frame`.
- Five focused UI regressions pass on both iPhone 17 Pro Max and iPad (A16)
  iOS 27.0 Simulators. Visual inspection confirms the compact iPhone list and
  iPad sheet remain readable without truncated titles. The final complete
  shared-scheme run passes 193 tests with 5 environment-limited skips on
  iPhone. On iPad, all 193 other tests pass with 4 environment-limited skips;
  one unrelated StoreKit Ask to Buy test observed cross-test purchase state and
  then passed immediately when rerun alone. The preceding 197-test iPad full
  run also passed before the fifth focused chooser regression was added.
  Release Analyze and the archive release guard pass. Active implementation
  and verification time was approximately 0.9 hours.

### Review Undo clearance — 2026-09-09

- Status: fixed and verified in Simulator, with user-confirmed iPad interaction.
- The Undo bar was attached outside each review navigation view. With enough
  content to scroll, `Hidden from Frame` extended about 36 points into the
  Undo button area even at the bottom of the scroll range. Baseline UI checks
  reproduced this for automatic albums on iPhone and iPad in both orientations,
  and for imported photos on landscape iPhone.
- Both review screens now apply the bottom safe-area inset directly to their
  scroll view, allowing the complete hidden-photo control to scroll above Undo.
  The five-second Undo lifetime and durable exclusion behavior are unchanged.
- Added four UI checks covering both photo sources in portrait and landscape,
  including opening Hidden from Frame while Undo is visible. Also rerun the
  existing Undo, individual restoration, empty-state restoration, and backing
  controller tests. Exact commands and results are in `docs/TESTING.md`.
  All 34 selected checks have passing evidence on each device family. The
  final four layout checks pass in all eight device/orientation/source runs.
- Active implementation and verification time: approximately 0.25 hours.
- The user confirmed that the installed iPad fix works. Physical iPhone,
  VoiceOver, and resized-window checks remain open. TestFlight distribution
  has not been performed for this patch.


### Review Undo fix installed on iPad — 2026-09-09

- Integrated the Simulator-verified review Undo fix into this checkout,
  preserving the newer Choose What Plays flow and all existing local changes.
  The review source SHA-256 matches the Simulator-verified fix exactly.
- Built the signed Debug application using the existing project configuration
  and `/private/tmp/FrameWink-Undo-Device-Current` as DerivedData. Build and
  signature verification passed without compiler warnings. Installed over the
  existing app on the paired iPad Pro and launched normally, with no screenshot
  scenario or test-only entitlement. Independent installed-app metadata
  confirms `media.jenny.FrameWink`, version 1.0.1 (1).
- Commands: `DEVELOPER_DIR=/Applications/Xcode-beta.app/Contents/Developer
  xcodebuild -quiet -project FrameWink.xcodeproj -scheme FrameWink
  -configuration Debug -destination 'platform=iOS,id=<paired-iPad-UDID>'
  -derivedDataPath /private/tmp/FrameWink-Undo-Device-Current build`, then
  `codesign --verify --deep --strict <built-app>`,
  `xcrun devicectl device install app --device <paired-iPad-ID> <built-app>`,
  `xcrun devicectl device process launch --device <paired-iPad-ID>
  --terminate-existing media.jenny.FrameWink`, and a read-only installed-app
  metadata query, with the same Xcode environment. Initial sandbox-only
  certificate-trust verification failed; verification with access to macOS
  trust services passed without changing signing settings.
- Installation and launch are verified. The user confirmed on 2026-09-09 that
  the Undo/Hidden from Frame fix works on the installed iPad build. VoiceOver,
  resized-window behavior, and physical iPhone interaction remain unchecked.
  This development install is separate from TestFlight and real StoreKit
  acceptance. Active build/install time was approximately 0.1 hours.

### Combined photo-choice and review checkpoint — 2026-09-09

- Included the photo chooser, Undo fix, regression tests, and physical iPad
  confirmation together. Final combined Simulator verification passes 12
  focused UI tests on each device family (24 runs, no failures or skips).
  Both app/test builds and `git diff --check` pass. Exact commands are recorded
  in `docs/TESTING.md`.
- Physical iPad Undo behavior is user-confirmed. VoiceOver, resized-window,
  physical iPhone checks, and TestFlight delivery remain separate follow-ups.
  Active integration and verification time was approximately 0.1 hours.

### Xcode Cloud album-count cancellation test — 2026-09-09

- Status: album-count test fix verified locally and in Xcode Cloud Build 24;
  the second hosted UI-test synchronization fix passes all four cases on
  iPhone SE, iPhone 17 Pro Max, and iPad (12 executions). Production
  app behavior is unchanged. Final cloud status is tracked in PR #11.
- Validation Build 23 at main `8b69555` passed Analyze but failed
  `testSelectingAlbumCancelsRemainingEligiblePhotoCounts` because the test
  assumed cancellation cleanup completed within a fixed 100 milliseconds.
  The utility-priority task must resume on its executor to run its cleanup.
- The test now suspends count work until cancellation, waits for the active
  request to drain, verifies that the first request was cancelled, and retains
  checks that the second request never starts and no count is published.
- All 23 affected controller tests pass on each of iPhone 17 Pro Max and
  iPad (A16) iOS 27.0 Simulators. A temporary 300-millisecond mock cleanup
  delay reproduced the old assertion and passed with the corrected state wait.
  The injected delay was removed from the final change. The final cancellation
  test then passed 20 repetitions per family (40 executions, no failures).
- Active diagnosis and verification time: approximately 0.2 hours. No new
  physical-device acceptance is required for this test-only change; the
  hosted Xcode Cloud run remains the infrastructure confirmation.
- Build 24 passed the album-count regression and Analyze, but exposed a
  separate iPhone SE landscape UI-test failure: querying `isHittable` on an
  off-screen review button threw an invalid activation-point error. The helper
  now scrolls using frame visibility first, then retains its tappability,
  actual tap, Undo overlap, and Hidden from Frame navigation assertions.

### Restore feedback and first-selection duration — 2026-09-09

- Issues #2 and #3: implementation and focused iPhone/iPad verification
  complete: all 44 selected checks pass per family (88 executions), with
  no failures or skips. Actual photo advancement after the first 10-second
  selection also passes on both families (90 total executions). The duration regression reproduces on both families before the
  fix: the paid frame reopens with the old duration after one selection. The
  free-frame reopen case passes on the baseline.
- A temporary trace showed a 10-second selection immediately overwritten by
  the captured 60-second preference. The SwiftUI change handler now consumes
  its new-value argument directly. Layout changes no longer reapply timing,
  unchanged timing does not reset the deadline, and the panel reads actual
  playback state instead of an optimistic selection cache. Trace logging was
  removed.
- Restore has dedicated progress and an explicit result alert, including after
  the paywall changes to its unlocked state. Verified success, no purchase,
  revoked entitlement, and verification/store failures have distinct results.
  An unverified result no longer loses its error to `nothingToRestore`.
- New checks cover free/paid panel reopen, actual photo advancement, all five
  restore alerts, repeat restore, verification/revocation, and retry after
  failure. Existing purchase, session, saved-frame, rapid-tap, and source
  retention coverage is included. Exact commands/results: `docs/TESTING.md`.
- Active diagnosis/implementation estimate: 0.3 hours. Physical iPad validation
  of the reported gesture sequence and real sandbox/App Store restore remain
  required. No signing, product identifiers, Photos data, or release workflow
  configuration changed.

### Photo storage and responsive deletion — 2026-09-17

- Status: implementation and affected Simulator verification complete; actual
  storage savings and smoothness on the owner's iPhone remain physical checks.
- The paid selected album still considers every eligible candidate. Its
  downloaded display JPEGs use a 512 MiB working-set target: checkpoint curation
  keeps the current reel's images, discards other copies, retains asset metadata
  and analysis, and refetches a later selection when needed. The target is soft:
  a preparation batch or the currently playing set may temporarily exceed it.
- `Privacy & Data` measures imported, album, and picker working-file storage
  off the main thread. `Free Up Album Space` keeps the selected album and active
  reel, while the two existing full-deletion actions now perform disk removal
  away from the main thread and show progress. Old abandoned picker/partial
  files are removed on a later launch; automatic-album downloads pause before
  available device storage drops below 512 MiB.
- Focused iPhone and iPad suites pass, including a test that blocks imported
  deletion while the main actor remains responsive, album deletion thread
  checks, quota pruning that preserves a 100-photo reel from 150 candidates,
  storage measurement, low-storage interruption, and the existing deletion UI
  flow. Exact commands and final counts are in `docs/TESTING.md`.
- Remaining checks: measure this user's 8 GB baseline by category in the
  installed build, compare actual space before and after cleanup, exercise a
  large real PhotoKit/iCloud album and later image refetch, and confirm deletion
  remains responsive on physical iPhone and iPad. Active time: approximately
  0.4 hours. No distribution or App Store action was performed.

### Unified photo storage controls — 2026-09-17

- Status: implementation and affected Simulator verification complete; real
  device behavior remains to be checked.
- `Privacy & Data` now has one confirmed full reset for all FrameWink photo
  data. The warning explicitly says it erases current selections, reels, the
  chosen album, saved frames using those photo sources, and local analysis,
  while leaving Apple Photos and sample-only saved frames unchanged.
- A separate `Free Up Unused Space` action clears old picker working files and
  unused album copies while keeping selected photos, the current reel, and
  album. The automatic cleanup from the earlier storage change remains active.
- Final affected tests passed 64 of 64 on each of iPhone 17 Pro Max and iPad
  (A16) Simulators, including the full-reset warning, picker-file cleanup, and
  saved-frame source persistence. Exact commands are in `docs/TESTING.md`.
- Remaining physical check: confirm the warning is readable and the reset and
  safe action behave as described on iPhone and iPad with real photos. Active
  time: approximately 0.2 hours. No device install or distribution performed.

### Photo storage build on paired iPhone — 2026-09-17

- Status: signed development build 1.0.1 (28) installed over existing build 26
  on the paired physical iPhone 17 Pro Max and launched successfully. A process
  query confirmed it remained running. The app kept the same
  `media.jenny.FrameWink` bundle identifier; no uninstall, reset, or cleanup
  action was performed.
- The app used the project's existing automatic signing and development team.
  `CURRENT_PROJECT_VERSION=28` was a command-line build override; project
  signing, identifiers, and version files were unchanged. Outside the sandbox,
  the app signature passed `codesign --verify --deep --strict`, and its embedded
  provisioning profile expires 2027-08-13. Commands and installed version are
  recorded in `docs/TESTING.md`.
- The device launch proves installation, not storage reduction or UI behavior.
  Next physical checks: inspect Privacy & Data storage sizes, verify existing
  selections remain available, and exercise safe cleanup and the destructive
  warning with the owner present. Active time: approximately 0.1 hours. No
  TestFlight or App Store distribution occurred.

### Photo storage build on paired iPad — 2026-09-17

- Status: the same source was built as signed development version 1.0.1 (28)
  for the paired physical iPad Pro and installed over its existing version
  1.0.1 (1). The installed-app query confirmed build 28, and a process query
  confirmed FrameWink remained running after launch.
- The build used existing automatic signing and a command-line-only build
  number override. Its signature verified and its provisioning profile expires
  2027-08-13. No uninstall, data reset, or cleanup action was performed.
- Actual iPad storage reduction, photo selection persistence, touch and
  VoiceOver behavior, and purchase state remain manual checks. Active time:
  approximately 0.1 hours. No TestFlight or App Store distribution occurred.

### Storage cleanup explanation and progress — 2026-09-17

- Status: UI implementation and focused iPhone/iPad Simulator verification
  complete; physical installs complete, with visual acceptance pending.
- Automatic launch maintenance removes only picker staging files and
  incomplete imported-photo files older than 24 hours. Automatic album sync
  prunes downloaded JPEGs outside the current reel when its image cache crosses
  the soft 512 MiB target. Metadata and analysis remain available for later
  curation. Switching albums replaces cached images for assets absent from the
  newly selected album as synchronization checkpoints or completion persist;
  shared assets can be reused. Individually imported photos are not auto-pruned.
- Manual safe cleanup additionally forces removal of non-current album JPEGs
  even below the target, while keeping the selected photos, current reel, and
  chosen album. Both manual actions now show distinct indeterminate linear
  progress for at least two seconds and update storage totals at completion.
- Two affected UI tests passed on each of iPhone 17 Pro Max and iPad (A16)
  Simulators. The first iPad run's one-second indicator disappeared before XCUI
  could query it; the final two-second version passed on both families. Exact
  commands and results are in `docs/TESTING.md`. Active time: approximately
  0.2 hours.
- Signed development build 1.0.1 (29) was installed over build 28 on both the
  paired iPhone and iPad without uninstalling or running cleanup. The iPhone
  launched and its process remained running. The iPad's first install attempt
  lost its device connection, but a retry succeeded and an independent query
  confirmed build 29. iPad launch was denied while the device was locked;
  launch and visual timing remain unverified there. Additional active time:
  approximately 0.2 hours. No TestFlight or App Store distribution occurred.

### Recent automatic-album cache — 2026-09-17

- Status: implemented and affected iPhone/iPad Simulator tests passed. Signed
  development build 1.0.1 (31) was installed over the earlier development
  builds on both paired devices; real album-switching and space recovery
  remain physical checks.
- The chosen album and two recently selected albums now share one cache and
  one soft 512 MiB image target. Shared assets reuse one downloaded copy.
  Automatic pruning removes oldest inactive downloads first, keeping current
  reel images. Choosing a fourth album drops the oldest membership and its
  unshared copies at the next sync commit. Manual `Free Up Unused Space`
  removes inactive and unused current-album downloads even below the target;
  individually picked photos remain until the confirmed full reset.
- Existing single-album records migrate into the recent-album index on the
  first switch. Saved reels are associated with their chosen album, and a new
  sync waits for the canceled sync to finish before using the shared store.
  The previous album's review list clears as soon as a different album is
  selected.
- The affected 47-test set passed on each iPhone 17 Pro Max and iPad (A16)
  Simulator. After the sync-serialization and review-list changes, all 27
  controller tests passed again on each family. One earlier iPhone wait timed
  out once and passed on immediate rerun; final runs have zero failures,
  skips, or result runtime warnings. Exact commands are in `docs/TESTING.md`.
- Both final physical installs and independent build-31 version queries
  succeeded. Launch on each device was denied because it was locked. An earlier
  iPad launch could not establish a CoreDevice XPC connection, and its first
  final version query returned no row before the retry succeeded. Neither
  device was reset or cleaned. Remaining device
  checks: unlock and launch, switch among several real albums and back,
  measure storage and cleanup, and verify any iCloud refetch. Active time:
  approximately 0.3 hours. No TestFlight or App Store distribution occurred.

### Adaptive album download target — 2026-09-18

- Status: implemented, affected tests passed on iPhone and iPad Simulators,
  and signed development build 1.0.1 (32) installed and launched on both
  paired devices over build 31. No cleanup or reset was run during installation.
- The shared album-image target is now 1 GiB when free device space plus
  current album-cache bytes is at least 3 GiB; otherwise it is 512 MiB.
  This combined headroom measure does not change merely because FrameWink
  adds or removes its own cached images. Unknown free space uses 512 MiB.
  The current reel stays protected; the existing 512 MiB minimum-free-space
  guard for downloads and manual `Free Up Unused Space` behavior remain.
- The affected set passed 54/54 tests on each iPhone 17 Pro Max and iPad
  (A16) Simulator, with no failures, skips, or result runtime warnings.
  Tests cover the policy boundary, tier stability, and actual controller
  pruning behavior at 600 MiB under low versus ample headroom. Exact commands
  and the SDK warning are in `docs/TESTING.md`.
- The iPad's first install lost its device connection; a read-only query
  confirmed build 31 remained, and retry succeeded. Independent installed-app
  queries confirmed build 32 on both devices. Both launch commands succeeded,
  and separate process queries found FrameWink running. Real album switching,
  cache hit rate, iCloud refetch, storage savings, and iOS 15 behavior still
  require device checks. Active time: approximately 0.2 hours. No TestFlight
  or App Store distribution occurred.

### Version 1.1 release preparation — 2026-09-18

- Status: in progress. App Store Connect now has a saved 1.1 draft with a
  four-item What's New bullet list, updated App Review instructions, and
  manual release selected. The old 1.0.1 Build 19 was detached; no 1.1 build
  is attached or submitted for review.
- The release branch sets the app marketing version and archive guard to 1.1.
  TestFlight test instructions and the privacy/support pages now describe
  `Free Up Unused Space` and `Delete All FrameWink Photos`. The public privacy
  and support changes will need publication before App Review submission.
- Local unsigned Release build, Release Analyze, archive guard, nine website
  source tests, website lint, TypeScript, and production website build passed.
  The full shared scheme passed 229 tests with five expected skips on iPhone
  and 230 tests with four expected skips on iPad, with no failures. Xcode timed
  out collecting extra Simulator diagnostics after each run. Xcode Cloud reports no
  available build minutes until September 18 at 8:51 PM Eastern. Its clean
  archive from the exact release commit, TestFlight device smoke, build
  attachment, and final submission review remain. Additional active
  preparation time so far: approximately 1.05 hours.
- A pre-merge storage review found that metadata orphan cleanup could remove
  an active album image download. It now leaves temporary album files alone;
  startup and manual maintenance remove abandoned partials older than 24
  hours. The affected storage tests pass 13/13 on each iPhone and iPad
  Simulator with no warnings; the iPad build-for-testing and Release Analyze
  actions pass after the change. Full-scheme results above precede this small
  fix, and hosted validation remains pending cloud minutes.

### Album preparation status and iPad screenshot refresh — 2026-09-21

- Status: album-state fix and iPad screenshot treatment are complete. Pull
  request #15 is open, and the screenshot-only Product Page Optimization test
  `iPad Bezel and Storage` was submitted to App Review on 2026-09-21.
- The reported status flash was reproducible from source: each provisional
  10- or 30-candidate reel ended curation by publishing `ready`, even while the
  album synchronizer continued. Provisional reels still become playable early,
  but now return to the current synchronization progress. Only the final full
  album curation publishes the finished `ready` state.
- The full 29-test automatic-album controller suite passes on both iPhone 17
  Pro Max and iPad (A16) Simulators. The deterministic screenshot flow also
  completed on the 13-inch iPad and iPhone landscape Simulators, including an
  iPad storage capture that asserts both cleanup choices are visible.
- A ten-image 2752 x 2064 iPad Product Page Optimization candidate now leads
  with wall and tabletop scenes. Those two images place existing licensed Apple
  iPad bezel derivatives containing actual FrameWink captures over newly
  generated room backgrounds. The other eight images use actual app screens,
  including the 1.1 storage controls. The source backgrounds, final JPEGs,
  deterministic generator, and contact sheet are retained in the repository.
- App Store Connect has one treatment with 50% traffic and the ten iPad images
  in their intended order. The existing iPhone gallery remains inherited from
  the original product page. Submission `27b8cebc-ffcd-48f4-8a74-10d05394f319`
  is awaiting App Review; the test has not started and no treatment has been
  applied to the default product page.
- Active implementation, capture, and review time: approximately 1.2 hours.
  Real PhotoKit behavior, the transition on a large physical album, App Store
  review acceptance, the later test result, and any live product-page
  application remain separate checks.

### Paused-frame stability and screenshot redesign — 2026-09-21

- Status: pause and checkpoint fixes are implemented and verified; the revised
  six-image iPad treatment is generated for review on pull request #15.
- Frame pause now holds the exact visible slide data while automatic album
  synchronization, analysis, and cache maintenance continue. The newest reel
  is applied once when playback resumes. Storage checkpoints can still prune
  excess cached files, but only the planned 10-photo and 30-photo checkpoints
  rebuild a provisional reel before the final curation.
- The submitted ten-image iPad treatment is being replaced because its first
  two room scenes made the iPad physically too large and the later images
  exposed too many settings details. New concept mocks use everyday furniture,
  lamps, books, and cups as scale references and shift the story to wall use,
  tabletop use, album choice, private curation, review, and simple playback.
  The final candidate uses a two-stage lifestyle workflow: image generation
  integrates the licensed device reference into an empty room, then the local
  generator restores the exact bundled Yellowstone Falls photo and adds the
  headline. Several wall candidates were evaluated; the selected result keeps
  the iPad smaller than the nearby lamp shade. Screenshots 3–6 use one close
  view of the accepted tabletop scene, with the same device geometry and exact
  native FrameWink screens for album choice, smart layouts, review, and private
  frame display. Album and review focus their native modal over a softened
  background so no underlying settings detail remains readable.
- The affected 47-test set passed on iPad (A16) and iPhone 17 Pro Max, iOS
  27.0 Simulators, with no failures, skips, or runtime warnings. Final
  screenshot generation is complete at 2752 x 2064 with six JPEGs and no
  alpha. Physical-device pause acceptance and App Store Connect replacement
  remain pending. Active time so far: approximately 1.4 hours.

### Locked seven-image iPad screenshot recovery — 2026-09-22

- Status: restored in an isolated recovery worktree. The two accepted
  lifestyle images retain their previous bytes. Five product cards use exact
  current Simulator captures, Apple's original 3000 x 2300 13-inch iPad Pro
  landscape bezel, and a consistent close-up warm-wall treatment.
- The album chooser now shows six distinct bundled sample covers. The final
  sequence is wall use, table use, full-frame photo, Mosaic, album choice,
  timing controls, and permission-free sample setup. All seven final files are
  2752 x 2064 JPEGs without alpha and are protected by a checksum lock.
- The focused iPad screenshot UI test passed and exported all eleven native
  scenes. The final set and contact sheet were also copied to the persistent
  Codex visualization folder so cleanup of a disposable worktree cannot make
  the review links blank again. Pull request #15 was not updated. Active
  recovery time: approximately 0.8 hours.

### Unified iPad and iPhone screenshot wall color — 2026-09-22

- Status: complete in the isolated screenshot recovery worktree. The shared
  detail-card wall was recalibrated from peach/orange to neutral warm beige.
  Representative clear-wall samples now measure approximately `#CFB8A2` on
  both the landscape iPad and portrait iPhone canvases.
- Both complete galleries were regenerated and visually reviewed. The room
  scenes, device geometry, exact app captures, typography, and restrained
  left-side sunlight remain unchanged. New checksum locks cover seven iPad and
  six iPhone final images. Pull request #15 remains unchanged.

### Version 1.2 release — 2026-09-22

- Status: complete. The owner confirmed version 1.2 was approved and released.
- The release input includes concise What's New copy, focused App Review notes,
  and updated TestFlight checks for paused playback during an automatic album
  refresh and stable preparation status. The approved checksum-locked iPad and
  iPhone galleries are the proposed replacement screenshots.
- The unsigned Release build, Release Analyze, archive guard, and affected
  47-test suites on both iPhone and iPad Simulators passed before the release.

### Xcode Cloud Build 29 stabilization — 2026-09-22

- Status: implemented and locally verified in an isolated worktree. A new
  exact-source Xcode Cloud run is still required before the fix can be called
  hosted-CI complete.
- Build 29 passed Analyze, then reported 222 of 237 tests passed, ten failed,
  and five skipped across eight iPhone and iPad destinations. Its main causes
  were compact-screen tests that assumed one swipe exposed storage controls,
  two-second controller waits on loaded runners, a source-switch race that
  exposed a real mixed UI state, screenshot-generation tests running on every
  cloud destination, and an `SKTestSession` Ask to Buy call that consumed the
  full ten-minute allowance on each runner.
- Switching from bundled samples to personal photos now recreates the
  slideshow presentation state. This keeps the visible photo in agreement
  with the `My Photos` status card before frame mode starts. Compact storage
  and hidden-photo tests scroll until their controls and results are actually
  reachable; duration tests wait for selection state before closing or
  checking the controls. Controller state waits allow five seconds.
- Marketing screenshot capture remains locally executable on its exact
  destinations and is skipped on Xcode Cloud. A dedicated checksum script
  validates the committed final images. The cloud-only Ask to Buy test is
  skipped because the Xcode 27 runner never returns from purchase; catalog,
  purchase, refund, restore, and simulated-error tests remain in the suite.
- The final focused set passed 7/7 on the iPhone SE (3rd generation) Simulator
  and 9/9 on iPad (A16), including both local iPad marketing captures. The
  unsigned generic iOS Release build, Release Analyze, and locked screenshot
  checksum verification passed. Xcode emitted only the existing StoreKitTest
  deprecation warning. Active investigation and repair time: approximately
  1.0 hour. A new cloud run, TestFlight processing, and physical-device
  acceptance remain separate gates.

### iPhone 18 Pro Max and iPhone Duo screenshot preparation — 2026-09-22

- Status: the six-image 6.9-inch iPhone gallery is regenerated and locked with
  Apple's official iPhone 18 Pro Max Black bezel. Apple's current bezel keeps
  the same 1470 x 3000 artwork size and exact 1320 x 2868 screen opening at
  +75,+66 as the previous frame, so the native app captures, card geometry,
  lifestyle scenes, and accepted 1320 x 2868 output size remain unchanged.
- Added a reproducible Xcode 27.1 iPhone Duo proof-source capture for four app
  states on the 1398 x 2034 outer display and 2007 x 2853 inner display. The
  script rejects a powered-off or blank display instead of saving misleading
  output. App Store Connect submission support is not yet available, so these
  remain separate design proofs.
- The Apple Design Resources license was accepted with owner authorization, and
  the standalone Duo bezel package remains outside the repository. Four exact
  outer-display app states were captured, validated at 1398 x 2034, and
  visually inspected. The first outer-display proof now uses the official Night
  Sky closed portrait bezel and the shared calibrated wall background.
- The owner installed Xcode's required system components. After resetting the
  crash-damaged test Simulator, Device Hub opened the Duo and rotated its inner
  screen to portrait. Four exact inner-display app states were captured and
  validated at 2007 x 2853. The complete proof now contains one outer card and
  three inner cards with exact app pixels inside Apple's official Night Sky
  bezels, plus a visually reviewed contact sheet. No scaled, blank, or generated
  app UI is used. Active implementation and verification time: approximately
  1.5 hours.
- Standalone review revisions are complete in the isolated worktree. The
  standard iPhone sequence now leads with lifestyle use, follows with the large
  product and album views, and moves the closer landscape lifestyle view to
  fourth. The controls card uses a full-screen bundled sail photo and copy that
  matches the visible timing interaction.
- Explicit `Fill` now honors the user's choice on compact screens; automatic
  layout keeps its existing crop-safety fallback. The Duo inner lead uses a
  genuine native two-photo stack instead of repeating the outer-display bird.
  The standard six-image gallery and four-image Duo proof are checksum locked.
- All 33 `FrameLayoutChooserTests` pass on both iPhone 17 Pro Max and iPad
  (A16) Simulators. The revised screenshots were visually reviewed at full size
  and as contact sheets. No commit or pull-request update was made. Additional
  review and verification time: approximately 0.5 hours.
- The inner Duo bezel's narrow left-side protrusions were removed with a
  deterministic alpha intersection after visual review found that they read as
  broken top and bottom edges at card scale. The official device silhouette,
  screen opening, and native app pixels remain intact.
- Final corner fitting now derives both outer and inner screen masks directly
  from the isolated transparent components in Apple's bezel artwork. This
  replaces the former 120- and 170-pixel corner estimates, removes the outer
  display's offset rear layer, and keeps native app pixels continuous beneath
  the bezel's antialiased inner edge.

### Local-only Simulator validation — 2026-09-22

- Status: complete. The owner chose local iPhone and iPad testing after Xcode
  Cloud Build 30 failed with five test failures after 33 minutes and consumed
  258 hosted build minutes across its test destinations. Its Analyze action
  succeeded.
- The saved Xcode Cloud Validation workflow now contains only its required
  Analyze action. The workflow description records that iPhone and iPad tests
  run locally before release.
- Added `scripts/test_local.sh` as the reproducible local gate. It runs the
  shared scheme on one current iPhone and one current iPad Simulator, skips the
  Xcode 27 StoreKit Ask to Buy call that can wait indefinitely, skips the
  marketing screenshot capture utility, and verifies the locked App Store
  screenshot set separately.
- The first complete iPad run exposed a test-only visibility assumption: the
  delete-progress row can be below the current Form viewport. The assertion now
  scrolls to the row, matching the existing cleanup-progress test. The focused
  regression passes on both device families.
- The merge-candidate iPhone run exposed another test-only transition race:
  the duration test could try to reopen controls before the dismissed sheet
  finished leaving. It now waits for sheet dismissal and control interactivity
  while retaining the one-tap selection assertion. Two consecutive runs pass
  on both iPhone and iPad.
- Final local results: 230 passed, zero failed, and four intentional
  environment-limited skips on iPhone 17 Pro Max; 230 passed, zero failed, and
  four intentional environment-limited skips on iPad (A16). Locked iPad,
  iPhone, and iPhone Duo screenshot verification passes. Xcode reports its
  existing StoreKitTest deprecation, transaction-listener test notices,
  SwiftUI hosting-view warning, and simulator metadata/debugger notices.
  These final complete results include the 800 MiB cache policy. Active
  implementation and verification time: approximately 1.1 hours.

### 800 MiB automatic-album cache target — 2026-09-22

- Status: complete and locally verified.
- The ample-storage automatic-album image target is reduced from 1 GiB to
  800 MiB so the representative 1.12 GB iOS Storage total can fall below the
  1 GB display boundary after sync pruning or manual cleanup.
- The constrained 512 MiB target, 3 GiB tier boundary, current-reel protection,
  three-recent-album policy, and explicit cleanup behavior remain unchanged.
  This is a soft automatic-album target; individually imported photos and other
  app data can still make total storage exceed 1 GB.
- The affected storage-policy, album-sync, and automatic-album controller set
  passed 45/45 on iPhone 17 Pro Max and 45/45 on iPad (A16), with zero failures,
  skips, or runtime warnings. Compilation emitted Apple's existing StoreKitTest
  deprecation warning; Xcode also logged its non-failing simulator metadata
  notice. Physical iOS Storage reporting after the next sync or manual cleanup
  remains an owner device check. Active implementation and verification time:
  approximately 0.2 hours.

### Larger Text setup layout — 2026-09-24

- Status: implementation and focused iPhone/iPad Simulator verification
  complete. The iPad setup explanation no longer collapses to one truncated
  line at AX3, and the preview caption now reserves the measured setup-card
  height instead of a fixed 250-point allowance.
- Accessibility text sizes use compact, vertically stacked setup actions. The
  setup title and status keep their full vertical size. On narrow iPhone
  screens, accessibility sizes use a scrollable setup overlay, the compact
  `Samples` badge, and omit the decorative visible preview caption; the photo
  remains exposed with its full accessibility description.
- New AX3 and AX5 UI regressions passed 2/2 on iPhone 17 Pro Max and 2/2 on
  iPad (A16). They verify complete setup text, card containment, iPad caption
  separation, and opening and closing the photo picker. Existing normal-size
  sample-caption and picker tests also passed 2/2 on each device family.
- Runtime inspection at AX3 and AX5 confirmed the complete iPad explanation,
  separated preview caption, and fully visible actions. At iPhone AX5, a
  runtime swipe exposed both complete actions in the scrollable card without
  text overlap. The only compiler warning was Apple's existing StoreKitTest
  deprecation. Active implementation and verification time: approximately
  0.7 hours.
- Remaining gate before publishing the Larger Text App Store label: repeat the
  complete common-task checklist at AX3 or larger on physical iPhone and iPad,
  including album selection, review, frame controls, settings, cleanup, and
  purchase/restore flows.

### Version 1.3 train repair — 2026-09-24

- Status: implementation and local release verification complete.
- Xcode Cloud Build 34 reached App Store validation with marketing version 1.2,
  but Apple rejected it because released version 1.2 is closed to new builds.
- The app target and fail-closed Xcode Cloud guard now use marketing version
  1.3. The automatic Internal TestFlight workflow runs for every `main` push
  and retains its `Jenny Media Internal` post-action.
- The unsigned Release build succeeds and reports `CFBundleShortVersionString`
  1.3, build 1, and bundle identifier `media.jenny.FrameWink`. The archive-mode
  release guard, property-list validation, shell syntax, and diff check pass.
- Remaining gate: merge the exact reviewed change and confirm Xcode Cloud
  accepts and distributes the resulting 1.3 build. Active implementation and
  verification time: approximately 0.2 hours.

### Compact Privacy & Data and Send Feedback — 2026-09-30

- Status: implementation and affected Simulator verification complete. Native
  Mail composer and physical accessibility acceptance remain open.
- Implemented the owner-approved minimal revision: small privacy header,
  concise summary, inline Learn more, short storage-action explanations, and
  small native action icons. Storage tasks, progress, source preservation, and
  the full deletion warning retain their behavior.
- Added Send Feedback to the existing More menu for free and paid users. Mail
  gets an editable basic app/device-context draft with no automatic attachments.
  An unavailable Mail account or failed compose result offers Copy Email.
- Updated local privacy-policy sources for voluntary support email. Public
  website publication is a separate follow-up; no deployment is performed.
- Verification: 74 selected unit tests and eight selected UI tests pass on each
  iPhone 17 Pro Max and iPad (A16). The four privacy/storage checks pass again
  with the final scroll helper. Compact iPhone SE summary, feedback fallback,
  and largest-text checks have passing evidence. Unsigned Release build,
  website's nine existing tests, ESLint, and diff whitespace check pass; exact
  commands, intermediate failures, and result bundles are in `docs/TESTING.md`.
- Test-only scroll corrections account for native sheet/menu clipping at large
  text sizes; cleanup and deletion implementations match the pre-task snapshot.
  Existing uncommitted storage and website artwork is preserved.
- Active implementation/verification time: approximately 0.6 hours, excluding
  unattended test execution and a stalled Xcode diagnostics collector. Remaining
  risks: configured Mail send/save/cancel/failure and delivery, physical
  VoiceOver, and iOS/iPadOS 15 runtime acceptance. Earlier real-photo and
  mounted-display gates remain open.
- Owner-requested installation: signed Debug 1.0.1 (1) installed and launched
  on Yihong iPhone 18 Pro Max, iOS 27.2, on 2026-09-30. Installed app record and
  running process confirmed. Xcode updated the existing development profile to
  include the new phone; project signing settings and identifiers are unchanged.
  Additional active setup/installation time: approximately 0.1 hours. This
  confirms installation and launch; the manual acceptance gates above remain.

### Version 1.4 submission — 2026-09-30

- Status: submission complete. **iOS 1.4 (Build 39) is Waiting for Review**.
  Submitted September 30, 2026 at 9:03 PM EDT; submission ID
  `967a327e-5e1a-4881-9d53-84c403c55570`. Manual release after approval is
  retained, so this operation does not publish 1.4 publicly.
- The owner confirmed the installed changes work and explicitly authorized
  commit, push, and App Review submission. Code commit `f2c143a` and release
  record `459d1bf` are published on `main`; the submitted Build 39 comes from
  the latter. Only three documentation files differ between those commits;
  app code, project, and release guard match the tested implementation.
- The full iPhone and iPad gates each passed 237 tests, zero failures, and four
  existing environment-limited skips. Release analysis, archive guard, website
  tests and lint, and locked screenshot verification pass. Exact commands and
  warning boundaries are recorded in `docs/TESTING.md`.
- Cloud Validation Build 40 and Archive Build 39 succeeded with zero errors,
  analysis issues, or warnings. Build 39's internal TestFlight post-action
  succeeded, and the processed 1.4 build was selected and saved in App Store
  Connect before final submission.
- Version and review fields were rechecked after the owner restored sign-in.
  Six iPhone and seven iPad screenshots, promotional text, listing copy,
  release notes, review instructions, and review contact are present. Existing
  privacy/accessibility disclosures, approved Lifetime purchase, rating, and
  disabled Mac/Vision Pro distribution are retained.
- Production privacy deployment `dpl_3owFCGm1c41FyYrmVmJ3TZH6szw7` is Ready
  for the implementation source. The public policy includes the September 30
  date and voluntary Send Feedback explanation.
- The original dirty checkout and unrelated artwork remain preserved.
  Snapshot verification found no unexpected changes.
- Active integration/release execution time: approximately 0.7 hours, excluding
  unattended tests, Cloud execution, and authentication waiting. Historical
  real-device gates remain documented in `docs/TESTING.md`; the owner's
  installed-app acceptance does not establish every one of them. Remaining
  release step: App Review approval followed by an owner-authorized manual
  public release.

### FrameWink website and Jenny Media apps update — 2026-09-30

- Status: complete. All three website updates are published and verified,
  and approved source changes are pushed to main in both repositories.
- Add a quiet footer link to the Jenny Media apps directory, with wrapping for
  narrower layouts, and one support sentence for More → Send Feedback in
  version 1.4 or later, including the Copy Email fallback.
- Replace the Jenny Media apps card's intrinsically cropped bird screenshot
  with the existing complete bird-and-sailboat iPad capture. The gallery opens
  with the existing clean single-photo iPad capture; captions remain accurate
  in all three languages. Retain the superseded asset for rollback.
- Prepared Jenny Media changes in isolated checkouts and preserved the
  original dirty FrameWink checkout. This update changes website sources and
  assets only; the existing live Expense Map copy is retained.
- Validation: FrameWink website passes all 9 tests, ESLint, and the production
  build; Jenny Media passes all 137 tests, production build, media manifest
  checks, and Chromium/WebKit Apps checks. Browser checks at 900, 768, 390,
  and 320 px confirm reachable 44 px footer links with no horizontal overflow.
  Existing screenshots are copied unchanged and retain matching SHA-256.
- Production: FrameWink deployment `dpl_C63rRbFBNoF9KqQvqJ6xrtF4a8w2`
  is Ready for `023eb10` on main. Jenny Media deployment
  `dpl_EGnRhBEWizawLfVrky6vybBFDsav` is Ready and serves the new previews
  in every language while retaining the current live Expense Map copy.
- Jenny Media source commit `9606689` was prepared on the isolated
  `codex/framewink-site-media` branch. Its exact screenshot changes are applied
  as `9486685` atop existing commit `f3d46e7`, preserving the live Expense Map
  copy and its deployment ignore rules.
- After automatic approval review rejected the screenshot-only main push
  because it could restore older Expense Map copy, the owner explicitly
  approved pushing all proposed changes. Main is verified at
  `94866857e85a8a284e795c3f1fed944c45ee853b`; the original Jenny Media main
  checkout was fast-forwarded and is clean at that same commit.
- The resulting Git production deployment
  `dpl_7vQiXhAxXHNgNMy994RfCUNBvRJF` is Ready for `9486685` and supersedes
  the matching CLI publication. No source integration or approval remains.
- Additional main integration and verification time: approximately 0.1 hours.
- Active implementation/verification time: approximately 0.5 hours, excluding
  unattended upload and remote build waiting.
- Known risk: FrameWink 1.4 is awaiting App Review; support instructions are
  explicitly labelled version 1.4 or later. No new device behavior is involved.

### Native iPhone Duo support — 2026-10-01

- Status: implemented on isolated `codex/iphone-duo-native`; release acceptance
  remains pending physical Duo checks. The owner approved temporarily skipping
  the unresolved automated Duo rotation case on 2026-10-01.
- Audit: existing universal/resizable app runs with iOS 27.1, but its custom
  slideshow spans an active fold and its foreground overlays ignore safe areas.
- Follow Apple's Preparing your app for iPhone Duo guide: local geometry,
  reserved division regions, standard navigation and semantic icon/title bar
  actions, and iOS 27.1 SDK builds. Keep iOS/iPadOS 15 as the minimum.
- Keep photos above/left of an active fold and controls below/right; preserve
  photo anchors, pause, timing, and history through the existing playback seam.
  No new settings or separate Duo mode.
- Verify Duo open, closed, folded, rotated, and Split View alongside ordinary
  iPhone and iPad. Physical Duo display transitions/accessibility remain a
  separate real-device acceptance gate. No new release is submitted.
- Added deterministic fold/safe-area tests and a Duo destination in the local
  regression matrix. Debug and Release Analyze pass; all 56 focused Duo tests
  pass. Ordinary iPhone/iPad full suites each passed 243 tests. Final UI reruns
  exposed a four-second auto-hide race in the duration persistence test; it now
  pauses playback while measuring persistence. Final targeted free/paid
  duration checks passed on iPhone, iPad, and Duo; direct Exit passed on iPad.
  All eight affected Duo geometry/privacy/review UI cases passed. Detailed
  results and remaining checks are tracked in `docs/TESTING.md`.
- Known risk: this Xcode 27.1 beta does not resize Duo in response to XCTest
  orientation changes; Device Hub controls work. The local matrix temporarily
  excludes only `testPersonalFrameRotatesAndSwipeAdvancesToTheNextPhoto` from
  the Duo suite. Its source/assertions and ordinary iPhone/iPad execution remain
  intact; all other Duo tests remain enabled. Restore the exclusion after
  reliable automated display rotation is verified. Cloud workflows need an
  iOS 27.1 SDK or newer before release.
- Follow-up authorized on 2026-10-01: full three-family regression run with
  the approved Duo-only rotation exclusion, signed development install on
  iPhone 18 Pro Max, isolated pull request, then internal TestFlight preparation
  after compatible cloud validation. Final ordinary iPhone/iPad suites each
  passed 243 tests, with zero failures and four physical-library skips. The
  first full Duo follow-up was 239 passed / 3 failed / 4 skipped: three remaining
  viewport gestures targeted the application instead of its active window.
  All three corrected cases passed on all three families with assertions intact.
  The complete Duo recovery passed 242 tests / zero failures / four physical-
  library skips; locked screenshots are unchanged. App source is identical
  across these follow-up runs. Cloud validation and physical Duo acceptance
  remain pending; no new review submission.
- Signed development build installed over the existing app on Yihong iPhone
  18 Pro Max (iOS 27.2) and launched successfully. Local version 1.4 (1) is
  development installation evidence, not a TestFlight archive or human acceptance.
- Website rechecked live: complete bird preview, feedback instructions, and
  Jenny Media Apps footer link are already deployed. Public Duo copy waits for
  an available app version. No website source change is needed for this candidate.
- Active implementation and verification time: approximately 3.0 hours,
  excluding unattended test runs. Cloud workflow inspection currently needs
  renewed App Store Connect sign-in; no new review submission.

### Merged local-work cleanup — 2026-10-22

- Status: local housekeeping complete. The 22 modified tracked files were
  restored to this branch's committed state after their app changes were traced
  to current or superseded `origin/main` implementations. Five already-merged
  untracked Swift source/test files were moved into the recovery folder.
- All 42 original modified/untracked files are retained in a ZIP and extracted
  recovery copies outside this repository. ZIP CRCs and every file's SHA-256
  were verified before cleanup. Historical documentation wording that differs
  from main is also retained separately in `preserved-local-notes.md`.
- Recovery archive, inventory, original binary patch, per-file hashes, original
  source copies, and final untracked list are under
  `/Users/yihong/.codex/visualizations/2026/10/22/01a1648c-0d13-72c1-b750-c5486619ae93/FrameWink-local-cleanup/`.
- All 15 untracked website/design artwork files remain in place and match their
  original hashes. No artwork, ignored file, branch, or commit was removed.
  HEAD remains `f00f379` on `codex/fix-restore-and-duration`; this older branch
  is not the current release baseline. Use current `main` for release work.
- Verification: the tracked worktree matched HEAD before this record was added;
  only this cleanup record is now a tracked change. The staged diff, branch
  heads, and remote-tracking refs remain unchanged. `git diff --check` and
  archive/extraction/hash checks pass. No app build, test, device, upload, or
  release action was performed for this file-only cleanup; normal release
  validation and the existing physical acceptance checks remain required.
- Active cleanup/verification estimate: approximately 0.3 hours. The recovery
  folder and retained artwork still require owner review before any later
  removal; neither is needed to build the current native app.

### Image 08 preservation and artwork cleanup — 2026-10-22

- Status: owner-approved cleanup complete. Preserved image 08's original
  1672 x 941 PNG byte-for-byte under `Design/Website/RoomBackground/`, with a
  README and machine-readable provenance. The record identifies the original
  generated output/session, observed timestamps, source/derivative hashes, and
  the unavailable exact prompt. The existing `hero-room-v2.webp` derivative is
  retained unchanged and included with this cleanup.
- Removed exactly the other 14 untracked images from the reviewed contact
  sheet. Each matched both the ZIP recovery copy and extracted snapshot before
  removal. The external recovery archive, original files, and numbered contact
  sheet remain available in the recovery folder recorded above; the exact
  removed-path list is in `owner-approved-image-cleanup.json` there.
- Verification: PNG signature/dimensions and original/derivative SHA-256 checks
  pass. All 14 approved removal paths are absent. Only the preserved artwork,
  provenance/README, and this plan are included in the cleanup commit;
  `git diff --check` and staged-diff inspection pass. No native app, test,
  project, signing, or purchase configuration is changed. Simulator/device
  builds and tests were not rerun for this design-asset housekeeping task.
- Active preservation/cleanup estimate: approximately 0.15 hours. The existing
  native release and physical-device acceptance gates remain open. This commit
  is local on the older cleanup branch; use current main for release work.

## Timebox rule

At 32 active hours, Milestones 0–5 should be complete. Use the remaining eight
hours only for hardening and release. Move incomplete optional behavior to the
backlog rather than extending the MVP.


### Native Duo screenshots and website preview — 2026-10-01

- Status: capture archive, licensed official-bezel composites, and website
  implementation are complete. Native app release acceptance remains pending.
- Accepted Apple Design Resources license LYL142 (June 21, 2023) with the
  owner's explicit authorization. Verified the existing DMG's Apple download
  provenance and hash. The original package and standalone artwork stay outside
  Git; all website composites preserve the complete supplied device artwork.
- Saved two fresh 2853 x 2007 native inner-display PNGs, a retained Book/Larger
  Text QA capture, capture hashes and artwork provenance under
  `Design/Website/iPhone-Duo/`. Added capture and compositing scripts. Only the
  actual app pixels are inserted into Apple's exact 2853 x 2007 screen opening
  at +120,+120 in its 3093 x 2247 Inner Open Landscape bezel.
- Kept the addition small: one upcoming Duo section on the FrameWink website
  and one extra slide in Jenny Apps' existing FrameWink gallery, localized into
  English, Traditional Chinese, and Simplified Chinese. The existing iPad lead
  and complete bird photograph remain unchanged.
- Published the website-only change from an isolated temporary checkout using
  `0c1ffa4`; its five paths are all under `website/`, and no native app code was
  included. Jenny Apps' source/asset update is `9cf00e2`. The native capture
  archive was pushed as `b5c01d4` on the existing draft PR #20 branch.
- Validation: Duo Debug screenshot build succeeded; FrameWink website 9/9
  tests, lint, and production build passed; Jenny Apps 137/137 tests, production
  build, Chromium desktop and WebKit mobile checks passed. Browser inspection
  confirmed the final image/caption, gallery navigation, and no horizontal
  overflow at desktop/phone sizes. The FrameWink image was also checked at
  320-pixel width. All locked App Store gallery checksums remain unchanged.
- Known gaps: Device Hub pose controls repeatedly timed out or exposed controls
  without actionable frames. Blank closed-display captures were rejected;
  fresh closed/Tabletop marketing captures remain pending. Apple supplies open
  and closed artwork, with no Book/Tabletop bezel in this package. Existing
  physical Duo and Xcode Cloud validation gates remain unchanged. The public
  copy says upcoming preview rather than claiming available native support.
- Additional active implementation and verification time: approximately
  1.0 hour, including Device Hub recovery and website checks.
- Live production verification completed October 1, 2026, at 18:15 UTC:
  `https://frame.jenny.media/#iphone-duo` shows the loaded, complete official
  bezel with an upcoming-update caption and no horizontal overflow;
  `https://jenny.media/apps/#framewink` shows the same full device as
  screenshot 4 of 4 with working gallery navigation. Both Vercel
  deployments succeeded. Final proof images are retained in the testing
  directory documented below.
- The website-only main commit also triggered the existing Apple
  Validation and Internal TestFlight workflows; both reported success.
  These runs contain the existing main app code, not the native Duo
  candidate in draft PR #20, so they do not satisfy its cloud gates.


## Website layout audit — 2026-10-01

- Status: full homepage and linked-page UI audit completed; fixes validated
  locally and merged as PR #21 (`2eb2e81`). Vercel production publication and
  the served caption-spacing CSS were verified on October 1, 2026.
  Native Duo PR #20 and app release gates are unchanged.
- Audited all ten homepage sections, shared navigation/footer, Privacy,
  Support, and Terms. Confirmed the owner's crowded hero caption and found
  an iPhone text/image collision at 901 px, step-card overflow at 561 px,
  tight pairing captions, small supporting text, and document headings that
  clipped at 320 px.
- Placed image/caption pairs in normal flow with 20–24 px gaps, retained the
  actual screenshot aspect ratio, removed redundant fixed mobile spacing,
  relaxed image/text grid minimums, stacked narrow cards sooner, and improved
  small supporting text and mobile document headings. Section order, public
  copy, device artwork, and app sources remain unchanged.
- Verification: 18 homepage widths from 320 to 1920 px, including both sides
  of layout breakpoints, passed overflow and caption-gap checks. No measured
  text/image collisions or clipped text remain. The corrected linked pages
  passed 320/390 px checks. All FAQ answers, keyboard focus, skip-link
  activation, existing 44 px links, and sampled text contrast passed.
  `npm test` passed 9 tests; `npm run lint` and `npm run build` passed, with
  no browser errors or build warnings found.
- Report and committed proof: `website/reports/2026-10-01-layout-audit.md`.
  Additional local logs: `/private/tmp/framewink-website-audit-20261001/`.
- Active audit/implementation time: approximately 0.5 hours. Known limits:
  responsive browser measurements used Chrome; physical iPhone Safari zoom,
  larger text, and VoiceOver acceptance still require a manual check. No
  iOS code changed, so native app regression gates were not repeated.


## Website appearance toggle — 2026-10-01

- Status: implementation and local verification complete on
  `codex/website-theme-toggle`, based on the merged website spacing audit
  (`2eb2e81`). Owner-approved PR #22 merged as `1455af0` on October 1,
  2026; Vercel production and live header/footer controls are verified.
- Owner requested one button at the top right. Added a 44 px native sun/moon
  button to the shared header, with theme-specific accessible action labels,
  keyboard focus, and responsive spacing. No theme menu or extra setting.
- First visit follows device appearance; explicit light/dark choice stays in
  local browser storage. Initialization runs before the body paints, with
  cross-tab synchronization, live device appearance changes until a choice is
  made, and a working session fallback when storage is unavailable.
- Added dark colors for every public route, cards, captions, links, and footer.
  Native app sources, dependencies, and the separate Duo release are unchanged.
- Verification: `npm test` passed all 23 tests on Node 24.19.0;
  `npm run lint` and `npm run build` passed without warnings. Chrome checked
  both themes at nine widths from 320 to 1440 px, with a 44 px toggle, no
  horizontal overflow/header collision, and no sampled contrast failures.
  Privacy, Support, and Terms passed dark-theme checks at 320/768/1440 px
  and light-theme checks at 1440 px. Enter/Space, focus visibility, navigation,
  reload persistence, cross-tab sync, and open FAQ contrast passed. Browser
  console errors/warnings were absent. Browser theme-color stays singular
  through hydration and navigation. Built HTML initializes appearance before
  the body. First-visit system combinations and denied-storage fallback have
  unit coverage. Report: `website/reports/2026-10-01-theme-toggle.md`.
- Active implementation/verification time: approximately 0.4 hours.
  Manual iPhone Safari and VoiceOver acceptance still require a physical check.
  No iOS source changed, so native app regression gates were not repeated.

### System appearance reset — 2026-10-01

- Owner approved adding a quiet “Use system appearance” action in the footer,
  matching the Puzzle website pattern while retaining the single header toggle.
- Clears the saved light/dark override, immediately applies current device
  appearance, and resumes reacting to device changes. Clearing synchronizes
  across tabs; denied storage keeps an in-memory automatic mode for this visit.
- Verification: all 26 website tests, lint, and production build passed on
  Node 24.19.0. Chrome verified click/Enter/Space, focus visibility, reset across
  both tabs, persistence after reload, and the action on all four public pages.
  Both themes passed footer geometry checks at 320/390/768/900/901/1024/1440 px,
  with a 44 px control, no overlap/overflow, and no console errors/warnings.
  Unit tests cover both device appearances, subsequent device changes, saved
  choice removal, and denied-storage fallback. Owner reviewed and approved
  PR #22; its production merge and served controls are verified.
- Added active implementation/verification time: approximately 0.15 hours.
  No iOS source or native Duo release change.


## PR #20 cloud and 1.5 preparation follow-up — 2026-10-01

- Owner requested merging website PR #22 and continuing native Duo PR #20.
  PR #22 merged as `1455af0`; Vercel deployed it successfully. Integrated main
  into the isolated Duo branch as `fa6c26d`, preserving both documentation
  records in the only merge conflict. Native source and tests were unchanged.
- App Store Connect is signed in. Version 1.4 / Build 39 now shows Ready for
  Distribution. Set the next native candidate to 1.5 in Debug, Release, and the
  release guard; prepared draft What's New and App Review notes. No new App
  Review submission or public Duo release is performed.
- Saved both cloud workflows with explicit Xcode 27.2 beta 2 (27B5028f), the
  currently available compatible SDK. Validation keeps required Analyze only,
  with automatic main builds and a manual start scoped to the Duo branch.
  Internal TestFlight retains its existing main trigger, manual starts, clean
  archive, and Jenny Media Internal post-action. Beta candidate acceptance and
  release-toolchain App Review eligibility remain separate.
- Validation Build 55 passed Analyze on `fa6c26d`; Build 56 then passed on the
  exact 1.5 candidate `088b17c`. Internal TestFlight Build 57 was started on
  that same commit after Validation succeeded. Both Archive and internal
  distribution succeeded; processed version 1.5 / Build 57 is assigned to
  Jenny Media Internal (one existing tester), and saved What to Test matches
  the repository file.
- Fresh focused tests on `fa6c26d` passed 56 each on iPhone, iPad, and Duo, with
  zero failures/skips/runtime warnings. All three subsequent 1.5 builds passed
  and embedded 1.5; archive guard and all locked screenshot checks passed.
  SDK StoreKitTest deprecation and beta build-number diagnostics remain known warnings. Details and commands are recorded in docs/TESTING.md.
- Apple upload errors 90062 and 90186 confirm main Build 53 was rejected because
  version 1.4 is approved and its pre-release train is closed. The 1.5 bump
  addresses this verified upload restriction.
- Status: synchronized PR and internal 1.5 candidate are ready for owner review.
  PR #20 remains unmerged, and no new App Review submission is made. Physical
  Duo acceptance and an Apple-accepted App Review toolchain remain pending.
- Active follow-up time: approximately 0.6 hours, excluding unattended tests
  and cloud waiting. No milestone is marked complete by this internal build.

## Stable version 1.5 staged release — 2026-10-01

- Owner authorized merging PR #20 and releasing version 1.5 with the stable
  toolchain, followed by native Duo in a later compatible-toolchain release.
- Added SDK-specific `FRAMEWINK_NATIVE_DUO` compilation conditions for SDK
  27.1/27.2. Stable SDK 27.0 excludes reserved-region calls and retains the
  ordinary viewport; compatible builds retain native fold geometry.
- Local script now defaults to stable Xcode and tests iPhone/iPad; explicit
  compatible SDK builds also test Duo with the existing rotation exception.
  Release guard validates SDK/flag compatibility and existing release identity.
- Prepared ordinary iPhone/iPad What's New, App Review notes, and TestFlight
  notes; locked screenshots and upcoming Duo website claims remain applicable.
- Verification passed: 243 tests on each stable iPhone/iPad family, zero
  failures, four existing physical-library skips each; 56 native Duo focused
  cases passed. Both Release build/Analyze paths, both archive guards, SDK/flag
  and binary-symbol checks, and locked screenshots pass. Known SwiftUI and
  test-only StoreKit warnings are recorded in docs/TESTING.md.
- Stable Cloud Analyze Build 59 and signed Archive/TestFlight Build 60 pass on
  `13d3dcb`. Processed 1.5 (60) belongs to Jenny Media Internal; tester notes
  match the source. PR #20 merged as `91dfde2`, with the identical complete tree.
- All applicable ASC version fields and inherited listing controls are saved
  and read-back verified. Submitted version 1.5 / Build 60 on October 1 at
  approximately 7:55 PM EDT. ASC confirms `1 Item Submitted` and `Waiting for
  Review`, submission `cebb6971-3ba3-48da-9a00-f90bdc41b928`. Manual release
  after approval and existing rating are retained; public publication is pending.
- Active time estimate: approximately 0.75 hours, excluding unattended waiting. Physical-device Mail, PhotoKit,
  StoreKit, long-running, brightness, and Guided Access checks remain separate.
  Native Duo is intentionally deferred; no public Duo acceptance is claimed.

## Native Duo version 1.6 release preparation — 2026-10-06

- Status: in progress, authorized by the owner. Reuse the clean managed release
  checkout on `codex/iphone-duo-1.6`; preserve unrelated dirty primary work.
- Apple now accepts Duo submissions. Local Xcode 27.1 RC (27A9275), SDK 27.1,
  enables the retained native geometry in Release. Version 1.5 is currently
  Ready for Distribution in App Store Connect.
- Prepared 1.6 version/review/tester notes and archive guard; no new mode,
  permission, purchase, dependency, or production identity change.
- Remaining: RC regression on iPhone/iPad/Duo, original rotation-case retry,
  Simulator pose and fresh capture checks, exact-source Cloud Analyze/archive,
  processed TestFlight/listing read-back, and App Review status.
- Use Computer Use for the owner's Chrome session. Reauthentication succeeded.
  Concurrent Computer Use changed Chrome to another app's release editor;
  requested permission for a dedicated Chrome browser tab or a pause of other
  Computer Use sessions before making any App Store changes.
- RC unsigned Release build/Analyze, native reserved-region symbol, version
  1.6 / SDK 24A94232, archive guard, old-SDK rejection, shell syntax, diff check,
  and all locked galleries pass. Original Duo rotation retry fails at line 423
  (landscape request does not resize the window); keep the approved exception.
- First full-gate attempt exited 73 with an incomplete result bundle when the
  disk was full. Removed only this task's disposable rotation build cache and
  interrupted QA Simulator; 7.8 GiB is free. Restart with one Simulator worker,
  preserving original logs and rotation result evidence.
- Computer Use also requires a manual Mac unlock; requested it from the owner.
  Native capture rejected a completely black display; reset only the disposable
  Duo QA device after its post-low-space Data Migration Failed boot.
- Keep approved screenshot hashes and upcoming website labels until the native
  release is public. Physical Duo, Mail, PhotoKit, StoreKit, thermal, Guided
  Access, and long-running hardware acceptance remain separate.
- Active-time estimate so far: approximately 0.4 hours, excluding unattended
  test/build waiting. No release gate is marked complete prematurely.

### RC validation and listing checkpoint — 2026-10-06

- Draft PR #23 is pushed at `13c077e`; primary checkout remains untouched.
  Required Cloud Analyze Build 65 succeeded on that exact commit. Both Cloud
  workflows now use explicit Xcode 27.1 RC (27A9275), clean builds, and the
  compatible fixed macOS 27.2 beta 2 host (26B5091g). Validation manual scope
  includes `codex/iphone-duo-1.6`.
- Created ASC version 1.6. Saved and reloaded native release/review notes and
  the existing promotional text. Description, keywords, URLs, copyright,
  review contact presence, no sign-in, manual release, and existing rating
  read back correctly. Six inherited iPhone and seven iPad images remain.
  Published privacy is Data Not Collected. One authentic 1398x2034 RC outer
  screenshot processed in the Duo gallery; original PNG and hashes are saved.
- Full iPhone retry: 241 passed, 2 failed, 4 physical-library skips. Both
  failures were timeouts and both passed unchanged in an isolated retry.
  Preserve both reports; no fully passing matrix is claimed. The script stopped
  before iPad/Duo. Further local verification remains required.
- Mac unlock/authentication resolved. Computer Use repeatedly times out reading
  Device Hub; requested manual Open landscape on `FrameWinkRC16DuoQA`. Disk
  space fell again to 270 MiB, then zero during concurrent release work. Removed
  only this task's disposable DerivedData, retaining result bundles, logs,
  release product, and capture evidence. Requested at least 5 GiB free.
- Remaining: iPhone timing confirmation, iPad/Duo regression, native pose/inner
  captures, bezel website refresh, final IAP/platform audit, signed archive and
  processed TestFlight, merge, and App Review. Version 1.6 remains a draft.
  Keep the approved Duo rotation exception and separate hardware acceptance.
- Additional active time approximately 0.5 hours, total approximately 0.9 hours
  excluding unattended waiting. No milestone is marked complete.

### Space-ready RC validation and gallery revision — 2026-10-06

- Owner cleanup restored approximately 95 GiB free. Restarted the unchanged
  sequential iPhone/iPad/Duo matrix under `FullGateSpaceReady`; iPhone now
  passes 243 tests with zero failures and four existing physical-library skips.
  iPad and Duo remain in progress; previous timeout/disk reports are retained.
- Computer Use recovered long enough to verify Closed/Open, Book/Tabletop,
  open-display rotation, paused personal reel photo continuity, and largest
  text duration-panel scrolling with a reachable Close action. Outer rotation
  did not immediately update captured dimensions; scene relaunch yielded the
  verified 1398x2034 portrait capture. Keep the approved Duo XCTest exception.
- Refreshed two native website sources and official-bezel compositions from
  SDK/runtime 24A94232. Website tests 26/26, lint, and production build pass.
  All locked iPhone/iPad/older Duo gallery hashes remain unchanged.
- Owner requested headlines and official Duo bezels for App Store images.
  Prepared four matching warm-layout cards with intact licensed Apple artwork
  and authentic RC app pixels; raw captures remain separate source evidence.
  The compact bird image retains the full head/beak. Removed the superseded
  three plain images from only the 1.6 Duo gallery; revised upload is pending
  a new manual Mac unlock after the screen locked again.
- Fresh ASC audit: free app (US $0.00), approved non-consumable Lifetime
  `media.jenny.FrameWink.wallmode` (US $4.99), Family Sharing enabled, all
  regions selected, and Apple-silicon Mac/Vision Pro distribution disabled.
  Cloud Analyze 65 has no issues. Signed archive/build attachment, final
  submission read-back, and public release remain distinct pending gates.
- Additional active time approximately 0.6 hours, total approximately 1.5 hours
  excluding unattended waits. Continue final matrix, gallery upload, scoped
  commit/merge, exact-source signed Cloud archive, and App Review submission.

### Resumed release and persisted evidence — 2026-10-06

- The Mac is unlocked. Uploaded all four revised Duo cards in ascending order;
  processing completed and a page reload preserved all four names and previews.
  The six inherited iPhone images remain unchanged. Saved gallery proof outside
  temporary storage. All 15 source/final hashes, final native JPEG dimensions,
  generator syntax, locked galleries, and diff whitespace checks pass.
- On resume, the earlier test process and `/private/tmp/framewink-1.6-rc-20261006`
  result root are absent. Do not infer how the unfinished iPad/Duo run ended.
  Keep the historical observed iPhone pass, but rerun the full unchanged matrix
  with result bundles under the task visualization folder rather than `/tmp`.
  Approximately 127 GiB is free; no further cleanup was performed.
- App/test/project/CI source still matches Cloud Analyze 65's validated source.
  Release remains in progress; merge, signed archive, processed build, final
  listing audit, and App Review submission remain pending.
- Additional active time approximately 0.2 hours, total approximately 1.7 hours,
  excluding unattended regression waiting. Preserve unrelated primary changes.


### Duo screenshot design review v2 — 2026-10-06

- Owner paused release work, then authorized two local screenshot previews
  following the live normal-iPhone gallery's style. Release regression,
  merge, upload, and submission were not resumed by this preview task.
- Prepared an open-Duo tabletop card and a closed-display controls card, with
  the same warm room/wall treatment, concise headlines, and approximately
  7.4%-of-card-width headline sizing as the normal iPhone artwork.
- Used built-in imagegen only to remove the old phone and prepare an empty
  tabletop room. Composed complete original Apple Night Sky artwork with exact
  native RC app pixels afterward; no generated hardware or UI. Reused the
  owner's license-acceptance authorization. Original opaque hardware pixels
  have zero difference before uniform scaling.
- Captured the closed controls screen in a separate fixture-only Duo Simulator
  (`2B3F69CF-65A1-4D7A-8056-20FC38DEE95D`) using the previously validated
  version 1.6 Debug app / SDK 24A94232. Existing release and other tasks'
  simulators were not modified. Shared Device Hub inspection was blocked by
  automatic approval review; the isolated Simulator capture completed safely.
- Saved two native-dimension opaque sRGB JPEGs, originals, generator, full
  imagegen prompt, hashes, and an equal-card-width iPhone comparison under
  `/Users/yihong/.codex/visualizations/2026/09/30/01a0f3f2-685b-73f3-83ce-0a47a7b7b720/FrameWink-Duo-Design-Review-v2/`.
- Verification: render script exit 0, shell syntax and diff checks pass, all
  locked iPhone/iPad/older Duo galleries and all 15 existing 1.6 source/final
  hashes unchanged. No app/test source change; paused app regression and
  physical Duo acceptance remain separate. Await owner visual review before
  preparing the remaining gallery or replacing uploaded assets.
- Additional active time approximately 0.4 hours, excluding unattended waits.
  Review previews are prepared; the release milestone remains incomplete.

### Duo screenshot design review v3 — 2026-10-06

- Owner approved reducing the oversized first tabletop Duo and completing the
  six-card gallery. Reduced the open lifestyle device width from 1070 to 750
  pixels (29.91%) and resized its walnut stand. Added a matching closed-phone
  room scene with a narrower stand and the whole bird head/beak visible.
- Completed all six cards: open tabletop, native two-photo open frame, album
  selection, closed tabletop, closed-display timing controls, and clearly
  labeled bundled sample setup. All use concise headlines, warm backgrounds,
  and complete original Apple Night Sky hardware artwork. Existing authentic
  version 1.6 RC captures were reused; no hardware/UI generation or new capture.
- Used built-in imagegen only for the two room/stand edits, followed by exact
  screen-opening composition and uniform device scaling. Saved six native-size
  opaque sRGB JPEGs, raw sources, composed device derivatives, full prompts,
  reproducible renderer, validation report, hashes, contact sheets, and a
  tabletop before/after comparison under
  `/Users/yihong/.codex/visualizations/2026/09/30/01a0f3f2-685b-73f3-83ce-0a47a7b7b720/FrameWink-Duo-Design-Review-v3/`.
- Verification: `bash -n render-gallery.sh` and `bash render-gallery.sh` pass;
  `python3 verify-gallery.py` checks six JPEG dimensions/opacity/color/metadata,
  unchanged previous drafts, all 17 locked gallery hashes, all 15 existing 1.6
  capture/final hashes, and zero opaque original hardware pixel difference.
  All six cards were visually checked individually and in the contact sheet
  for headline spacing, complete bezels, control legibility, and bird framing.
  `git diff --check` passes. No app/test source changes or new Xcode tests.
- These are local review drafts awaiting owner feedback. Uploaded App Store
  assets and release state remain unchanged; release tests, merge, upload,
  signing, submission, and physical Duo acceptance remain paused/separate.
  Device scene sizes are illustrative compositions, not measured calibration.
- Additional active time approximately 0.3 hours, excluding unattended waits.
  Screenshot preparation is complete for review; release milestone incomplete.


### Duo screenshot design review v4 — 2026-10-06

- Owner clarified that the original wooden holders are approved; the phone
  looked artificial because its bottom hardware edge appeared in front of
  the holder. Kept both room backgrounds and reduced device scale. Composed
  the original wooden front lips above the lower bezel, below app pixels,
  so cards 1/4 show the device seated inside its holder.
- Replaced card 2's two-photo view with an authentic single-photo open portrait
  capture, retaining the bird's whole head/beak and reflection. Computer Use
  recovered through its JavaScript bridge. Used Device Hub Open/Rotate Right
  on only the isolated screenshot Simulator, UUID
  `2B3F69CF-65A1-4D7A-8056-20FC38DEE95D`, with the existing 1.6 Debug app /
  SDK and runtime 24A94232. Shut down that owned Simulator after capture.
  Initial black inner-display capture was rejected and retained as diagnostic
  evidence; an earlier start reported Data Migration Failed, while the later
  restart, app launch and native capture succeeded. No regression claim.
- Card 5's previous large closed sheet was real native UI. The revised card
  uses the existing authentic compact open-display timing popover instead;
  no app code or UI pixels were edited. Cards 3/6 remain byte-identical.
- Saved six review JPEGs, full-resolution ZIP, native capture, raw provenance,
  complete device derivatives, inherited background prompts, reproducible
  renderer, verification and bundle hashes under
  `/Users/yihong/.codex/visualizations/2026/09/30/01a0f3f2-685b-73f3-83ce-0a47a7b7b720/FrameWink-Duo-Design-Review-v4/`.
- Verification: `bash -n render-gallery.sh`, full `bash render-gallery.sh`,
  and `python3 verify-gallery.py` pass. Six opaque metadata-stripped sRGB
  JPEGs have native marketing dimensions; all 34 v3 bundle files, 17 locked
  gallery files and 15 existing 1.6 capture/final hashes remain unchanged.
  All six original hardware composites have zero opaque-artwork difference
  before uniform scaling and deliberate physical holder occlusion. Native
  single-photo capture is 2007x2853 and nonblank. ZIP read-back matches every
  JPEG byte-for-byte. All six were visually reviewed for spacing/cropping.
- App source and existing App Store assets were not changed. No new Xcode
  tests, build, commit, push, merge, upload, signing, submission or release.
  Review preparation is complete, awaiting owner visual approval; release
  milestone remains incomplete and paused. Physical Duo acceptance and
  native release regression remain separate pending work.
- Additional active time approximately 0.6 hours, excluding unattended waits.
  Device scale remains illustrative rather than measured calibration.


### Duo screenshot design review v5 — 2026-10-06

- Owner rejected the v4 holder refinement and requested regenerating only
  cards 1/4, approving the other four. Used built-in imagegen for two new
  empty-room backgrounds with a wide/narrow walnut cradle, visible recessed
  channel, rear ridge, full-width front rail and table contact shadow.
- Inserted authentic existing native RC app captures and original licensed
  Apple Night Sky artwork afterward with the editable renderer. No app UI or
  hardware entered generation. The front rails physically cover the lowest
  handset/photo strip, so the phones sit down inside their slots. Original
  app source pixels remain unchanged; no controls or text are obscured.
  Open artwork width is 720 pixels on the 2007-wide canvas to fit the new
  slot; closed width remains 267 pixels on the 1398-wide canvas. Scene scale
  is illustrative rather than physically measured.
- Cards 2/3/5/6 are copied byte-for-byte from approved v4 JPEGs. Previous
  v4 remains intact. Saved the revised pair, enlarged holder-contact crops,
  all-six preview, six-JPEG ZIP, new backgrounds, exact prompt set, source
  provenance, renderer, validation and bundle hashes under
  `/Users/yihong/.codex/visualizations/2026/09/30/01a0f3f2-685b-73f3-83ce-0a47a7b7b720/FrameWink-Duo-Design-Review-v5/`.
- Verification: shell syntax and full renderer exit 0;
  `python3 verify-gallery.py` passes six native-canvas opaque sRGB JPEGs,
  stripped metadata, all 41 previous v4 files unchanged, the four approved
  images byte-identical, 17 locked gallery hashes unchanged, and 15 existing
  1.6 source/final hashes unchanged. Both native device composites preserve
  original opaque artwork exactly before uniform scaling/physical holder
  occlusion. ZIP read-back matches every JPEG. Revised pair inspected at
  full preview size, in enlarged contact crops and in the six-card gallery.
- Await owner visual review. No native source change, new Simulator capture,
  app build/test, commit, push, merge, upload, signing, submission or release.
  App release remains paused/incomplete. Native regression and physical Duo
  acceptance remain separate pending work.
- Additional active time approximately 0.3 hours, excluding unattended waits.


### Duo screenshot owner approval — 2026-10-06

- Owner confirmed regenerated v5 cards 1/4 work, completing visual approval
  of all six screenshots; cards 2/3/5/6 were approved previously.
- Saved approval, exact screenshot hashes and refreshed bundle metadata in
  the v5 review folder. All final JPEGs and the six-image ZIP are unchanged.
- Release work remains paused. Upload/integration, native regression and
  physical Duo acceptance remain separate pending work. No App Store, Git
  publication, Simulator or app-source action was performed.
- Additional active time under 0.1 hours. Visual review is complete.

### Submission preparation resumed — 2026-10-07

- Owner resumed all remaining preparation and requested a submission-ready
  version with bullet-list What's New and all applicable fields completed.
  Final Submit for Review and public release remain separate actions.
- Uploaded the six owner-approved v5 Duo designs in ascending order; processing
  completed and a reload preserved every filename. Integrated byte-identical
  finals, the authentic open single-portrait capture, generated room sources,
  complete prompt provenance, an approval checksum file and the six-card renderer.
  Regeneration to a separate directory reproduces all six approved JPEG bytes;
  every native Apple hardware composite has zero opaque-pixel difference before
  uniform resizing and deliberate foreground-holder occlusion. All old locked
  iPhone/iPad/Duo gallery checksums and all current manifest hashes pass.
- Saved an updated version description that explains Duo outer/open and
  Book/Tabletop behavior. The two-item What's New remains a bullet list.
  Promotional text, keywords, support/marketing URLs, copyright, review contact
  presence, reviewer notes, no sign-in, manual release and existing rating are
  filled/read back. Optional nonapplicable surfaces remain unset.
- App Information: FrameWink, Private smart photo frame, Photo & Video, 4+,
  content rights and standard Apple license verified. App Privacy is published
  as Data Not Collected with the working privacy-policy URL. All 175 regions
  are available; Mac and Vision Pro distribution remain disabled. Lifetime is
  Approved, non-consumable, US $4.99, all regions, with Family Sharing enabled.
- Cloud Internal TestFlight is configured with Xcode 27.1 RC (27A9275), clean
  Archive - iOS, App Store Connect preparation and Jenny Media Internal. Its
  saved main-branch start condition is enabled, so merging can trigger archive
  and validation automatically; avoid creating duplicate builds.
- Recovered persistent full iPhone result: 243 passed, zero failed, four
  existing physical-library skips. iPad's old result reports Testing was canceled
  (226 passed before cancellation); no completed iPad/Duo matrix was inferred.
  Restarted the unchanged complete iPad run on its isolated QA Simulator with
  results under FrameWink-1.6-Ready-20261007; Duo follows. App/test/project/CI
  source still matches Cloud Analyze 65's successful native source revision.
- Remaining: complete iPad/Duo tests, scoped push/merge, exact-source successful
  Cloud Analyze and signed archive, processed 1.6 build attachment, final listing
  validation and Ready for Review staging without submission. Physical Duo,
  PhotoKit/iCloud, Mail, StoreKit/Family Sharing, brightness/thermal, Guided
  Access and prolonged playback acceptance remain separately unproven.
- Additional active time approximately 0.3 hours, excluding test waits.


### Local release gates and metadata complete — 2026-10-07

Status: preparation continues; no App Review submission or public release.
Completed: complete iPhone 243/0/4, fresh iPad 243/0/4 and Duo 242/0/4
(passed/failed/skipped), without weakening assertions. The owner's temporary
Duo-only rotation XCTest exception is retained. Approved six-card gallery
regenerates byte-for-byte; all fields applicable to listing and TestFlight
are saved/reload-verified. Pricing, purchase, privacy, contact, platform and
manual-release settings have current UI evidence.

Next: finalize and merge PR #23, verify automatically triggered RC Cloud
Analyze and signed archive against the merged commit, attach the processed
1.6 build, verify export compliance and stage Ready for Review. Stop before
final Submit for Review. Current primary-checkout changes remain untouched.

Active-time estimate for preparation: about 0.5 hours, excluding test/cloud
waits. Known risks: owner-approved automated Duo rotation exception; physical
Duo/library/Mail/purchase/brightness/thermal/Guided Access/long-run acceptance
remains separate. Exact commands and warning boundaries are in TESTING.md.


### Version 1.6 build 66 ready to submit — 2026-10-07

Status: requested submission preparation complete. The final Submit for
Review action and public release have not occurred. Preserve manual release.

PR #23 merged after local and PR checks passed. Merged application source is
35843a0e3649e0fc5ba57127ebc40a61f3975628; its tree matched the validated
495da2674e59cf398c2386c5f0f036103568b547 release tree exactly. Automatic
Cloud Analyze 67 passed with no issues. Signed Archive 66 and its internal
TestFlight post-action succeeded on that merged source using Xcode 27.1 RC.
The Cloud archive guard confirms native Duo geometry for SDK 27.1.

Processed 1.6 (66) is Validated, assigned to Jenny Media Internal, attached
to the version, saved and reload-verified. What to Test matches the committed
text. App Review > Drafts shows one iOS 1.6 item Ready for Review; the draft
detail shows 1.6 (66), Item Ready to Submit and an enabled Submit for Review
button. All required fields were accepted without missing-field errors.
The six approved Duo cards and retained iPhone/iPad galleries are present.

Persistent evidence, raw archive with dSYMs, signed App Store export, hashes,
metadata, complete test summaries and the final release checklist are under
/Users/yihong/.codex/visualizations/2026/09/30/01a0f3f2-685b-73f3-83ce-0a47a7b7b720/FrameWink-1.6-Ready-20261007.
The primary checkout's unrelated changes remain untouched.

Active-time estimate: about 0.7 hours of preparation, excluding test/cloud
waits. Remaining owner action is final submission; physical Duo/library/Mail/
purchase/brightness/thermal/Guided Access/long-run acceptance and the approved
automated Duo rotation exception remain explicitly documented. Website Duo
wording changes after public release. This checkpoint changes docs only.


### Version 1.6 and Duo page release — 2026-10-10

The owner authorized public release. App Review approved iOS 1.6 (66) and
FrameWink on iPhone Duo in submission
97d4cd9e-3573-4c0a-bcea-80096066d14e. Release This Version was confirmed
for the configured 175 regions; App Store Connect now shows 1.6 Ready for
Distribution. The approved Duo page link is enabled, with photo frame,
slideshow and digital frame keywords selected.

The website release update replaces upcoming wording and adds the approved
Duo product-page link while retaining the general iPad-first download links.
The public US App Store now shows version 1.6 with the native Duo bullet
release notes. Website tests pass 26/26; lint and the production build pass.
Desktop (1280px) and phone (390px) checks confirm the correct Duo URL,
readable badge spacing, and no horizontal overflow in light/dark appearance.
App release is complete; the website update passes local verification.
Release and deployment evidence is retained separately under
/Users/yihong/.codex/visualizations/2026/09/30/01a0f3f2-685b-73f3-83ce-0a47a7b7b720/FrameWink-Release-1.6.

Active-time estimate: about 0.3 hours, excluding propagation waits. No native
source changes or new build are required. The documented automated Duo
rotation exception and physical Duo/library/Mail/purchase/brightness/thermal/
Guided Access/long-run acceptance boundaries remain unchanged.


### iPad custom page and closed 1.6 train correction — 2026-10-10

The owner authorized an iPad-focused custom product page and correction of
ITMS-90186/ITMS-90062 from delivery 1.6 (70). Version 1.6 (66) is released,
so subsequent native archives must use a higher marketing version. The next
development train is 1.6.1; Debug/Release app configurations and the existing
release guard are advanced together. Signing, product identifiers, paid
scope, SDK 27.1/native Duo requirements and iOS 15 compatibility are retained.

Work is isolated from the primary checkout's unrelated edits. Verify the
Cloud build trigger and source, narrow artwork/docs/website-only triggers,
validate iPhone/iPad app and test builds plus the release guard, then deliver
and confirm a processed 1.6.1 build. The iPad custom page uses the message
Give your spare iPad a new purpose, with real app captures and licensed Apple
hardware. Prepare matching Header, Search Results and opening screenshots
for owner review; do not submit the new page or release 1.6.1 yet.

Local validation passed: app and test bundles build on iPhone 17 Pro Max
and iPad (A16), and 203 unit tests pass on each. The existing Ask to Buy
Simulator exception remains excluded. Release archive guard passes with
Xcode 27.1 RC. Both saved Cloud workflows now start only for changes under
the five native source/project/test/ci folders; read-back survives reload.
Build 70 originated from website PR #25 merge bc42f43 with the released 1.6
version and unfiltered branch trigger. The 1.6.1 signed Cloud delivery and
iPad custom-page draft are the remaining gates.
Active-time estimate: about 0.5 hours, excluding cloud waits. Existing
physical acceptance boundaries and the approved automated Duo rotation
exception remain separate; this correction changes version metadata only.


Checkpoint: PR #26 is merged as c243d2e8332ea8450ea99b23d2493226c8dd3d54.
Cloud Archive 72 and Analyze 73 succeeded on that exact source using Xcode
27.1 RC. Apple processed 1.6.1 (72): Binary State Validated, build SDK
24A94232, minimum iOS 15, device families iPhone/iPad, no non-exempt
encryption. Internal group assignment and updated testing notes persist.
The delivery rejection is resolved; no public 1.6.1 submission or release.

The iPad custom page draft is Give your spare iPad a new purpose, internal
page ID ea529ffa-f8aa-4051-abf2-4cdbecf8dd3c, public page ID
f0bd0693-4d38-4de9-9b9b-761b2ba326ab. Matching Header/Search assets and
seven iPad screenshots are attached. Promotional text and iPad keyword are
saved. Other device galleries inherit released assets. Official-bezel and
authentic-capture pixel checks pass; 18 generated files reproduce exactly
after excluding volatile proof PNG timestamp chunks. The first three
screenshots and native ASC previews are retained for owner review.

Status: correction delivered; iPad draft prepared, not submitted. Artwork
source and render instructions are kept in a separate review branch.
Active-time estimate: about 1.1 hours total, excluding Cloud/test waits.
Persistent tests, artwork, workflow rules and App Store screenshots are in
FrameWink-iPad-CPP-and-161-20261010 under the chat visualization directory.
Physical acceptance and the automated Duo rotation exclusion remain separate.

### Website mobile layout audit — 2026-10-16

The owner requested layout fixes from the Jenny Media website audit, followed
by independent agent review before committing and pushing. Work is isolated
from the primary checkout's existing app and privacy-copy edits.

- Make the shared website header part of normal page flow. Navigation can wrap
  when text is enlarged, with the page heading moving below the taller header.
- Give narrow layout tracks a zero minimum and allow long words and plan
  checklist text to wrap. Keep browser text enlargement enabled.
- Remove the old body-wide horizontal overflow hiding so layout containment is
  verified directly. Preserve the existing decorative section clipping.
- Adjust section top spacing to retain the existing normal-size presentation.

Validation: website tests 26/26, ESLint, and the production build pass. Local
Chromium and WebKit checks cover the homepage, privacy, support, and terms at
320, 390, 768, 844-by-390 landscape, and 1440 pixels, including 200% browser
text adjustment on narrow screens. Page width fits the configured viewport and
headings remain below the header. Theme switching, navigation, and Back retain
the saved appearance. This changes website styles only; native app source,
permissions, purchases, and private photos are outside this change.

Independent review is tracked in the Jenny Media audit ledger. Active-time
estimate: about 0.5 hours shared with the ShortcutCycle website checks.

### Website content audit corrections — 2026-10-16

The owner approved the remaining factual and plain-language audit changes in
existing PR #29, with no merge or production publication. Work remains isolated
from the primary checkout's unrelated app and website changes.

The homepage FAQ, support answer, terms, website privacy policy and canonical
PRIVACY.md now distinguish the free photo picker from the full Photos access
requested for automatic albums. Native code confirms the request is read/write,
the album chooser reads cover photos as well as names/counts, and automatic
frame photos come from the chosen album. Wording says the app asks for full
access; the native authorization model can also accept limited access. Originals
remain unchanged. Terms lead with the free and paid choices before the license.

Download links now leave the App Store country choice to Apple, including the
Duo product-page link. Existing U.S. price and local-price notes remain.

Validation: website tests 26/26, ESLint, production build, and source permission
review pass. Chromium and WebKit checks cover all shared website routes at
320/390px portrait, 844x390 landscape and 1440px desktop, including 200% mobile
text adjustment. The content cluster's 144 layout checks pass. The React
best-practices review adds no client code, dependencies or data requests.
Independent review and exact push status are recorded in the Jenny Media audit
ledger. No new translation or press-kit changes are included.

Active-time estimate: about 0.4 hours shared with the other content corrections.

## Website header follow-up — 2026-10-16

Scope: website headers only, on the existing audit branch. The appearance action
now has a dedicated physical right-hand slot at every viewport. Compact layouts
use a native button disclosure with all four navigation destinations; desktop
links remain visible. The brand stays readable with an optional word break.
A small client controller enhances the server-rendered header after hydration;
without its JavaScript the compact navigation links remain directly available.
Escape, outside focus/click, responsive focus handoff, history restoration and
reduced motion are covered by the browser gate. No native app, product, privacy,
purchase, screenshot, release or deployment behavior changes.

Local website tests, lint and production build are the scoped verification gates.
Before/after captures and Chromium/WebKit interaction evidence are recorded under
`/private/tmp/jenny-layout-audit/evidence/other-headers/shortcut-frame/`.
Status: implementation, local verification and independent cross-review complete;
the existing PR remains a draft for manual review. Active
implementation and verification time: approximately 45 minutes. Physical browser
acceptance and public deployment remain separate.

The read-only dependency audit separately flags existing production/development
package advisories in the unchanged lockfile. Dependency upgrades and assessment
of advisory applicability remain a separate follow-up; this header change does
not claim that security gate is cleared.

## Website security follow-up — 2026-10-16

The owner authorized addressing the website dependency alerts in the same draft
PR #29, without merging. Scope is website dependencies, focused compatibility
tests and maintenance documentation; native app and release settings are unchanged.

Next.js and its lint plugin move from 16.3.1 to 16.4.2. Compatible lockfile fixes
update sharp, source-map-js, js-yaml and both brace-expansion branches. The lint
plugin's unpatched braces chain is replaced through a scoped, development-only
glob adapter. It preserves literal-root behavior by disabling tinyglobby's
directory expansion and retains the framework lint rules. A direct local
development dependency ensures the scoped override resolves correctly after a
clean installation. Nested installed dependencies remain ignored.

Verification complete with Node.js 24.22.0: clean `npm ci`, all 41 website tests,
lint and the default Turbopack production build pass. Full and production-only
audits both report zero vulnerabilities (previously nine affected packages,
including three production packages). An independent dependency reviewer approved
the package resolution and 11 additional glob compatibility fixtures. A separate
browser reviewer approved all four routes in Chromium and WebKit: 128 combinations
of viewport, theme and header text size, plus expanded enlarged-text menus, passed
1,283 checks. Mobile navigation, the top-right theme button, images, metadata,
App Store links and the existing Photos wording remain correct. No P1/P2 findings
remain. Evidence is recorded under
`/private/tmp/jenny-layout-audit/evidence/frame-security/`.

Status: source and local production build validated; keep the same PR #29 as a
draft for manual review without merging. Approximately 20 minutes of active
implementation and validation time. GitHub alert closure and public deployment
are separate from this branch's clean dependency audits.


## Website header alignment follow-up — 2026-10-16

The owner requested a shared-header alignment audit of every public page,
including phone layouts, large text and desktop controls. The existing 900-pixel
menu threshold allowed enlarged labels to wrap onto a second row. Desktop
controls also used top alignment, which displaced their centers when the
Download control grew taller.

The desktop row now centers its brand and controls. A content-fit check reuses
the existing compact menu when labels need more room. Measurement uses stable
desktop spacing and preserves focused elements and open menus during same-mode
resizes. Resize observers and pending animation frames are cleaned up when the
header unmounts; an unavailable observer leaves resize/font checks usable.
The theme button retains its physical top-right slot. No page wording,
dependencies, native app source or release settings change.

Validation completed with Node 24: the production website build, all 41 website
tests and lint pass. The all-route phone/desktop audit and focused Chromium/WebKit
interaction review found no remaining P1/P2 header issues. Final independent
review covered enlarged text, keyboard focus, adaptive fit boundaries, theme
hit targets, blocked storage and visible no-JavaScript navigation. The same
draft PR #29 remains unmerged for manual review. Approximately 35 minutes of
active implementation and validation time. Evidence is recorded under
`/private/tmp/jenny-layout-audit/evidence/header-alignment/`.

## Internal and public beta preparation — 2026-10-22

The owner requested integration of the cleanup onto latest main, a fresh
TestFlight build for internal and external testers, a public invitation link,
and an unlisted `/beta` page linking to that invitation. Local main was
fast-forwarded to d48d8a5 (including merged website PR #29). Cleanup commit
64b47e3 was cherry-picked as e7b209f; its only conflict was resolved by keeping
all current-main plan content and inserting the original cleanup records.
Native application, tests, project, signing and product identity remain those
of the current 1.6.1 development train.

The existing External Testers group now has an Open to Anyone invitation at
`https://testflight.apple.com/join/ZYutXJXW`, initially limited to 100 testers.
No external build is available yet. The new `/beta` route links directly to
that invitation, uses the existing site presentation, and has noindex/nofollow
metadata. It is omitted from navigation and the sitemap. It is an unlisted
public page, not a password-protected page. Tester notes identify the 1.6.1
beta and retain the native acceptance checklist.

Status: implementation and release preparation in progress. Run the local
iPhone/iPad release gates, verify the Duo/native archive boundary and website,
then push the integrated source and start one clean Xcode Cloud archive from
that exact main commit. Confirm Apple processing, internal tester enrollment,
external build assignment/Beta App Review, public-link settings and production
`/beta` delivery independently. Existing physical-device acceptance boundaries
remain open. Active preparation time so far: approximately 0.4 hours, excluding
unattended build and test time.

Preparation verification: the website passes all 41 tests, ESLint and its
Next.js production build with Node 24.19.0. The built `/beta` page returns HTTP
200, the correct invitation and canonical URL, and noindex/nofollow metadata;
the homepage links and sitemap omit it. Chrome desktop and 390 × 844 phone
checks show no horizontal overflow, with the join action visible before
scrolling and readable light/dark layouts. The native archive guard passes
under Xcode 27.1 RC and all 17 locked iPad/iPhone/Duo screenshots retain their
checksums. Full iPhone and iPad suites and focused native Duo tests are running.
The existing internal group now contains the account owner. The clean archive
workflow is confirmed to prepare for App Store Connect, enabling external
testing after Beta App Review, and to distribute to that internal group.

Cleanup and beta preparation were pushed to main at
`4af9acd911c0951d0d7e494329ce848297e97fad`; the remote head was read back.
Vercel production deployment `dpl_6fDfVYJbohnYtXgtryncNyziFuY1` is Ready and
serves `/beta` on the public custom domain with the expected invitation,
canonical URL and noindex metadata. The native Duo focused gate passes all
56 geometry/session/layout tests. Full iPhone/iPad suites are still running.
Cloud archive and external assignment remain pending; Chrome reports another
extension popup blocking App Store Connect automation, and the owner was asked
to dismiss it. Beta review contact information is already populated, with no
sign-in required. Active preparation time: approximately 0.7 hours, excluding
unattended checks.

Local validation checkpoint: iPhone and iPad each completed 242 passed / one
failed / four physical-library skips. The only failure was the unchanged
StoreKit purchase/refund case timing out at 120 seconds. Sequential isolated
retries pass on both families (one passed / zero failures each), so all 243
selected executable cases per family have now passed across the full run and
retry. Original failures remain recorded; the timeout cause is unproven.
Duo focused tests remain 56/0/0. No app or test edits were required. Complete
result bundles and exact commands are retained in the release evidence root
listed in `docs/TESTING.md`. Active preparation approximately 0.8 hours.

Remaining release work is blocked on dismissing the Chrome extension popup:
start a clean Xcode Cloud Internal TestFlight archive from the latest pushed
main, verify its exact source/build number and processing, confirm internal
availability, add the new build to External Testers and submit Beta App Review
with automatic notification. Verify the public invitation's resulting status.
The requested beta distribution milestone remains in progress; no new build
or public installation availability is claimed. No App Store release was
requested or submitted.

## Public beta cloud environment recovery — 2026-10-22

The follow-up status check confirms local and remote main at `6198ea3`, a clean
checkout, and Vercel production Ready from that exact commit. Public `/beta`
returns 200 with noindex/nofollow and the enabled 100-place invitation. The
latest processed TestFlight candidate was still 1.6.1 (72), assigned internally.
Chrome access resumed, so the already authorized release work continued.

Manual archive 74 and Analyze 75 stopped before compilation because Apple no
longer offers the saved combination of Xcode 27.1 RC (27A9275) and macOS Golden
Gate 27.2 beta 2 (26B5091g). Both saved workflows now pin released Xcode 27.1
(27A9275) and macOS Golden Gate 27.0.1 (26A434), selected from Apple's supported
options. The Xcode build number matches local validation; SDK 27.1 and the
native Duo guard are unchanged. Clean/archive preparation, internal group,
native-folder triggers, signing and product identity are preserved.

Clean rebuild 76 is archiving exact source `6198ea3` with the updated workflow.
Analyze rebuild 77 on the same source has succeeded. External build assignment
and Beta App Review remain pending archive upload/processing. A draft revision
of the existing beta review notes to identify 1.6.1 is preserved in the Test
Information tab; that tab's extension popup blocks its save, and the owner was
asked to dismiss it. Other cloud/tester tabs remain usable. No App Store
submission or public release is requested. Additional active preparation time
so far: approximately 0.25 hours, excluding unattended build time.

Distribution verified: Cloud archive 76 and its internal TestFlight post-action
both succeeded. Analyze 77 also succeeded. The archive log explicitly reports
native Duo geometry enabled for SDK 27.1 and a passed release guard. Processed
app build `70e5e4e6-c96b-492c-a26f-656583d497a7` is version 1.6.1 (76), from
exact source `6198ea3`. Jenny Media Internal lists it as Testing, with the
account owner enrolled. External Testers lists the same build as Waiting for
Review after TestFlight Beta App Review submission. The wizard was explicitly
set to no sign-in required, and automatic tester notification remained enabled.
The committed What to Test checklist was entered and its normalized visible
read-back matched before submission.

The public invitation remains enabled and limited to 100 testers. Apple's
group UI explicitly says testers cannot join until the group has an approved
build; public installation is therefore still pending Apple approval. `/beta`
remains live, unlisted and noindex, linking to that invitation. No App Store
version was submitted or released. Physical acceptance boundaries remain open.
The metadata editor's optional 1.6.1 wording draft remains open and is also
preserved as `beta-review-notes-1.6.1-draft.txt` in the evidence folder; the
existing saved review instructions describe the same native feature set.
That popup no longer blocks the completed tester assignment/submission.

Authorized setup is complete through external submission. External beta
availability remains pending Apple Beta App Review, so the public availability
milestone is not marked complete. Additional active time for this recovery:
approximately 0.4 hours, excluding unattended checks. Final documentation
updates do not change the app or website source captured in build 76.

## Local build-cache adoption — 2026-10-23

Owner authorized extending the contained cache pilot across local build entry
points and opening a PR. Use internal storage; do not use the external disk.

Implementation adds the shared Python launcher and workflow-wide locking,
normal Debug/Release/device/archive entry points, stable compiler roots,
separate retained evidence, deliberate fresh builds, public-Xcode selection and
test-destination discovery. Existing test exclusions, screenshot geometry,
signing, native app behavior and hosted release workflows are preserved.

Implementation and scoped validation are complete; PR publication is the next
step. All 14 workflow checks pass. Normal, warm and changed-source builds,
both test-bundle builds, Release Simulator compilation, unsigned device archive,
existing archive guard and locked screenshot checks pass. The final iPhone and
iPad unit runs each pass all 203 selected tests with no failures/skips. The
initial iPhone run's automatic-album wait failure is retained; its isolated
retry, fresh-build comparison and final full run pass without assertion or
exclusion changes. Its intermittent cause is not proven. Full test history,
diagnostic-finalization details and evidence-retention checks are recorded in
`docs/TESTING.md`.

Active time: approximately 1.0 hour. Full screenshot recapture, full UI matrix,
signed physical-device execution and external storage performance remain
outside this tooling milestone. No app source, native test assertion, project
signing/identifier, release workflow or external disk changed. No merge or
release is authorized by this PR task.

### PR 30 review repairs — 2026-10-23

Independent review accepted repairs for relative evidence paths, output overrides
that bypass workspace locking, closed console pipes/logging failures, incompatible
automatic test destinations, and explicit architecture identity in helper runs.
The proposed native wrong-binary failure was not established; the architecture
repair enforces the documented workspace policy without claiming that failure.

The launcher normalizes forwarded evidence paths, rejects unmanaged compiler
directory/configuration overrides, finalizes evidence after a closed console,
cancels and reaps a workflow after log-write failure, filters discovery to the
test targets' iOS 17 minimum, and includes explicit helper architectures in keys.
Regression checks use owned fake tools/processes and temporary directories.
Required workflow/static/locked-asset checks and fresh independent review are
tracked in the review-loop evidence; completion requires their final clean state.
Both focused and full workflow commands pass all 22 checks. Shell/Python syntax,
locked screenshot verification and the cumulative diff check also pass.

Native source, test assertions/exclusions, project signing, screenshot assets,
hosted workflows and all external storage remain unchanged. The native build and
203-test device-family evidence above predates these tooling repairs; this
follow-up does not claim a new native runtime or physical acceptance run.
Additional active time: approximately 0.5 hours, excluding review/check waits.

### PR 30 helper-path repair — 2026-10-23

Owner authorized repairing the remaining P2 helper-path finding, adding
regressions and completing another review-fix loop before updating the PR.
The launcher now preserves the caller's working directory for helper scripts,
normalizes physical-artifact and screenshot-directory overrides, and rejects
their overlap with compiler storage before starting helpers. This keeps physical
build/monitor reports together and capture cleanup in the intended directory.

Four new workflow regressions exercise all five physical modes, the copied Duo
capture's JPEG cleanup, absolute/symlink paths and rejection of nested, parent,
equal or aliased compiler paths before side effects. All deliberate output and
deletion targets are owned temporary fixtures, with inert device/build tools.
Focused and full workflow runs each pass all 26 tests. Shell/Python syntax,
locked screenshot verification and cumulative diff checks also pass with stable
input fingerprints. Final review disposition is recorded separately in this
follow-up's review-loop evidence before the PR is updated.

Recent native validation on pre-repair head `06a98af2` built the app and test
bundles on iPhone and iPad; each full selected suite passed 243 tests with four
physical-only skips. Those results predate this helper-only repair and are
retained separately; this follow-up does not claim a new native runtime run.
App source, native assertions/exclusions, signing, asset geometry and hosted
workflows are unchanged. No external disk or physical device is used.
Additional active time: approximately 0.4 hours, excluding check/review waits.

### PR 30 internal-storage simplification — 2026-10-23

Owner narrows the implementation to internal compiler-cache reuse, locking and
separate reports. Remove APFS/mount/volume-UUID handling and external setup
instructions; keep a short rejection of `/Volumes` paths and resolved aliases
before directory creation. Keep existing compatibility keys, workflow locking,
caller-relative output fixes and all current local build entry points.

Update external-path regression coverage for compiler, report, result/archive
and helper overrides, including aliases, with no build or output side effects.
Both workflow runs pass all 30 tests; syntax, locked assets and cumulative diff
checks also pass. Final cumulative review is recorded separately before the
existing PR is updated. No native app/test/assertion/exclusion change
or external-disk action is included. Additional active time: approximately
0.3 hours, excluding check/review waits.

Native evidence remains labeled by commit. At preceding head `4df3a02`, both
families' app/test builds and all 203 unit tests passed; iPad full suite passed
243 tests with four physical-only skips. The iPhone full suite had 242 passes,
one large-text privacy UI failure and four skips; the failed case passed both
isolated reruns. Preserve that limitation separately; this scope does not fix
or exclude the UI test, and does not claim a clean native UI gate.

The cumulative review also identified two integration gaps: sample/soak need the
same internal-report and compiler-separation validation without a compiler lock, and landscape signal
traps must exit rather than return to their retry loop. Shared path preflight
and exit-through-cleanup traps address them. New copied-script tests use inert
tools to reject external monitor paths before discovery and cancel both INT/TERM
during a bounded fake capture, requiring exactly one attempt and retained status.
All required checks and a fresh review repeat on the follow-up commit.

Default capture destinations now use the same pure path preflight before the
cached workflow starts. All seven capture entry points preserve their original
media destinations; copied-helper tests cover all nine destinations (including
both Duo displays and landscape families), rejecting equal/nested/parent cache
roots and external aliases before workspace creation or tool actions. Required
checks repeat on this repair; no real screenshots are captured or rewritten.

### First-class physical Duo support — 2026-10-23

Status: implementation and validation in progress on `codex/duo-first-class-framewink`, isolated from primary checkout. Base is latest remote main `c3614aab98817a3eb5da24b962609937ab41a667`. This is the first of five sequential app implementations. Per the owner's later workflow amendment, finish Simulator verification and prepare its draft report/PR before the next app; physical acceptance and final screenshots are deferred to a shared five-app session, grouped by posture/orientation. No merge, release or App Store submission is authorized.

The unchanged base built, signed, installed and launched as development 1.6.1 (1) with Xcode 27.1 / SDK 27.1. Physical baseline includes all ten landing positions, seven playback-control sheets and three paused-playback continuity captures. Same paused photo and process survived closed-to-Book-to-Tabletop. Original 80-capture audit remains preserved separately.

Implementation corrects double-added native division margins, adds lower/trailing swipe navigation with an accessible frame position and persistent controls, retains night blackout, and improves sample-caption contrast. Minimum iOS/iPadOS 15, signing, identifiers, sources, purchases and supported platforms are unchanged.

Baseline focused tests: 56 passed. First implementation: 57 logic tests passed; two new UI cases stopped before playback. Corrected direct-playback fixture plus blackout regression: 60 passed, zero failed/skipped. Full ordinary iPhone/iPad/Duo regression is running. Final physical after captures and manual inner-screen input acceptance remain pending for the shared final session. Two early candidate outer-portrait captures are intermediate evidence and do not complete that acceptance. Window-relative public XCTest taps did not dismiss the physical inner-display sample panel; capture works, but that automation probe is not app defect evidence.

The detailed report and native evidence are maintained in the local coordination repository `~/work/iphone-duo-compatibility/reports/framewink/`, with a sanitized review summary to accompany the dedicated PR. Keep required unverified checks open. Active work estimate: about two hours so far, excluding unattended build/test time.


Simulator iteration found an AX5 swipe-hint truncation and a short-viewport hint collision in the first candidate. The companion position now sits beside Exit, an optional gesture hint uses content fitting when space allows, accessibility-size copy is concise, and icon-only controls retain bounded glyph sizes while their labels/actions and 44-point touch areas remain available. Default and AX5 rendered captures are retained; blank launch frames are rejected rather than accepted as screenshots.

The initial broad candidate gate passed iPhone 247/0/4 physical-only skips, then was intentionally stopped during iPad testing to correct this confirmed issue. That gate is not a final-revision pass. Focused validation and Release analysis repeat on the corrected source. The final full iPhone/iPad/Duo suites will run on separate compatible compiler-cache variants and distinct existing QA Simulators, keeping the same assertions and approved exclusions as `scripts/test_local.sh`. All three results and source fingerprints must be recorded before the Simulator milestone is accepted. No physical repositioning is requested during iteration.

Corrected source focused gate: 61 passed, zero failed/skipped (57 logic and four interaction checks, including AX5 paused browsing). Corrected Release build and static analysis passed; DEBUG division flag absent from Release. Standard and AX5 rendered comparisons are preserved. Final full-family regression results remain pending; physical acceptance remains deferred.


Current implementation `67692ca` completed full ordinary iPhone and iPad suites: 248 passed, zero failures, four existing physical-only skips each. The first native Duo full run failed three assertions and aborted during larger-text Privacy actions; it remains retained as failed/incomplete. Both caption expectation failures reproduce on the unchanged base in the same 678 × 466 window. Original sharing/sample-deletion cases pass in a focused current-build rerun.

A fresh portrait Duo run completed with 244 passed, three failed and four skipped. All four new companion UI tests passed, as did caption, sharing and larger-text Privacy cases. The remaining StoreKit purchase/refund timeout and two landscape hidden-photo review failures are unresolved; they have not been established as inherited and are not counted as successful acceptance. Assertions and approved exclusions are unchanged. Device Hub remains unresponsive after a graceful frontend restart. The owner permits essential physical fallback, with the shared final five-app acceptance matrix still required. The native Duo milestone and PR readiness remain incomplete. The implementation/comparison report and draft PR #31 are prepared while subsequent app implementation proceeds; no merge or release is authorized.

Additional active-work estimate for report completion, baseline diagnosis and tooling recovery: about 35 minutes, excluding unattended suite runtime. Detailed logs, result summaries, capture hashes, source equivalence and limitations are persisted in the local coordination repository.


### Duo matched control evidence and parallel workflow amendment — 2026-10-23

The owner authorizes parallel implementation for the other apps while root handles FrameWink and Puzzle Box. Final physical screenshots and acceptance remain deferred until all five implementations are ready, grouped by phone posture. This supersedes the earlier sequential workflow wording; it does not mark native or physical gates complete.

Same bundled Yellowstone waterfall frame, paused, English, light appearance, Large text and hidden keyboard. Each build receives the same reveal → pause → photo-tap actions. The base hides its controls after the photo tap; the candidate keeps its separate position, browsing guidance, Resume, Share, More and Exit controls visible. The photo-pane pixels are identical before and after.

These use identical neutral DEBUG geometry inputs on detached base/candidate copies: Book 951 × 669 points and Tabletop 669 × 951 points with a 40-point reserved band, inside an ordinary iPad Pro 13-inch (M5), iOS 27.0 Simulator. The base is the current base plus the recorded neutral input patch, not an untouched production binary. Both common capture cases passed on each build. These fixtures demonstrate the changed control surface; native hinge detection, native margin handling and physical acceptance remain separate checks. Only four settled native images are accepted; immediate symbol-transition images are retained and excluded. The neutral canvas and harness are absent from the implementation branch and physical build.

The original failed base capture is retained: its toolbar had already auto-hidden before XCTest became ready. The common harness now performs the same ordinary companion tap on both builds before its unchanged pause assertions. Final capture runs passed 2/2 each, with no failures/skips. Native feature source remains at `67692ca`; all 133 recorded inputs match that accepted revision. This update adds only review evidence and documentation. No merge, distribution, physical action or new time estimate is recorded.

The two unresolved native Duo hidden-photo methods stop at their landscape precondition before product-layout assertions; StoreKit timeout remains unresolved. Required shared hardware acceptance and PR readiness remain open.


### Control visibility review fixes — 2026-10-24

Source `9f0cc83c619058a252d690187823f34d86c65abd` fixes the two independent-review findings on PR #31: More survives unfold during playing playback, and a division change preserves scheduled blackout darkness. Both defects reproduced on reviewed head `534e380` plus an explicit DEBUG portrait-division fixture before the fix. Main `c3614aa` was already integrated; no base merge was necessary.

Focused iPad: 58 logic + 10 UI pass, one AX5 diagnostic fails at an XCTest element gesture. A collection-view gesture follow-up fails the same empty-visible-frame condition. The final observed-coordinate AX5 diagnostic passes text scaling, actual 10s selection and dismissal. Ordinary iPhone: 62 pass, 0 fail/skip, reusing test products. Original failed runs and historical captures remain retained. The suspected Dynamic Type cap is not reproduced (heading accessibility height 44 at Large, 151 at AX5, confirmed visually); no production text change was made.

The [review report](review/duo-2026-10-24/README.md) and sanitized provenance contain fixture labels, source/capture hashes and exact result boundaries. New native Duo fold detection/acceptance and a new full native suite are not claimed. Historical native failures remain open; physical follow-up is TestFlight-only. No hardware discovery/control/install/provisioning, upload, merge or release occurred.

Status: source fixes and focused Simulator checks complete; fresh independent review remains required; PR stays draft and unmerged. Active work estimate: about 20 minutes, excluding unattended runtime and resource-lease waits.


### More presentation during scheduled blackout — 2026-10-24

Additional user-approved fix at `80fddd95103e4140db8f233eabe8580c3f697ec3` preserves an already-open More panel when the schedule enters blackout, while retaining hidden ordinary controls. Closing More immediately leaves darkness; explicit tap/escape/recede behavior still works. Reviewed head `d97cd48` plus a neutral DEBUG schedule-clock fixture reproduced the exact missing-presenter assertion (0 passed / 1 failed). The corrected source passes 33 focused iPad checks (28 logic + 5 UI), zero failures/skips. Only `SampleSlideshowView.swift` differs between the baseline and candidate native inputs. All 133 final native inputs match the validated source.

[New matched captures, fixture contract and exact limits](review/duo-2026-10-24/blackout-transition/README.md) preserve the prior repair report and failed runs. Ordinary and divided fixture cases both verify real duration selection during blackout, dark dismissal, and deliberate-tap escape/recede. Earlier fold/unfold regressions pass. This additional pass does not claim a new full-family suite or native Duo fold acceptance; physical follow-up remains TestFlight-only. The owned iPad is Shutdown; no upload, physical device action, merge or release occurred.

Status: focused repair checks complete; fresh independent review still required. Active work estimate: about 10 minutes, excluding runtime and shared-lease waits.


## Next release preparation — 2026-10-24

Status: in progress, not ready for upload or public release. Fresh managed
worktree and branch `codex/release-prep-2026-10-24` start at latest fetched
origin/main `73b85f6d7d008303d5c534c9eff0d04a433c75a9`, PR #31's merge.
Existing checkouts are preserved. Read-only ASC audit confirms public 1.6 (66),
TestFlight 1.6.1 (78), and Cloud numbers through 79. Keep the unreleased 1.6.1
train, set application build 80, and recheck for collisions before future upload.

Release notes, review notes, canonical/mirrored TestFlight notes and a
TestFlight-only hardware checklist are prepared under AppStore/Version-1.6.1.
Only open PR is #14 (conflicting historical docs); reconcile its unique 1.1 (30)
release record into current docs without merging its stale current-status text.
Its dated September 21 Ready for Distribution and owner iPhone/iPad smoke report
do not close current hardware gates.

Required local work: full iPhone/iPad/native Duo scheme with unchanged approved
exclusions, focused Book/Tabletop/control/blackout checks, Release analysis,
archive guard, locked screenshots, tooling checks and signed local archive.
Do not mark completion on failed acceptance. No new production feature or UI
redesign is included. Hardware work remains a later TestFlight-only checklist.
No upload, Cloud start, merge, App Review submission or publication is authorized.
Initial active-work estimate: 0.8 hours; final results/time will be appended.


### 1.6.1 release-preparation outcome — 2026-10-24

Preparation artifacts and draft PR #32 are ready for review; release validation
remains incomplete. Candidate 1.6.1 (80) was selected from a read-only live audit
of public 1.6 (66), latest TestFlight 1.6.1 (78) and successful Cloud runs through
79. No remote number was reserved. PR #31 merge is included in baseline
`73b85f6`; native test/archive source is clean commit `8bfb9bd`. All 133 native
input fingerprints remained unchanged through each recorded run.

Completed: app build-number sources, public/reviewer/tester notes, concise synced
TestFlight metadata, a TestFlight-only hardware checklist, reconciliation of
PR #14's unique 1.1 release record, Release Analyze, archive guard, 30 tooling
checks, plist/JSON/shell checks, locked approved galleries, signed local archive
and distribution-signed local IPA. Existing checkouts and artwork are preserved.

Ordinary iPhone full rerun and iPad each pass 254/0/4. Initial iPhone 252/2/4,
three successful two-case retries and the original failed bundles are retained.
Dedicated native Duo full run is 248/5/4. Its StoreKit retry passes 1/0/0; four
UI cases remain failed at the landscape-window precondition (two hidden-photo
reviews, More/unfold and blackout/division activation). Required native acceptance
is not marked complete and no new exclusions were introduced. Native manual
Book/Tabletop/control captures and ordinary blackout fixtures remain scoped
evidence. An interrupted shared-Simulator dismissal is excluded.

Known risks: unresolved native Duo rotation/setup and unexecuted downstream
assertions; unexplained initial ordinary iPhone intermittency; baseline legacy
landscape artwork validator expects 10 JPEGs but finds 11 (approved galleries
independently pass); runtime/toolchain warnings; unrun TestFlight hardware, real
PhotoKit, purchase/restore, iOS 15/2 GB, thermal, Guided Access and soak checks.
Exact commands/results/artifacts are linked from docs/TESTING.md. Keep PR #32
draft until the required failed gate is resolved. Recheck version/build numbers
before future upload. Main's automatic Cloud distribution makes merge a separate
owner-authorization boundary. No upload, Cloud start, review submission or
App Store publication was performed. Active-work estimate: approximately 1.5 hours for
this preparation, excluding unattended test runtime.


### Duo orientation retry and harness repair — 2026-10-24

Status: in progress after owner requested a retry and fix. The unchanged four-case
retry reproduces all four landscape-precondition failures (0/4/0). Retained
geometry shows the actual main window at 466 × 678 after the XCTest landscape
request. Evaluate a UI-test-target-only Simulator control-event transport; keep
the existing eight-second geometry predicates and every product assertion.
Normalize this fixture suite to the Duo cover display, with native Book/Tabletop
checks and TestFlight hardware acceptance still separate. No production, signing,
version or archive input change is intended. Verify the four cases, existing
round-trip rotation case, affected ordinary-family UI suites and full Duo gate.
Initial active-work estimate: 0.5 hours, excluding unattended Simulator runtime.
No upload, physical-device action, merge or publication is authorized.


### Duo release-gate repair outcome — 2026-10-24

Completed the owner-requested retry and fix at native/test/tooling commit
`4ec5f61034749ab59a205c68e54c287968057d76`. Unchanged baseline reproduces all
four landscape failures; the UI-test-only Simulator control transport makes all
four retained cases pass. The older playback landscape/swipe/portrait case also
passes and is restored to the default Duo matrix. No original product assertion
or timeout was weakened, and no new exclusion was added.

The first repaired full runs expose a separate Larger Text menu-driver issue on
iPhone and Duo: existence did not imply visibility. A first hittability correction
passes those families but exposes the iPad's inflated collection bounds. The
final driver intersects clipping ancestors and scrolls only inside the visible
menu; its stronger visibility checks and all downstream privacy actions pass on
all three families. Failed iterations remain retained.

Final complete iPhone, iPad and native Duo suites each pass 254/0/4, including
restored Duo rotation. All 134 native input hashes match committed source and
remain unchanged during every final run. The four skips remain physical PhotoKit
checks. Thirty tooling tests, shell syntax, locked artwork hashes, tester-note
sync and diff checks pass. Existing runtime/SDK warnings remain recorded.

All 85 application/project inputs still match the existing signed archive from
`8bfb9bd`; no application, version, signing or archive change was needed.
[Exact commands, source, counts, warnings and retained failures](../AppStore/Version-1.6.1/Duo-Orientation-Fix-2026-10-24.md).
The automated landscape blocker is closed; release acceptance remains incomplete
for unrun TestFlight hardware, future exact-source Cloud validation and the
existing legacy artwork-validator limitation. Keep PR #32 draft and stop before
upload/Cloud start/merge/submission/publication. Native fixture, native pose and
physical acceptance remain separate. Active-work estimate: about 0.6 hours,
excluding unattended runtime. Original checkout remains preserved.


### Artwork-validator reconciliation and complete gallery — 2026-10-24

Completed the owner's requested artwork fix. The validator's iPad landscape
source count was stale at ten instead of eleven, and its iPad final-gallery
inventory still named an older ten-card treatment instead of the approved seven.
Corrected both explicit inventories, added the six approved iPhone and six
current Duo cards (with card 4's closed-display dimensions), and included the
current Duo approval file in the standard locked-artwork check. Strict count,
filename, dimensions, opacity, uniqueness and hash checks remain enforced.

Validation passes for 86 screenshots, the IAP review image, app icon and all 23
existing approval hashes. A valid disposable fixture passes; seven invalid
fixtures are rejected for extra/missing/misnamed/duplicate images, dimensions,
alpha and the sixth current Duo card's approval hash. Thirty existing tooling
tests, shell syntax, tester-note sync and diff checks pass. All 162 tracked
artwork files are unchanged. The complete 19-card gallery is linked from the
release README; the local interactive copy embeds the exact approved JPEG bytes.
All 19 images decode, navigation/download links and mobile layout pass browser
checks. These are retained approved cards, not new build-80 captures.

All 85 app/project inputs still match the signed archive; app and test sources
match the prior three passing full Simulator suites. No new native build or test
run is necessary for these asset-tooling/docs changes. Hardware acceptance stays
unrun and TestFlight-only; PR #32 remains draft. No upload, Cloud start, physical
device action, merge, App Review submission or production publication occurred.
[Commands, results and review links](../AppStore/Version-1.6.1/Artwork-Verification-2026-10-24.md).
Active-work estimate: approximately 0.3 hours. Release acceptance remains pending
hardware and the future exact-source distribution audit.


### Build 80 screenshot parity and selective refresh — 2026-10-24

Status: in progress after the owner requested a comparison of every visible
interface with build 80 and refresh of outdated captures. Use the three dedicated
FrameWink QA Simulators and verified existing 1.6.1 (80) Debug products; retain
all approved original galleries and locks. Capture actual current UI, compare
every card, and compose only necessary replacements into a version-specific
review set. Preserve app/project/signing inputs and the signed archive. No
upload, Cloud start, physical-device action, merge, App Review submission or
production publication is authorized. Initial active-work estimate: 0.5 hours.

### Build 80 screenshot parity outcome — 2026-10-24

Completed the requested comparison of all 19 visible interfaces. Seven cards
were outdated: iPhone 3/5/6 (× close controls and caption background), iPad 5/6/7
(× controls and sample caption), and Duo 6 (caption background). The two Duo
picker/timing cards already match current UI. Twelve cards retain approved
bytes. Version-specific review outputs and nine native render sources are in
`AppStore/Version-1.6.1/`; all 162 prior artwork files and all approval locks stay
unchanged. No Book/Tabletop marketing redesign or extra card was added.

Captured verified existing 1.6.1 (80) products on an isolated fresh Pro Max and
the dedicated iPad/Duo QA Simulators. The original smaller-Pro resolution probe
and initial inner-landscape probe are retained. The capture driver's storage
scroll stopped too early; it now waits for both buttons using the same three
scrolls and original assertions. Complete marketing capture tests pass 1/0/0
on iPhone and iPad with stable gate fingerprints. The final iPad 9:41 capture
also passes but records a global artwork-script drift flag; all native app/test
inputs match the clean passing captures. That flag remains recorded explicitly.

Visual review caught a PNG LeftBottom tag causing double rotation in the first
iPad composition. Auto-orient once, tag TopLeft, and regenerate all three iPad
replacements; the release generator now rejects the original invalid state.
Final validation passes 105 screenshots, IAP review, icon, 23 prior approval
hashes, 19 candidate hashes and nine source hashes. Thirty tooling tests, shell
syntax, tester-note sync and diff checks pass. The complete local gallery has
19 decoded images and seven working original/current comparisons, with keyboard,
download and mobile checks. All 85 app/project fingerprints match the unchanged
signed archive. Only the previously excluded marketing class changed in native
test source; no full native matrix was repeated for this follow-up.

[Per-card decisions, commands, failures, checks and limitations](../AppStore/Version-1.6.1/Screenshot-Parity-2026-10-24.md).
Keep PR #32 draft for artwork review and pending TestFlight-only hardware
acceptance. Existing checkouts remain preserved. No upload, Cloud start,
physical-device action, merge, App Review submission or production publication
occurred. Owned capture Simulators were shut down with data retained.
Active-work estimate: approximately 0.6 hours, excluding unattended capture and
render time. Existing runtime/SDK warnings and future distribution checks remain.

### Website pricing navigation — 2026-12-04

The shared desktop and mobile headers use native fragment navigation to reach
the Free Smart Reel and Lifetime comparison at `/#plans-heading`. Website lint,
41 website tests, and the production build passed. In Chrome and WebKit,
activating Pricing from the homepage or Support scrolls to and focuses the
heading, including when the starting URL has a query string. The next Tab
reaches the App Store link. The fragment also works with JavaScript disabled.

Pricing now scrolls immediately so the mobile menu can collapse without sending
the focused heading above the viewport. The local Chrome and WebKit checks passed
at phone and desktop widths, including a delayed-script run from Support.

### Website guide links and analytics — 2026-12-27

Added the iPad setup guide and selector after the three setup steps. The four
public web routes count page views through Vercel Web Analytics. Previews,
TestFlight, unknown routes, queries and fragments stay out of the reports.
The native app and its photos remain outside this integration.

Website tests (43), lint and a production build passed. Chromium and WebKit
verified mobile and desktop links and client navigation with a local analytics
stub. The initial build flagged the existing Next.js version for an update.
The CI build succeeded without dependency changes. Confirm live page views
after deployment. Estimated active work for this site was about 20 minutes.

The review follow-up excludes visits with an external referring path before
loading the analytics client. Direct visits, origin-only referrals and internal
navigation still count. Website tests (44) and lint passed. The production
build passed on retry with the existing Next.js advisory. The follow-up took
about five minutes for this site. Production delivery remains to be verified.

### Website dependency upgrade — 2026-12-27

Upgraded Next.js and its lint plugin from 16.4.2 to 16.5.3. The plugin still
calls `globSync` for project roots, so the local adapter remains in place.
Updated the development-only TypeScript ESLint packages and related lockfile
entries to clear the remaining audit findings. React, website content, and
native app code are unchanged.

On Node 24.16.0, a clean install passed all 44 website tests, lint, and the
production build. Both full and production-only audits reported zero findings.
Chromium and WebKit at 390 and 1440 pixels verified the public routes, images,
guide links, themes, menu, pricing navigation, and page views with an intercepted
analytics client. The beta and missing pages stayed out of analytics. The
production deployment remains on the previous version pending review and merge.
Estimated active work was seven minutes.

### Support links for iPad setup — 2026-12-27

Added a Quick help answer with a direct link to the Apple Photos slideshow
instructions and a link to the iPad setup selector. On Node 24.16.0, the
website passed `npm test` (45 tests), `npm run lint` and `npm run build`.
Chromium and WebKit rendered both links in the local production build at
mobile and desktop widths. Both destinations and the slideshow section
were verified against the live guide pages. After review, changed the link
to “start a slideshow” because repeat controls vary by iPadOS version. The
regression test caught the old wording. The website checks passed again,
including keyboard and touch navigation to the guide. No native app behavior
changed. Estimated active work was seven minutes.
