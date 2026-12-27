# Decision log

Change a decision only with an explicit product reason. Add the replacement and
date; do not silently rewrite historical decisions during implementation.

## D-001 — Compatible older iPads, not every old iPad

- **Decision:** Minimum deployment target is iPadOS 15.
- **Reason:** Supports many useful older iPads while remaining compatible with
  current App Store tooling. iOS/iPadOS 9–14 support would greatly expand test
  and maintenance cost.

## D-002 — One native app, Apple frameworks only for MVP

- **Decision:** SwiftUI plus UIKit, PhotoKit, PhotosUI, Vision, StoreKit 2, and
  Foundation. No production dependency package in the MVP.
- **Reason:** Keeps build, privacy, binary, compatibility, and maintenance risk
  small.

## D-003 — Value before permission

- **Decision:** First launch uses bundled sample photos. PHPicker creates the
  personal preview without broad library authorization.
- **Reason:** Lets users understand the product before a sensitive permission
  request.

## D-004 — Chosen scope before full-library autonomy

- **Decision:** Curation starts from picker-selected photos or an explicitly
  selected album. It does not automatically display an unrestricted library.
- **Reason:** Prevents emotionally unsafe or embarrassing selections and makes
  algorithmic review manageable.

## D-005 — Free Smart Reel, paid Wall Mode

- **Decision:** Free creates one excellent 30-photo reel from up to 100
  candidates. Paid unlocks automatic freshness, scale, schedules, and durable
  wall behavior.
- **Reason:** Free demonstrates the differentiator; paid solves the ongoing
  appliance job.

## D-006 — $9.99 non-consumable unlock

- **Decision:** Plan one $9.99 US lifetime Wall Mode non-consumable rather than a
  subscription or separate paid app.
- **Reason:** Fits a finite local utility, preserves one listing/review history,
  and leaves more support margin than a $3.99–$4.99 unlock.

## D-007 — Heuristics and public Vision before custom ML

- **Decision:** MVP curation uses metadata, conventional image signals, and
  public Vision requests. No custom Core ML model initially.
- **Reason:** The key risk is product selection and UX, not model novelty. A
  custom model is justified only after labelled comparisons demonstrate a gap.

## D-008 — Privacy claim is app-specific

- **Decision:** Say the app never uploads and has no server. Do not state that
  the user's overall Photos library never uses iCloud.
- **Reason:** Apple Photos may download optimized assets from iCloud.

## D-009 — No ambient-light claim

- **Decision:** Use system Auto-Brightness, user controls, and time-based visual
  dimming. Do not access the camera as a light meter.
- **Reason:** Direct ambient lux is unavailable to an ordinary consumer app;
  camera permission and capture would conflict with privacy and reliability.

## D-010 — Guided Access is assisted, not automated

- **Decision:** Provide an OS-aware checklist and status messaging. Do not claim
  one-tap kiosk activation or guaranteed relaunch after reboot.
- **Reason:** Consumer Guided Access is manually started; persistent managed
  Single App Mode requires supervision/MDM.

## D-011 — Open source is a trust choice, not the moat

- **Decision:** Keep the implementation compatible with later public source
  release, but choose a license and trademark policy before publishing.
- **Reason:** Source visibility can substantiate privacy. Demand, UX, curation,
  reliability, support, and App Store convenience—not secret code—drive value.

## D-012 — FrameWink uses the Jenny Media app identity

- **Decision:** Product name `FrameWink`, app identifier
  `media.jenny.FrameWink`, test identifier `media.jenny.FrameWinkTests`, and
  Jenny Media LLC Apple Developer team `5736QK4NZX`.
- **Reason:** These are the owner-confirmed production identity and signing
  values; placeholder identifiers must not reach cloud or release builds.

## D-013 — Xcode Cloud is the release builder

- **Decision:** Xcode Cloud performs the authoritative archive and distributes
  successful builds to TestFlight. Its automatic Validation workflow performs
  static analysis without a Test action. The shared iPhone and iPad test suite
  runs locally before release changes merge. Local archives are not the
  release-upload procedure.
- **Reason:** Keeps signing and distribution reproducible in Jenny Media's
  managed CI/CD path while avoiding repeated, slow hosted Simulator matrices.
  Local testing uses one deliberate iPhone destination and one deliberate iPad
  destination, which makes failures reproducible and keeps the cloud workflow
  focused on source analysis and release distribution.

## D-014 — The app shell is content-first, not mode-first

- **Decision:** The main experience has one prominent next action, at most one
  contextual secondary action, and one `More` menu. `Wall Mode` and `Strict
  Offline` are no longer user-facing modes. The paid product is presented as
  `FrameWink Lifetime`; its automatic album and mounted-iPad capabilities are
  features of the same frame experience. Album choice persists across launch,
  and iCloud-backed album items may download normally through Apple Photos.
- **Reason:** Physical testing showed that mode terminology, eight visible
  controls, a technical offline policy, and a configuration-heavy setup screen
  obscured where to start. A Photos-like choose-then-play path better serves the
  product's simple-frame goal without removing review, privacy, or advanced
  controls.

