# Sources and ownership

## Maintained elsewhere

| Content | Source | How this site uses it |
| --- | --- | --- |
| Mouse modes, actions and app-specific controls | [Agentic Mouse](https://github.com/EthanSK/agentic-mouse) | Published Swift-generated `simulator-data.json`, with its source revision |
| Mouse models, rotation, HUD and app mark | Same Agentic Mouse revision | Exact public files, recorded in `sources.lock.json` |
| Interactive desktop, Dock, menu bar and Codex example | [Response Preferences](https://ethansk.github.io/response-preferences/) | Direct iframe, so there is one maintained implementation |
| App inventory and artwork | [Public desktop directory](https://ethansk.github.io/response-preferences/desktop/apps.json) | Synced metadata; app icons remain at their canonical public URLs |
| Room, hardware inventory, camera and OBS example | This repository | Original setup presentation |

Run `python3 scripts/sync-sources.py` after publishing the upstream repositories. It downloads only allowlisted public website files, pins the mouse runtime to the native export’s commit, and records file hashes. It does not read local app settings or private development checkouts. Daily Actions refreshes perform the same operation; the desktop iframe updates with its source website independently.

## Hardware evidence

Public product links and exact selected configurations are in `docs/gear.json`. Verification used Ethan’s instructions, live hardware identification and selected purchase lines; invoices, message IDs, account details and serial numbers remain private.

| Item | Evidence |
| --- | --- |
| MacBook Pro 16-inch M4 Max, 128 GB, 2 TB | Live host identification on 3 December 2026 (Mac16,5) confirms the 16-core CPU, 40-core GPU, memory, internal SSD, 3456 × 2234 built-in display, three 120 Gb/s Thunderbolt buses, SD card reader and HDMI. It replaced the M5 Max (identified on 8 September 2026) that Ethan is giving up. [Apple's 2024 16-inch specifications](https://support.apple.com/en-gb/121554) confirm the display, ProMotion, MagSafe 3 and ports |
| White Yamaha HS8 pair | Gear4music purchase, September 2024; Yamaha specifications |
| Scarlett 18i8 third generation | Live USB identification on 8 September 2026; the connected unit's serial prefix matches third generation in [Focusrite's identification guide](https://support.focusrite.com/hc/en-gb/articles/208295789-Which-generation-of-Scarlett-do-I-have). The complete serial remains private; the earlier purchase record is from May 2023 |
| Pioneer DDJ-FLX4 | Argos collected receipt, June 2025; Pioneer product dimensions |
| Akai MPK mini Plus | Amazon purchase, February 2023; Akai guide confirms 37 keys and 8 pads |
| Mackie Big Knob Passive | Gear4music purchase, March 2025; Mackie product page |
| WD Elements Desktop, black, 14 TB | Amazon order August 2026 and delivery September 2026 |
| Hbada E3 Pro 2026, grey, footrest | Hbada shipment confirmation, July 2026 |
| FlexiSpot E7 Pro 2025, bamboo 180 × 80 cm, black frame | Previously verified purchase configuration from Agentic Mouse; March 2025 invoice found again |
| Shure SM7B | Ethan’s identification; Shure manual drawings |
| Dell S3422DW | July 2026 host display inventory identifies DELL S3422DW at 3440 × 1440, 100 Hz; rechecked against that record and Dell's user guide. The current capture device obscures direct identification |
| Canon EOS M50 Mark II, black | Ethan's identification and original desk photograph, corroborated by historical model correspondence; [Canon specifications](https://www.canon.co.uk/cameras/eos-m50-mark-ii/specifications/) and product photographs. The currently fitted lens has not been verified |
| Samsung S80UA / S27A800U | Live display name LS27A800U; regional suffix unconfirmed |
| Mac mini M4, 16 GB, silver | Direct hardware identification on 8 September 2026 confirms Mac mini, M4 and 16 GB; [Apple's 2024 specifications](https://support.apple.com/en-gb/121555) confirm the silver 127 × 127 × 50 mm enclosure |
| 2× CuPiLo CPL-5555RC, black UK version | Amazon purchase November 2025 identifies ASIN B0DWVXM7QZ; its product page identifies style 5555RC_UK. Ethan confirms two units and his one-foot-per-machine arrangement; the inspected purchase line itself lists one unit. [Manufacturer manual](https://cdn.shopify.com/s/files/1/0729/7279/6225/files/CPL-5555RC.pdf?v=1785809606) confirms three heat levels, three kneading speeds, five compression levels, timed auto-off and settings memory while plugged in |
| Bob and Brad D6 Pro, black | Amazon purchase July 2024; exact product ASIN B0BG56G526. [Manufacturer D6 Pro page](https://www.bobandbrad.com/products/bob-and-brad-d6-pro-deep-tissue-massage-gun); the later Pro Plus is a different model |
| Bob and Brad Q2 Mini, red | Amazon purchase June 2024 explicitly names Red, ASIN B0BXPGTZLL; manufacturer gallery confirms the red variant. Q2 Pro, Max and Ultra are different variants |
| Corsair and Razer mice | Existing published Agentic Mouse setup and authored models |

Product links can lead to a current shop configuration, regional equivalent or support page after a model is discontinued. The configured desk size, chair colour and drive capacity above are the purchased setup, not a claim about a store’s default selection.

## Official product galleries

The original 43 gallery photographs and illustrations under `docs/assets/products/` were selected from manufacturer pages on 8 September 2026. Each `images` entry in `docs/gear.json` records its original URL; the photo links back to that source. Files are resized proportionally, with empty outer padding removed from product cutouts, stripped of metadata and stored locally as WebP, so opening a gallery does not depend on a manufacturer's image server.

Corsair and Razer photos show the black/yellow Scimitar Elite Wireless SE and black left-handed Naga. Yamaha images show white HS8 monitors; Focusrite shows the third-generation 18i8; Apple shows the Space Black MacBook Pro enclosure and silver M4 Mac mini. Canon photographs depict the black EOS M50 Mark II, including Canon's pictured kit lens; the currently fitted lens remains unverified. Hbada shows the grey 2026 E3 Pro with footrest.

The Akai images come from the [MPK mini Plus product gallery](https://www.akaipro.com/mpk-mini-plus/). Pioneer, Samsung, Mackie and Western Digital images come from their respective product pages linked in the inventory. Shure's photos show the SM7B in manufacturer recording setups. The Dell angled photo comes from its official S3422DW gallery; the front image is extracted from a [Dell-authored S3422DW brochure](https://cdn.e-misija.si/pdf/S3422DW.pdf) hosted by a distributor, because several images on Dell's older CDN currently return errors. That brochure image retains its original 400 × 235 resolution.

FlexiSpot now offers a newer frame at the UK product URL. Its gallery therefore uses a black E7 Pro frame-detail photograph from the manufacturer's 2025 US page and the UK bamboo-finish sample, labelled as such; it does not substitute a complete 2026 desk or a different desktop for Ethan's purchased 2025 configuration. Mackie supplies one isolated product image in the selected official gallery; no second angle is invented.

Four additional Bob and Brad images were selected on 10 September 2026 from the manufacturer’s D6 Pro and Q2 Mini galleries: the D6 kit, control panel and grip positions, and the purchased red Q2 kit. The current Q2 shop description mixes standard Mini and Max claims, so the purchase-confirmed model and red-variant photograph take priority; no heat or cold head is claimed.

The CuPiLo gallery uses the black CPL-5555RC product photograph from the purchase-matched Amazon listing, added on 10 September 2026. Its red heat glow is part of the manufacturer’s illustration. The listing now markets a “2026” version and contains conflicting heat/measurement copy; the November 2025 purchase establishes the ASIN, not a later revision. The model’s manual takes priority for features; no exact heat temperature or certified enclosure size is claimed. The saved-settings statement is limited to kneading, compression and heat with mains power connected. Comfort/posture/health are Ethan’s personal priorities, not a medical-benefit claim.

These are manufacturer-owned product assets, not generated photographs or MIT-licensed project artwork. Source links identify provenance and do not imply manufacturer endorsement or a general right to redistribute the assets elsewhere.

## Product geometry and movement

The model pass used the existing official multi-angle gallery captures, then added Shure’s dimension and exploded-yoke drawings, Mackie’s front/rear manual diagrams, monitor adjustment guides and Hbada’s exact 2026 mechanism specifications. [PRODUCT-MODELS.md](PRODUCT-MODELS.md) records the sources, implemented movements and uncertain dimensions, including the conflicting chair lift specifications and the older desk generation. No generated image is used as evidence of a product’s geometry.

## Room image and screens

The active `docs/assets/room.svg` uses the complete scene from commit `c220035`, the earlier reference Ethan selected after comparing the saved pictures. Its original face, room, shirt, shorts, body, hands, two desk mice, chair and sausage legs remain unchanged. That version already includes the portrait-reference correction, the actual Tahoe rocks-in-clear-water wallpaper on the MacBook and the Samsung OBS/CPU/GPU screen; it predates the small Canon camera patch.

Only the Dell's screen interior is updated, using the already generated `room-dell-legs.webp` through its exact screen polygon. The left half references the 00:53 timeline frame from Ethan's Y Combinator AIMVS/Vibideo demo; the right references his supplied VS Code diff screenshot. These are generated screenshot inserts, with private conversation/account/workspace details removed, not pixel-exact captures. The later leg shortening and full-room reconstruction are not applied.

`scripts/build-room-image.py` preserves the selected composition with this Dell overlay and the local massage-gun patch described below. Before the massage-gun addition, a lossless render comparison against `c220035` found zero changed pixels outside the Dell screen. The same self-contained SVG serves the room, fallback and OBS example; its proportional 1586 × 992 JPEG export supplies the social card. Historical generated assets and prompts remain as provenance and must not be mistaken for the active image.

On 10 September 2026, a built-in image-generation edit used that published room and the exact manufacturer D6 Pro and red Q2 Mini photos to add the guns. Only a 180 × 110 pixel local patch is retained in `room-massage-guns.webp`, clipped around the existing forearm; none of the regenerated face or screen pixels is used. A lossless compositor comparison found zero changes outside this patch. The social card uses the updated composition. The placement is an illustration requested by Ethan, not photographic evidence of where the guns were stored.

The rotatable MacBook separately uses `docs/assets/macbook-wallpaper.webp`, exported proportionally from Apple's installed Tahoe wallpaper. Apple retains its wallpaper rights. Product-gallery provenance is listed above; the room and generated equipment remain illustrations, not an untouched portrait, measured room scan or manufacturer CAD.

The sausage-leg hotspot links to [Tesco Finest 6 Pork Sausages 400G](https://www.tesco.com/shop/en-GB/products/280002982), with Ethan's parenthetical M&S, Waitrose and Deliveroo joke. It is a joke link, not purchased hardware.

No raw portrait, private screenshot or demo recording is published. Clicking Dell opens its monitor product; separate Codex and OBS hotspots open public software examples, and Samsung opens its own product. The website never connects to Ethan's native apps.

The OBS webcam inset uses Ethan’s 6 December 2026 screenshot of the current rounded camera frame. `docs/assets/obs-camera.webp` contains only the clipped camera image. The room compositor enlarges the existing captured desktop proportionally across the recording preview and extends its page background to fill the remaining height. The rounded webcam sits inside the bottom-right corner at about three-quarters of the previous camera’s width. The original screen image and clipped webcam remain the two editable sources. The OBS example uses the same webcam asset in the lower-right corner of Desktop + camera, slightly smaller than its original size.

The separate head favicon remains the earlier edited cutout of Ethan's real short-hair portrait, documented in `image-prompts/head-icon.txt`; it is not an untouched crop.

## Directory classification and ordering

The 9 September 2026 ordering pass used local macOS app-usage records available from 16 August to 8 September and 771 recent Codex session files. App order considers days used and active time, with daily mouse/dictation utilities promoted because their background use is poorly represented by foreground-app records. Skill order uses actual skill-file reads, giving current split or renamed workflows their recent weight. These are imperfect signals: agent browser tests, idle foreground time and repeated skill inspection can affect them.

Hardware and project order are qualitative, based on the desk workflow and the way the tools are used. Everyday controls and development and recording tools lead, with older projects below. The public directory shows the curated order. All raw activity records, session text and local paths remain private.

The setup-only app entries use branding from the [Hey Mac site](https://ethansk.github.io/hey-mac/), [Lights Action site](https://ethansk.github.io/lights-action/), [The Fleet repository](https://github.com/EthanSK/the-fleet), [Control Hand site](https://ethansk.github.io/control-hand/), and [Bambu Studio repository](https://github.com/bambulab/BambuStudio). Hey Mac, Lights Action, The Fleet and Control Hand belong under Apps I made. Bambu Studio belongs under Apps from others. When the desktop inventory supplies the same app ID with a link, its metadata takes precedence.

The app directory follows Ethan’s shortlist in the site source. Activity Monitor uses a local PNG of the macOS app icon, which belongs to Apple. The desktop inventory remains the source for the other synced app metadata.

Directory cards reuse the checked product gallery photos and app icons. Project artwork comes from the same app inventory, the [Better Git extension listing](https://marketplace.visualstudio.com/items?itemName=EthanSK.better-git-vscode), the [Restore Terminals extension listing](https://marketplace.visualstudio.com/items?itemName=EthanSK.restore-terminals), the [Agent Swarm Management source](https://github.com/EthanSK/agent-swarm-management/tree/main/Resources/AppIcon.iconset), or a project's published favicon. Cards with no verified logo use initials. Existing owners retain rights to their logos and photos.

[Honest Comments](https://github.com/EthanSK/honest-comments) finds useful criticism in YouTube comments. [Agent Swarm Management](https://github.com/EthanSK/agent-swarm-management) is a Mac app, and [Agent Bridge](https://github.com/EthanSK/agent-bridge) connects agent sessions. They belong in Projects, not Skills. The Deepgram skill specifically transcribes Telegram voice notes for Claude Code. The public repositories were checked without authentication; private personal skills remain descriptions without installation links.

## Dependencies and rights

Covered first-party website code uses [the no-sale terms](LICENSE). Code obtained under an earlier MIT grant retains that permission. Three.js, its loader utilities, Draco and three-mesh-bvh retain their vendored notices under `docs/lib/`. Any unused copied vendor files are not executed by the room.

App icons and the public desktop’s artwork retain their original owners’ rights; see [the canonical asset notes](https://github.com/EthanSK/response-preferences/blob/main/docs/desktop/ASSETS.md). Manufacturer names and product designs identify Ethan’s equipment and do not imply endorsement. Product model references and limitations are documented in `PRODUCT-MODELS.md`.

Ethan’s photo and likeness are published for this personal setup showcase. Reusing the source code does not grant permission to impersonate him or reuse his photographs as your own setup.

## OBS setup details

The OBS view records a safe settings snapshot checked on 8 September 2026 against the installed OBS++ 32.2.2 bundle, Aitum++ 1.2.1 log entry, current profile settings and recording log. Desk and laptop profiles are identified separately. The website never exports raw profiles, stream keys, private browser dock addresses or device IDs. The Aitum canvas size and Apple H.264 encoder alignment are different values and are labelled separately. The public forks own their change notes and build instructions: [OBS++](https://github.com/EthanSK/obs-plus-plus) and [Aitum++](https://github.com/EthanSK/obs-aitum-stream-suite). Neither currently publishes a binary installer; the example is a simulation, not native-runtime verification.

## September 2026 interface audit

The expanded project directory uses public repository metadata checked without authentication on 8 September 2026; `docs/projects.json` records the selected repository URLs. The app directory uses the synced `apps.json`; Codex and OBS keep their separate screen views. Personal skill cards contain short capability descriptions, without private paths or unpublished repository links.

The wide Scroll to zoom heading uses the same Microgramma D Extended Bold font asset as Ethan's AIMVS heading, at his request. The included font is third-party artwork and is not covered by this repository's software licence.

Ethan's portfolio URL, https://portosaurus.github.io/ethansk/, is linked as “Ethan's portfolio” by the official Portosaurus homepage. The public page returned HTTP 200 without a frame-blocking policy on 8 September 2026; the site links it beside the brand and embeds it in the directory. LinkedIn lists Portosaurus as Ethan's portfolio-generator project, but the homepage supplied the individual portfolio URL.

## Stats Widget and software audit — 10 September 2026

Stats Widget was already present in the synced app inventory and project list but had no dedicated room view or setup explanation. The installed app's current shared configuration was inspected read-only: seven trackers and seven small widgets cover Claude weekly/session usage, ChatGPT weekly/session usage for one login and weekly usage for three additional logins. Every widget uses Text mode, a single big number, a label and a sparkline; the configured refresh interval is 1,800 seconds. The public diagram uses invented percentages, generic login numbers and illustrative sparklines. It is not connected to the native app or live usage. Raw configuration, login identities, account IDs, selectors and history remain private.

The current source and changelog use **Website Logins**, **Tracked Values** and **Desktop Widgets**; the public README still contains some older UI names. The diagram explains the current controls and links the upstream setup walkthrough. A configured refresh interval is not a guarantee of macOS scheduling or a successful scrape.

The omission audit enumerated 138 owned repositories (96 public) and 916 pull-request records returned by GitHub search; 287 records belonged to those public repositories. Every public PR title and status was considered for coverage, then current documentation and relevant changes were checked for the setup tools. This was a software-inventory audit, not a code review of every PR diff or proof of daily use. Stats Widget and Agent Swarm Management moved nearer the other agent tools; Restream Channel Switcher was added to Projects and the OBS links. Existing Better Git, VoiceInk++, Agent Bridge, OBScene, Restream Chat, Restore Terminals and Menu Bar Dock links were retained.

The disabled Codex file-link patch is intentionally not offered as a working integration. Other public experiments, platform-specific helpers, dependency forks and older projects are not claimed as everyday desk tools merely because a repository exists; the GitHub profile and portfolio remain their discovery links. Private repositories are excluded from the published inventory.

## Buying links — 29 October 2026

The setup shopping list reads the canonical `purchase` data in `docs/gear.json`; it is not a single retailer checkout. Each retailer collects payment and handles delivery. Links without an issued tracking ID are ordinary links, not verified commission-earning links. No Amazon total or live Amazon prices are copied into the website.

Exact Gear4music listings were located for the Shure SM7B, white Yamaha HS8 pair, Mackie Big Knob Passive, original Akai MPK mini Plus and Pioneer DDJ-FLX4. Its public affiliate programme uses Awin. Direct personal-browser pages encountered security verification, so cached retailer stock is not presented as guaranteed availability. The HS8 link sells one pair: the setup quantity is two speakers, not two pair listings.

The exact Corsair black/yellow SKU has a UK manufacturer product page; direct browser access was blocked. Razer's left-handed model has an official UK page. Hbada's grey 2026 footrest variant is retained explicitly, but its stock controls were ambiguous. These plain manufacturer links are not evidence of approved personal affiliate campaigns.

Dell lists the S3422DW as unavailable. The checked Samsung S27A800U UK listing is out of stock and the owned display’s full regional suffix is unconfirmed. Focusrite’s third-generation 18i8 has no verified new offer. The current FlexiSpot shop shows a later frame than the purchased 2025 version. Mac mini storage remains unconfirmed, and a direct UK link for the full MacBook configuration remains unresolved. MPB lists used black Canon EOS M50 Mark II bodies; this does not include or identify Ethan’s fitted lens. Scan lists the exact 14 TB WD SKU for pre-order without an ETA; Western Digital’s former 14 TB URL redirected to a 4 TB US SKU and must not be reused as a buying link.

Amazon UK’s three purchase-matched ASINs were inspected in the signed-in browser without adding anything to the basket. D6 Pro is black; Q2 Mini now offers black rather than the owned red unit; CuPiLo markets an upgraded revision rather than proving that the November 2025 hardware is unchanged. The setup uses two CuPiLo machines. Prices, delivery address, contact information, signup content and screenshots remain private.

Amazon’s UK policies prohibit using one’s own links to buy for resale or for other people. A future bundle sourced and shipped by Ethan needs its own retail arrangements. The current Magic Wand project does not establish a finished retail unit, price, stock or delivery promise. A component affiliate programme is not an affiliate product for the complete wand.

## Current Magic Wand cutout — 30 October 2026

Ethan asked to include the current physical wand and explicitly preserve the rest of the room. The 00:54 and 00:55 photos in his iPhone Photos library show the taped carbon-fibre prototype with pale keys, exposed wiring and a mint/green-wrapped shaft. Only the masked wand pixels from the full-length photo are retained in `docs/assets/magic-wand.png`; the hand, phone UI, room and private screens are excluded. The source phone captures stay private. An attempted isolated image-generation output was rejected and is not used. No new enclosure, finished retail product or 3D model is invented.

The compositor inserts that transparent cutout at x=420, y=660, width=300, height=45. A lossless comparison of the previous and new compositions found zero changed pixels outside that rectangle. All earlier room assets and layers remain intact, and the social card is exported from the same updated composite. The placement is illustrative. Magic Wand retains its existing public project destination in `docs/projects.json`; Menu Bar Dock retains its synced app metadata in `docs/apps.json`. Both public websites responded successfully during this update.

## Project website destination audit — 30 October 2026

Public GitHub repository metadata and direct HTTP/title checks verified 13 owned project websites and two Visual Studio Marketplace listings; a follow-up check of public READMEs and the canonical app inventory verified AI Wallpaper Generator and YouTube Word Finder on their custom domains too. `docs/project-websites.json` records these destinations once for the sidebar, app/skill/project directories, related tools and static OBS example. The game Pages URL redirects to its existing ModScripting documentation site. OBS++ and Aitum++ keep their fork repositories: their metadata links to upstream OBS/Aitum sites, not websites for Ethan’s forks. Source files, section references and projects without a verified website retain their original destinations. Synced `docs/apps.json` and its source hashes are unchanged.

Git history shows the Response Preferences sidebar repository link was introduced by the setup launch, `5b711f3` on 8 September 2026. The Codex detail website link was added by `28be82b` on 9 September; these were separate lists, not a recent switch from website to repository. Agentic Mouse, Stats Widget, Agent Bridge, Menu Bar Dock, Restream Chat++, OBScene, Producer Player, Honest Comments, AI Wallpaper Generator, YouTube Word Finder and the game documentation were other project destinations needing website-first resolution. Response Preferences and Outstanding Items skill cards also needed their websites; Better Git and Restore Terminals use their verified extension listings.

## ModMic neck setup — 6 December 2026

The current speech microphone is an Antlion ModMic Wireless taped to the **end** of the EPOS IMPACT 500 headset boom. Ethan's latest iPhone image was transferred by AirDrop and inspected at full resolution: the EPOS rests around his neck. Its own thick boom ends at the taped-on ModMic body, whose separate thinner arm extends beyond the joint. The reference shows a resting angle; Ethan explicitly requested the illustrated speaking pose angled upward, with the ModMic capsule beside his mouth. The original portrait/story remains private and is used only as the authorized image-edit reference.

The public illustration adds the headset, its integrated boom, visible taped joint and separate ModMic arm as one local layer through `scripts/build-room-image.py`; the existing face, body, screens, room and earlier inserts remain the source composition. The microphone dialog's close-up derives from that same composite. It is an edited illustration, not an untouched photograph or a dimensionally accurate product model.

Ethan's instructions establish his use of omnidirectional mode. [Antlion's mode-symbol guide](https://antlionaudio.com/blogs/faqs/what-do-the-symbols-near-the-mic-mean) identifies the full circle as omnidirectional Studio Mode, and its [Wireless page](https://antlionaudio.com/products/modmic-wireless) describes the two pickup modes. [EPOS's IMPACT 500 page](https://www.eposaudio.com/en/epos-products/impact-500/) identifies the supporting headset. The tape arrangement is Ethan's own adaptation; neither manufacturer is claimed to approve it, and other headsets are not claimed as tested.

`docs/gear.json` owns the hardware entry and its complete setup explanation. The room hotspot, directory card and stable `#microphone` dialogue all use it. Headphone/speaker output and microphone input remain separate choices; this website makes no changes to local audio devices.

## ModMic input and power management

The 14 December 2026 guide comes from the Audio Control Helper implementation, observed input changes, a completed timed USB cycle and [Antlion’s power instructions](https://antlionaudio.com/blogs/faqs/how-do-i-turn-off-the-modmic-wireless). A receiver disconnect alone cannot establish the transmitter’s battery state. macOS lists logical ports, so the guide deliberately avoids a physical socket map.

Edit the microphone entry in `docs/gear.json` and run `python3 scripts/modmic_guide.py`. The build rejects stale GitHub instructions and packages only the named public sources and licence files for Pages. The [public example](modmic/) is a reviewed export. To refresh it, review the six original source files, update their digests in `scripts/export-modmic.py`, then run that script with the source directory as its only argument. The originals stay private. The export replaces paired IDs, removes USB locations and the OBS control integration, isolates settings, and restricts input writes to auto mode. The public build script is maintained here. Run `bash modmic/build.sh` on a Mac to compile and test without accessing hardware.

## Scarlett listening setup · 15 December 2026

[Scarlett to Headset Relay](https://ethansk.github.io/scarlett-headset-relay/) owns its icon, build instructions and silent switch demo. The working USB route was verified with a Scarlett 18i8 3rd Gen and EPOS BTD 900c. The headset receives a copy of the mix. The ModMic handles speech separately. The relay links back to the Scarlett and microphone dialogs. Device identifiers and local settings stay private.

## Philips Hue and Lights Action

The December 2026 Hue inventory and Lights Action desk assignments identify a pair of colour Lustre bulbs above the desk. The diagram is a snapshot, never a live connection. Room membership is maintained in the Hue entry of `docs/gear.json`. The Tap dial shows illustrative palettes at four levels. Product and accessory links are references, not verified purchases. The cords and fittings are illustrative.

The isolated transparent bulb pair in `docs/assets/products/hue-pair.webp` is also the ceiling layer in `scripts/build-room-image.py`. Rebuild the room and sharing image together. The maximum insert area is x 332–632, y 0–182 on the 1586 × 992 canvas. Compare lossless renders and reject changes outside it.

The public Lights Action site owns the playable demo. Its canonical destination is in `docs/project-websites.json`. The room embeds the same site with `?embed=1`. The Software sidebar, Apps directory, Projects cards and demo read the app name, icon filename and repository from `docs/projects.json`. Both Lights Action and Hey Mac have public Mac releases.


## Magic Wand movement concept preview

The separate `docs/wand/` page explores Ethan’s requested idea of standing on his yoga mat while prompting and using the Wand. Its original illustration uses the existing public room artwork as a likeness and setting reference. It is a new concept scene, not a replacement room layer or a photograph of a finished feature. The glowing ribbon is illustrative; its lightweight SVG highlight respects reduced-motion preferences.

The mat identification comes from the purchase confirmation checked for this request. Only its public product description appears on the page; private order records remain outside this repository. No retailer link is offered without a verified matching variant. `docs/wand/index.html` owns the preview copy and mat description. The existing room Wand panel and Tips section link to that page while retaining the project destination.

For local work, `python3 scripts/dev.py` builds and serves the site at port 8853, watches the source inputs and reloads the same page after a successful rebuild. Its injected reload script stays outside the published output.