## D-015 — Frame playback responds to the window without becoming a dashboard

- **Decision:** Keep iPad window resizing supported. FrameWink uses the current
  scene geometry to reflow the current photo into a compact single-photo page,
  an occasional compatible wide pair or adaptive tall stack, or an entitled
  large-window Mosaic.
  Reflow preserves a stable photo anchor, playback state, remaining interval,
  and display history. Frame Mode asks iPadOS to hide system chrome, shows its
  gesture hint only briefly, and uses restrained dissolves plus subtle
  single-photo motion that respects Reduce Motion.
- **Reason:** iPad multitasking is a platform behavior and a useful frame
  capability. A geometry-driven presentation feels native and predictable;
  preserving the current photo avoids treating a resize as navigation or
  forcing the user to prepare photos again.

## D-016 — Automatic albums become playable at ten prepared candidates

- **Decision:** A newly selected automatic album prioritizes a date-spanning
  ten-candidate batch, publishes the curated result immediately, refines it at
  thirty candidates, and replaces it again after the complete album finishes.
  Album selection uses a responsive, Photos-familiar cover grid rather than a
  text-only list. Cover thumbnails load independently and never block album
  metadata from appearing.
- **Reason:** Five candidates can collapse to only a few pages after quality,
  duplicate, and pairing decisions, while thirty makes a user wait longer than
  necessary. Ten provides a credible first frame quickly; the later stages
  preserve curation depth without withholding playback.

## D-017 — Motion and tall stacks stay geometry-driven and restrained

- **Decision:** Single cropped photos use a deterministic Living Photo path
  chosen from face-safe zoom, zoom-out, and subtle pan variants. Motion reaches
  a meaningful endpoint within the slide interval, stops for pause, Reduce
  Motion, multi-photo pages, and interactive resize, and never adds a user
  configuration surface. Automatic page changes dissolve; manual previous and
  next use a small directional transition. Automatic tall layouts retain two
  landscapes in ordinary portrait windows, use three only when the viewport is
  tall enough, and cap exceptionally narrow/tall windows at four with at least
  220 points of height per photo and safe-crop fallback.
- **Reason:** The prior 2.5% centered zoom usually ended after the slide had
  already changed and looked static. Stage Manager can also create much taller
  aspect ratios than a full-screen iPad. Deterministic bounded motion adds life
  without becoming a slideshow-effects panel, while adaptive stacks use those
  unusual windows without producing unreadable postage stamps.

## D-018 — Collages earn their space; photo actions use system sharing

- **Decision:** Every multi-photo placement must either use a subject-safe
  full-bleed crop or occupy at least 78% of its tile when fitted. If a Mosaic
  group cannot meet that standard, FrameWink retries with fewer photos and then
  falls back to a single-photo page. Long-pressing an individual displayed
  photo offers Apple's system share sheet for that image. FrameWink does not
  claim a `Show in Photos` action because PhotoKit has no supported public API
  for opening one arbitrary `PHAsset` in the Photos app.
- **Reason:** A collage should feel intentionally composed rather than expose
  large black bands, but subject preservation is more important than forcing a
  layout. System sharing is familiar, available on iPadOS 15, and avoids a
  brittle private Photos deep link.

## D-019 — Frame controls use one direct, anchored panel

- **Decision:** The playback `More` button opens a native Frame Controls
  popover with directly visible display-style and slideshow-speed choices.
  The panel stays open after either choice so a user can make several related
  adjustments, and keeps Share and Exit Frame nearby.
- **Reason:** A cascading menu makes common adjustments require repeated taps
  and hides the current selections. One small anchored panel preserves the
  quiet frame surface while making the useful advanced controls scannable and
  adjustable in a single tap.

## D-020 — The MVP and first release remain iPad-only

- **Decision:** Keep device family 2 and the iPad-focused product contract for
  the MVP and first App Store release. Evaluate an iPhone adaptation after the
  iPad experience and release path are validated; do not silently widen the
  current target.
- **Reason:** FrameWink is positioned around reusing an idle iPad as a mounted
  or tabletop frame. iPhone support would add narrow-screen interaction,
  collage, permission, purchase, screenshot, and device-test work while doing
  little to reduce the remaining iPad release risks. It may still be valuable
  later as a portable frame or companion experience, but that requires its own
  product decision and acceptance matrix.

## D-021 — Automatic albums use progressive PhotoKit browsing

- **Decision:** Publish album names and estimated counts as soon as PhotoKit
  returns collection metadata. Discover cover candidates only for visible or
  nearby tiles, then request bounded local thumbnails before allowing an iCloud
  fallback. Keep PHPicker as the system UI for user-selected individual photos;
  do not substitute it for automatic-album selection.
- **Reason:** PHPicker provides a private, familiar photo-selection interface,
  but it returns the assets a person selected rather than a persistent album
  source that FrameWink can refresh. Eagerly scanning cover candidates for every
  PhotoKit collection delayed the entire custom browser. Separating metadata
  from covers makes the catalog useful first and lets imagery fill in
  progressively without widening access or inventing a private Photos link.

## D-022 — Frame playback has a receding one-tap exit

- **Decision:** When playback controls are visible, include a compact top-right
  close button that exits Frame Mode directly. It follows the existing control
  visibility timer and disappears while the Frame Controls panel is open. Keep
  the labelled Exit Frame action in that panel as the explicit alternative.
- **Reason:** Requiring a user to discover More and then Exit Frame makes the
  most important escape path unnecessarily obscure. A transient top-right
  control is familiar on compact devices, remains quiet during playback, and
  avoids the iPad's top-leading window-control region.

## D-023 — Scene sharing is one action

- **Decision:** Frame Controls exposes exactly one share action. It is labelled
  `Share Photo` for a single-photo scene and `Share Photos` for a multi-photo
  scene, and sends every currently displayed scene photo to Apple's system
  share sheet together. Long-press remains the precise way to share only one
  touched photo from a multi-photo scene.
- **Reason:** Splitting a collage into `Share Featured` and `Other Photos`
  required users to understand an internal hierarchy that is irrelevant to
  sharing. One scene-level action follows the visible composition, while the
  existing photo-level gesture preserves control without adding another
  button.

## D-024 — Presentation is automatic and timing uses literal durations

- **Decision:** FrameWink no longer exposes Fit, Fill, Auto, or Mosaic as user
  choices. The responsive layout engine selects the safe composition for the
  current photos and window. Frame Controls contains only the literal timing
  choices `10s`, `30s`, `1m`, and `5m`, with `30s` selected by default, plus
  one scene-level Share action. The direct top-right close control is the sole
  Frame Mode exit; Exit Frame is removed from the panel. Frame Settings no
  longer duplicates album selection, review, layout, timing, or manual refresh.
  It keeps the optional night schedule behind progressive disclosure, concise
  mounted-iPad guidance, and local data-removal controls. Existing saved source
  and album data are preserved while legacy layout and timing values migrate to
  the supported automatic presentation. This supersedes D-019 and the panel-
  exit portion of D-022.
- **Reason:** Physical use showed that layout names, duplicated settings, and
  subjective timing labels made a simple photo frame feel configurable rather
  than effortless. Literal durations remain easy to compare, while automatic
  responsive composition already has enough context to make the layout choice
  better than a persistent manual override.

## D-025 — Hand-picked collections hold 500 candidates and prepare progressively

- **Decision:** Free individual-photo selection supports a total of 500
  app-controlled display copies across picker sessions. A first Smart Reel is
  generated from ten imported candidates while the remaining import continues;
  later checkpoints refine the result, and the active reel contains up to 100
  recommendations drawn from the full collection. Import remains sequential,
  cancellable, storage-guarded, and bounded for older iPads. Paid automatic
  albums continue to consider their full eligible album. This supersedes only
  the 100-candidate/30-selection limits in D-005.
- **Reason:** One hundred photos is unnecessarily restrictive for a long-lived
  frame and made repeated discovery shallow. A bounded 500-photo collection
  feels substantially broader without pretending PHPicker copies are free in
  storage or memory. Progressive preparation preserves a quick first result,
  while a 100-photo recommendation set provides variety without loading every
  stored photo into playback at once.

## D-026 — Sample Photos use ten sanitized publisher-supplied photographs

- **Decision:** Replace the three generated landscape examples with ten
  publisher-supplied photos: seven landscape and three portrait. Bundle only
  auto-oriented, display-sized JPEG derivatives with embedded metadata removed;
  keep originals outside the repository and unmodified. Test every catalog
  entry for decoding, exact dimensions, uniqueness, and absence of private
  metadata.
- **Reason:** Three photos repeated too quickly and did not demonstrate
  portrait pairing or the breadth of the responsive frame. Ten provides useful
  variety while remaining modest for older 2 GB iPads. JPEG derivatives make
  the complete set smaller than the former three PNGs, and stripping metadata
  prevents GPS, device, creator, and capture details from entering the public
  repository or app bundle.

## D-027 — Duration controls acknowledge the first tap optimistically

- **Decision:** Frame Controls binds duration changes directly to the playback
  coordinator and persistence callback, while keeping only a panel-lifetime
  interaction override so the selected appearance updates in the same tap. Do
  not synchronize a second durable selection state from the parent. Give every
  duration a 48-point touch target, reserve stable checkmark space, and use
  restrained press feedback that respects Reduce Motion. Compact sample
  captions use viewport-aware type and bottom clearance so the setup card does
  not cover them.
- **Reason:** Synchronizing two independent duration values allowed a parent
  redraw to restore the previous appearance between taps, and the old 38-point
  controls were easier to miss. An optimistic visual override acknowledges the
  gesture immediately while the binding remains the source of truth. Stable
  geometry and larger targets make the literal duration choices feel like
  native controls without adding another menu or setting.

## D-028 — Playback and modal controls use native Photos-familiar roles

- **Decision:** The visible playback bar contains direct scene Share,
  pause/play, and More actions. Horizontal swipes remain the primary previous
  and next interaction, with equivalent named VoiceOver actions on every photo.
  Frame Controls contains only a native four-option segmented Photo Duration
  picker in a system Form and a cancellation-position Close action. Dismiss-only
  Photos, Privacy, and review sheets also use leading Close actions; the import
  status is a native modal Form instead of an app-owned blocking card. Home menu
  commands use labels and grouped symbols, local album-cover loading uses quiet
  placeholders while real iCloud work retains progress, and `Never Show Again`
  uses a native destructive control with a five-second durable Undo. This
  supersedes D-023 and D-024 only for Share placement, and D-027 only for the
  custom duration-button presentation; their state and timing behavior remain.
- **Reason:** A direct scene share is more discoverable than hiding it behind
  More, while visible previous/next arrows duplicate the finger-following swipe
  and make the playback surface busier. Native segmented controls, toolbar
  roles, Forms, and loading semantics match familiar Apple interaction and
  accessibility behavior. Undo makes curation mistakes immediately reversible
  without weakening the persisted hard veto after the affordance expires.

## D-029 — FrameWink ships as one universal iPhone and iPad app

- **Decision:** The first release supports device families 1 and 2 with a
  minimum iOS/iPadOS version of 15, superseding D-020. iPad remains the primary
  large-display and mounted-frame experience. Compact iPhone windows prioritize
  one readable photo and use the same private photo sources, curation,
  entitlement, and automatic layout engine. Direct Debug and Release app builds
  query the production lifetime-product identifier through Apple's sandbox or
  production environment; the checked-in `.storekit` fixture retains its
  separate local identifier for the scheme's Test action and isolated StoreKit
  tests; normal Run does not attach it. A missing product can be retried from
  the paywall without relaunching.
- **Reason:** Physical compact-layout testing showed the adaptive interface is
  useful as a portable iPhone frame, and the owner explicitly chose universal
  support. The prior iPhone purchase failure was not a compact-UI limitation:
  the temporary installed Debug build queried a fixture-only identifier without
  an attached StoreKit Test session. Separating isolated tests from direct
  device builds preserves deterministic automation while enabling real sandbox
  product loading on both device families.

## D-030 — Compact portrait crops require comfortable important-content placement

- **Decision:** On a portrait cell with aspect ratio 0.62 or narrower, a Fill
  crop is acceptable only when every combined face/saliency bound retains at
  least a 7% visible edge inset and its center lies within 18% of the cell
  center along each cropped axis. If the source boundary makes that placement
  impossible, use the whole-photo Fit presentation. Keep the decision
  automatic and do not add a crop-position or display-style control. Wider
  layouts retain the established face-safe visibility rule.
- **Reason:** A crop can technically preserve every detected face pixel while
  still leaving a head pinned to, or visually cut by, a narrow iPhone edge.
  Centering sometimes requires pixels that do not exist outside the original
  photo. Whole-photo Fit is the honest fallback: it preserves the photographer's
  composition and avoids asking the user to repair individual scenes.

## D-031 — Compact single photos retain most of their source

- **Decision:** A compact single-photo page may use Fill only when its
  normalized crop retains at least 70% of the original source area. Otherwise
  use whole-photo Fit. Apply this geometry-only gate before relying on Vision,
  so photos without a detected face or saliency rectangle receive the same
  protection. D-030 remains an additional subject-placement requirement for
  narrow portrait crops that pass this source-retention gate. Multi-photo
  composition keeps D-018's separate crop/occupancy policy.
- **Reason:** An ultra-wide moon photo displayed on a portrait iPhone retained
  roughly one quarter of its source, and wide iPhone playback could also cut
  architectural tops from ordinary landscape photos. Visibility tests cannot
  help when Vision returns no useful region. A bounded crop-loss rule is
  deterministic, orientation-independent, and preserves the native Photos-like
  choice to letterbox an incompatible image rather than over-zoom it.

## D-032 — The production icon uses a clean gallery-frame mark

- **Decision:** Replace the ornate scalloped FrameWink icon with the selected
  clean-gallery iteration: a thick ivory frame, coral half-sun, sage and teal
  hills, and one restrained gold wink glint on a midnight-indigo field. Keep
  the generated alternatives and exact prompt under `Design/AppIconIterations/`
  as design history, while shipping only the normalized opaque 1,024-pixel
  master from the asset catalog.
- **Reason:** Side-by-side full-size and 32-pixel review showed the clean frame
  has the clearest silhouette and product hierarchy. It remains recognizable
  at Home Screen size without camera imagery, typography, or fine decoration,
  and it preserves the warm private-frame identity of the previous mark.

## D-033 — The first release supports iPhone and iPad only

- **Decision:** Ship and support FrameWink only on iPhone and iPad. Keep Mac
  Catalyst and Designed for iPhone/iPad on Mac disabled in the Xcode target.
  Set `SUPPORTS_XR_DESIGNED_FOR_IPHONE_IPAD = NO` for Debug and Release so the
  binary is not offered as a compatible iPhone/iPad app on Apple Vision Pro.
  Keep public Apple-silicon Mac and Apple Vision Pro availability disabled in
  App Store Connect, and keep both corresponding platform-testing options
  disabled for `Jenny Media Internal`. Apple reporting the iOS build as
  technically compatible does not expand the supported platform contract.
- **Reason:** FrameWink's interaction, Photos behavior, window adaptation,
  mounted-display guidance, screenshots, automation, and physical acceptance
  are designed and verified for touch-first iPhone and iPad use. Enabling Mac
  or Vision Pro would create a larger review, QA, accessibility, commerce, and
  support surface without a deliberately designed experience.

## D-034 — The public website shares the repository but not the app pipeline

- **Decision:** Keep the public FrameWink website in this repository under
  `website/`, deploy that directory as a separate Vercel project, and use
  `https://frame.jenny.media` as its canonical origin. Keep the site static and
  free of accounts, forms, advertising, and tracking cookies. Since December
  27, 2026, allow Vercel Web Analytics for public website page views only.
  Exclude TestFlight, previews, query strings, and fragments. The native app
  remains free of analytics. Configure
  Vercel to deploy only website-relevant changes and Xcode Cloud to ignore
  website-only changes.
- **Reason:** Product, privacy, support, and release language should evolve from
  one reviewed history. Independent build roots and path filters provide that
  consistency without making website edits consume Xcode Cloud builds or
  introducing a developer service into the local-first iOS product.

## D-035 — FrameWink Lifetime launches at $4.99

- **Decision:** Supersede D-006's planned $9.99 price and set one permanent
  $4.99 U.S. base price for the FrameWink Lifetime non-consumable. Preserve the
  same paid scope and Family Sharing policy. Experience real conversion,
  retention, support, and review feedback at this price before considering a
  future change.
- **Reason:** FrameWink is a new, unrated product with a generous free reel, and
  its closest current one-time smart-frame competitor also charges $4.99. This
  price lowers first-purchase friction without reducing the product to a $2.99
  utility or introducing a subscription, countdown, or artificial sale.

## D-036 — Publisher photography expands the bundled sample reel

- **Decision:** Keep the original ten display-sized sample photographs and add
  ten new publisher-supplied travel and nature photographs. Normalize every new
  derivative to an ordinary metadata-free sRGB JPEG with a maximum 2,048-pixel
  edge. Preserve the existing portrait samples so the sample reel continues to
  exercise automatic portrait pairing. Use the new landscape set for the
  deterministic frame, Mosaic, review, album, and website capture scenarios.
- **Reason:** The expanded set makes the first-run reel brighter and more varied
  without using third-party media or exposing full-resolution originals. A
  bounded derivative pipeline keeps private GPS/camera metadata out of the app
  and repository, avoids a JPEG XL runtime dependency, and limits bundle growth.

## D-037 — Album availability is independent from eligible-photo counting

- **Decision:** Keep every supported Photos album visible in the automatic
  album chooser, including Favorites. Publish album metadata first, then count
  eligible still photos sequentially off the UI actor. Videos, hidden photos,
  and screenshots do not contribute to the displayed count. An album with zero
  eligible photos remains visible but cannot be selected, and explains why.
  Add a defensive Favorites source backed by PhotoKit's favorite-image query
  when the system omits the Favorites smart-album collection. Present Favorites
  first with a heart symbol, then sort the remaining albums alphabetically. Use
  a Photos-familiar title overlay, but keep FrameWink's filtered eligible count
  below the thumbnail. Show selection with a top-left checkmark and outline so
  it never replaces the top-right Favorites heart.
- **Reason:** A mixed photo/video album should not disappear merely because
  FrameWink displays still photos, and PhotoKit's estimated collection count
  can include media FrameWink will not use. Progressive, bounded metadata work
  preserves a responsive chooser while making the count and selection state
  match the photos the frame can actually prepare.

## D-038 — Source actions are direct and review describes the displayed set

- **Decision:** Put `Choose Photos` or `Add Photos`, `Choose an Album` or
  `Change Album`, and `Review Frame Photos` directly in the home More menu.
  Offer `Switch Photo Source` only when more than one source exists, and keep
  that sheet limited to selecting the active source. Rename review from
  suggestion terminology to `Photos in This Frame`; state how many photos will
  appear, identify their source, explain that `Never Show Again` changes only
  FrameWink, retain a five-second Undo, and show a persistent `Hidden from
  Frame` entry whenever exclusions exist. That destination allows one photo or
  all photos to be eligible again, including after the Undo window or an app
  relaunch. Both review grids anchor their actions to the fixed card bounds,
  independently of the source photo's aspect ratio.
- **Reason:** A generic Photos sheet added an unexplained intermediate step to
  common tasks, while `Review Suggestions` implied optional recommendations
  even though every item was already eligible to play. Direct verbs reduce the
  path by one tap, and outcome-based review language makes both the effect and
  reversibility of exclusion clear without exposing implementation details.
  Keeping actions outside the image's intrinsic layout prevents portrait or
  unusually wide photos from pushing the control into clipped content.

## D-039 — The lifetime purchase action remains explicit without product metadata

- **Decision:** When StoreKit has loaded the product, label the primary action
  with Apple's localized price. While product metadata is unavailable, keep an
  explicit `Purchase FrameWink Lifetime` primary action that attempts the real
  StoreKit purchase flow; keep `Restore Purchases` as a separate secondary
  action. Never substitute a generic retry control or hard-code a regional
  price.
- **Reason:** A metadata-loading failure should not make the paywall look as if
  it has no purchase action. StoreKit can retry product loading as part of the
  purchase request, and Apple's confirmation sheet remains the source of truth
  for the exact localized price and final consent.

## D-040 — The local StoreKit catalog is test-bundle only

- **Decision:** Exclude `FrameWink.storekit` from the application target while
  retaining its explicit membership in `FrameWinkTests`. Development-signed
  physical builds use the production product identifier and Apple's sandbox;
  local StoreKit fixtures are activated only by the shared scheme's Test action.
- **Reason:** The test catalog uses a deliberately different `.local` product
  identifier and is not production app content. Keeping it out of the app
  bundle makes that boundary explicit and prevents a test fixture from shipping,
  even though the subsequent build 27 device test established that the catalog
  was not the cause of Apple's empty sandbox product response.

## D-041 — Photo choices describe outcomes instead of source types

- **Decision:** Supersede D-038's direct photo-source menu actions with one
  `Choose What Plays` destination. Present `Pick Individual Photos` and
  `Use an Album` together with plain-language explanations, display the active
  choice with a native checkmark, show the album choice as locked when Lifetime
  is unavailable, and keep bundled `Sample Photos` in a separate section.
  Preserve direct current-source maintenance on the home card as
  `Add More Photos` or `Choose a Different Album`. Keep
  `Review Photos in This Frame` as a separate More-menu action.
- **Reason:** `Add Photos`, `Change Album`, and `Switch Photo Source` appeared
  as overlapping commands and required users to understand FrameWink's source
  model before choosing an outcome. One explanatory chooser makes the durable
  difference clear, while the contextual home action avoids adding a tap to
  routine maintenance.

## D-042 — Automatic albums keep a bounded set of display copies

- **Decision:** Continue considering every eligible photo in the chosen paid
  album, but treat downloaded display JPEGs as a disposable working set. After
  each preparation checkpoint that crosses a 512 MiB image-cache target, finish
  analyzing the prepared candidates, retain the current reel's images, and
  discard other downloaded copies while keeping their asset metadata and
  revisioned curation signals. Restore an evicted image from PhotoKit when a
  later reel or review needs it. Pause new album downloads below 512 MiB of
  available device storage. Show per-source app photo-data sizes and offer
  `Free Up Album Space` without changing the chosen album or Apple Photos.
  Individually selected photos remain durable until the user explicitly deletes
  them. Run both full-data deletion paths away from the main thread.
- **Reason:** An album with thousands of eligible images can make an unbounded
  display cache occupy gigabytes even though the frame shows at most 100
  recommendations at a time. A rolling image set preserves the full candidate
  pool and current playback while making storage use visible and recoverable.
  File deletion on the main thread caused a visible app pause.

## D-043 — One explicit photo-data reset and one safe cleanup

- **Decision:** `Privacy & Data` has one destructive `Delete All FrameWink
  Photos` action instead of separate imported-photo and album-delete buttons.
  Its confirmation names every consequence: imported copies, current reels,
  automatic-album downloads and chosen album, saved frames using those photo
  sources, analysis, and `Never Show Again` choices are removed; Apple Photos is
  untouched. Sample-only saved frames remain. Keep `Free Up Unused Space`
  as a separate safe action that clears old working files and unused album
  copies while keeping the active reel, selected photos, and album. Continue
  automatic pruning and abandoned-file cleanup without user intervention.
- **Reason:** The two deletion buttons appeared to offer the same result while
  affecting different selections. One clear reset makes its cost visible;
  routine storage recovery must preserve the photos the user chose.

## D-044 — Storage actions show persistent, honest progress

- **Decision:** Show a labeled linear indeterminate progress bar for each
  manual storage action. Keep it visible for at least two seconds, or until
  measurement and deletion finish if they take longer. Update the displayed
  storage total at completion. Do not invent a percentage for filesystem and
  PhotoKit work with no reliable byte-progress signal.
- **Reason:** A fast cleanup previously refreshed the screen so quickly that
  the user could miss the operation state and result.

## D-045 — Retain a few recently used album downloads

- **Decision:** Keep the chosen album and up to two recently selected albums in
  one shared automatic-album cache. Reuse the same downloaded copy when an asset
  belongs to multiple albums. Keep the existing 512 MiB image target across all
  retained albums, evicting the oldest inactive images first and protecting the
  current reel. A fourth album removes the oldest album membership and its
  unshared copies at the next sync commit. Manual `Free Up Unused Space` removes
  all inactive and unused current-album downloads even below the target, while
  retaining metadata and individually picked photos.
- **Reason:** Switching among a few albums should reuse local images when space
  allows, without returning to unbounded downloads or weakening explicit
  cleanup. The existing single-album cache migrates into the recent-album index.

## D-046 — Raise the album image target when storage allows

- **Decision:** Allow up to 1 GiB of downloaded album images across the three
  recent albums when free device space plus existing album image bytes totals
  at least 3 GiB. Otherwise use the original 512 MiB target. Keep the 512 MiB
  minimum free-space guard for new downloads, preserve the current reel, and
  keep manual cleanup independent of both targets. If free-space measurement
  is unavailable, use the smaller target.
- **Reason:** The original 512 MiB was a conservative response to an 8 GB app
  footprint, not a measured optimum for switching among three albums. A 1 GiB
  shared target allows more recent downloads to survive while remaining far
  below unbounded caching. Using free space plus existing cache bytes avoids
  changing tiers merely because FrameWink pruned or downloaded its own files.

## D-047 — Simulator tests are a local release gate

- **Decision:** Run the shared scheme locally on one current iPhone Simulator
  and one current iPad Simulator. Exclude the StoreKitTest Ask to Buy case that
  does not return on the Xcode 27 runtime and the marketing screenshot capture
  utility. Verify the locked screenshot set separately. Xcode Cloud Validation
  retains its required Analyze action and has no Test action.
- **Reason:** Build 30 failed after 33 minutes and consumed 258 hosted build
  minutes across its test destinations, reporting five test failures. Earlier
  runs also showed the Ask to Buy API consuming the complete ten-minute worker
  allowance. The local gate preserves both device families and produces
  reviewable result bundles without multiplying the suite across hosted
  destinations.

## D-048 — Keep the automatic-album cache below the 1 GB storage display

- **Decision:** Supersede D-046's 1 GiB ample-storage target with an 800 MiB
  soft target. Keep the 512 MiB constrained target, 3 GiB headroom boundary,
  current-reel protection, recent-album limit, and manual cleanup behavior.
- **Reason:** A full 1 GiB image cache plus the app and its metadata currently
  appears as approximately 1.12 GB in iOS Storage. Reducing the cache by 224 MiB
  should keep that representative automatic-album case below the 1 GB display
  boundary while retaining substantially more reusable downloads than the
  constrained 512 MiB tier. Individually imported photos can still increase
  total app storage beyond 1 GB.

## D-049 — Every main push produces an internal TestFlight candidate

- **Decision:** Keep local iPhone and iPad tests as the merge gate, then run
  both Xcode Cloud workflows for every push to `main`. Validation performs
  static analysis. Internal TestFlight performs the clean archive and assigns a
  successful build to `Jenny Media Internal`. Preserve manual starts for
  recovery and targeted reruns.
- **Reason:** A merge should produce one installable candidate without a second
  manual release action. The cloud archive remains the authoritative signing
  and distribution boundary, while expensive Simulator tests stay local.

## D-050 — Compact privacy summary and voluntary email feedback

- Keep Privacy & Data as a native Form with its existing storage categories,
  safe cleanup, confirmed full reset, and conditional hidden-photo reset.
- Show a small shield label and one short privacy summary first. Learn more
  expands the photo-access, local-storage, cleanup, and support explanation in
  the same section. Short action explanations do not replace the complete
  destructive confirmation or asynchronous progress.
- Add one Send Feedback item to the existing More menu for free and paid users.
  Use Apple's Mail composer directly, after checking Mail availability. Prefill
  only the support address, subject, editable message, app version/build,
  nonunique device model, and OS version. Attach no photos or logs automatically.
- The user decides whether to send. A missing Mail account or failed compose
  result offers a native alert with Copy Email and Cancel. Copying happens only
  after that explicit action. No developer endpoint, account, feedback form,
  third-party SDK, or automatic transmission is introduced.
- Owner approved the minimal mockup on 2026-09-30. Native Mail behavior needs a
  configured physical device; Simulator validates the unavailable-Mail path.


## D-051 — Native iPhone Duo without a separate mode

- For builds enabling native fold APIs, use iOS 27.1 SDK or newer, as required by Apple's
  [Preparing your app for iPhone Duo](https://developer.apple.com/documentation/technologyoverviews/preparing-your-app-for-iphone-duo).
  Retain the iOS/iPadOS 15 minimum and device families 1 and 2; do not enable Mac
  or Vision Pro compatibility.
- Derive usable regions from the containing view and active reserved divisions,
  including Apple's division margins. Keep photos above/left of a partly folded
  display and controls below/right. Keep foreground controls inside asymmetric
  safe areas. Fully open playback continues to use the whole available window.
- Use standard navigation containers and semantic toolbar buttons with symbols
  and titles so native bars can adapt. Allow folded setup chrome to scroll and
  use the control region's width for accessibility layout decisions.
- Preserve the existing photo anchor, pause, timer, and display history across
  geometry changes. Add no separate Duo setting, purchase, permission, or
  dependency. Simulator pose and Split View checks supplement the normal
  iPhone/iPad test gate; physical-device acceptance remains separate.

## D-052 — Stable 1.5 release before native Duo distribution

- Owner authorized merging PR #20 and releasing ordinary iPhone/iPad
  refinements now, followed by another version when the compatible release
  toolchain is ready.
- Compile reserved-region API calls only under `FRAMEWINK_NATIVE_DUO`; explicit
  27.1/27.2 SDK conditions enable it in Debug and Release. Stable SDK 27.0
  uses the existing viewport. Swift compiler versions do not distinguish these
  SDKs, so compiler-version checks are insufficient.
- Use stable Xcode 27 for public 1.5, retain the minimum iOS/iPadOS 15, and keep
  Duo website screenshots labelled as an upcoming preview. Public What's New
  describes shipped iPhone/iPad refinements. Preserve historical beta evidence.
- A later native Duo release still needs an Apple-accepted SDK, release gates,
  and physical pose/rotation checks. Keep manual App Store release after review.

## D-053 — Native Duo release 1.6 with accepted Xcode 27.1 RC — 2026-10-06

- The owner authorized the follow-up native release after Apple opened Duo
  submissions. Use Xcode 27.1 RC (27A9275), iOS SDK 27.1, for the release
  archive; keep D-051's native geometry and simple shared frame experience.
- Bump to 1.6 because 1.5 is already Ready for Distribution. Fail the release
  guard if native support is compiled out or the archive uses another SDK line.
  Local tests and Duo capture scripts default to RC, without changing global
  xcode-select or production signing/identity.
- Re-run iPhone/iPad/Duo regression and retry the owner-approved rotation
  exception without weakening assertions. Verify poses and refresh authentic
  captures. Preserve checksum-locked approved screenshot galleries.
- Prepare Cloud and App Store metadata, retaining manual release after review.
  Do not infer physical Duo acceptance from Simulator or claim public support
  on either website before an accepted native version becomes public.

## D-054 — Reuse local compiler workspaces and retain evidence — 2026-10-23

- Owner authorized extending the FrameWink cache pilot to all local build entry
  points and publishing a PR. Share the launcher across normal command-line
  builds, test gates, captures and physical-device build helpers.
- Keep compiler storage stable across dates and commits with compatible
  configuration/toolchain/checkout isolation and workflow-wide locking. Retain
  results, logs, capture evidence and finished archives separately.
- Supersede D-053's local RC default with selected installed Xcode while
  preserving explicit toolchain overrides and existing release/signing rules.
- Keep fresh-build validation available and perform current work internally.
  External storage remains an optional future setting; no disk migration or
  automatic deletion occurs. GUI and Cloud retain their independent caches.

## D-055 — Limit the compiler-cache pilot to internal storage — 2026-10-23

- Owner narrows D-054 to internal cache reuse, workflow locking and separate
  retained reports. Defer external-disk routing and remove APFS, mount-state and
  volume-UUID management. Reject conventional external-volume paths and aliases.
- Keep compatible workspace keys, caller-relative output handling, existing
  build entry points and explicit fresh builds. No disk migration or deletion.

## D-056 — Make the separated half useful for browsing — 2026-10-23

- The owner activated a sequential five-app goal for first-class physical Duo support, including matching before/after evidence and one unmerged PR per app. FrameWink is first. Work starts from latest remote main in an isolated feature worktree.
- Use the system reserved-region frame directly. Apple's current [ReservedRegion documentation](https://developer.apple.com/documentation/swiftui/reservedregion) states that its frame includes its margins; expanding it again discards usable photo and control space. This corrects D-051's implementation without removing hinge clearance.
- Let the lower/trailing half browse the current frame through the same swipe and accessibility actions as the photo. Show the frame position and keep existing controls visible when separated from the photo; there is no extra mode or configuration. Preserve photo anchors, pause, timing, ordinary full-screen auto-hide and night blackout.
- Give sample captions a small dark backing so bright sample content does not obscure the existing text. Preserve setup-card clearance, Dynamic Type and the free/paid/privacy boundary.
- Deterministic division-fixture UI tests cover navigation and control visibility; native before/after capture and physical interaction/transition acceptance remain separate mandatory evidence.


D056 accessibility follow-up: keep the current-position heading clear of Exit and the playback toolbar. A visible browsing hint is supplemental and appears only when its content fits; accessibility retains the full browsing hint and custom previous/next actions. Only decorative icon scaling is bounded to standard text sizes; position text keeps the user's full Dynamic Type size. Verify standard and AX5 rendering and actual pause/browsing input in Simulator, then include real Book/Tabletop interaction in the shared final hardware pass.
