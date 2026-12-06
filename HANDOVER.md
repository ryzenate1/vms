# VMS Traders and Earth Movers: handover

## 1. To make the quote button deliver (two values from the owner)
The **Get a quote** control is always visible (floating button, header, mobile bar, CTAs) and opens a quote form dialog. It only *delivers* once a destination exists:

| What you add | Where | What it enables |
|---|---|---|
| Web3Forms key | build env `NEXT_PUBLIC_WEB3FORMS_KEY` | Form emails the owner. "Request sent" is shown **only** after the service returns `success:true`; failures show an error. |
| WhatsApp number | `business.whatsapp` in `lib/business.ts` (digits with country code) | WhatsApp hand-off with the details pre-filled (works with or without the email key) |
| Phone number | `business.phone` | Call buttons, header number, mobile bar, schema |

How to get the Web3Forms key: the **owner** goes to web3forms.com, enters the email address that should receive requests, and gets an access key by email (free tier). Put it in the host's environment variables as `NEXT_PUBLIC_WEB3FORMS_KEY`, then rebuild. The key is public by design.
With neither a key nor a WhatsApp number the form says online requests are not connected yet and the submit button is disabled. It never fakes success.

## 2. Other facts still needed from the client
All are `null`/empty in `lib/business.ts`; nothing is invented. Base city, service areas, street address (only if it can be public; LocalBusiness schema switches on automatically with `address` + `phone`), opening hours, domain (`NEXT_PUBLIC_SITE_URL`), approved logo, portraits of M. Settu and S. Dhanush (none shown), S. Dhanush's public designation (`nextGeneration.role`) and education wording (`education`), confirmed services (site preparation and site clearing are hidden until confirmed), GST treatment, partial-hour rule, transport/fuel/operator charges, biography wording (V/M/S = S. Dhanush's great-grandfather, grandfather, father; no claim about company age), founding year (never used).

## 3. Decisions to approve
- Hero headline "JCB and earthmoving, family run." replaces the suggested "Built on generations…" (could imply a multi-generation company). One string in `app/page.tsx`.
- Documentary page (`/documentary`) is a chapter-based film-and-stills page. Chapter text describes only what is visible (digging, hauling, "handling concrete rings beside a pit"). It makes no claim about project names, customers, dates or how long jobs took.
- Our Work: only the five-frame dig (IMG_8762-8766) is described as one job; other groups are by type of work.
- Images: real VMS media only (no Google/stock images were used; scraping Google Images means copyrighted photos, and stock could pass as VMS work).

## 4. Media: consent, privacy and sources
- **Workers are identifiable** in the new footage and stills (loader/crew and concrete-ring clips; Home, Our Work and Documentary). Get their OK, or remove those frames, before publishing.
- **Painted phone number** on the cab glass in `IMG_8762/8763/8764`, the cab close-ups and some stills. Confirm it is the business line.
- The windshield shows "V.M.S Earth Movers & Traders" (visible in the hero). Confirm this is the intended trading name.
- Originals are untouched in `../assets`. The four 4K HDR (HLG, HEVC) iPhone clips (IMG_8767, 8768, 8770, 8841) are tonemapped to SDR and transcoded by `scripts/build-video.sh` into 1024-wide H.264 clips (0.5-1.7 MB each, audio removed). Photos: `scripts/build-media.sh`.
- All web derivatives have **metadata and GPS stripped** (verified with ffprobe: no location tags). The iPhone files carry GPS pointing to one coastal site; it is not published and is not used as the business address.
- The footage was shot on at least two days at the same spot (metadata), so do not caption it as one day or one project.
- Unused: the two short older clips (dark/tilted) and the night clip is click-to-play only (portrait, low resolution).
- Video loads only when scrolled into view, pauses off-screen, and shows only the poster image for reduced-motion or data-saver visitors.

## 5. Deploy
```bash
npm install
NEXT_PUBLIC_SITE_URL=https://your-domain NEXT_PUBLIC_ALLOW_INDEXING=true NEXT_PUBLIC_WEB3FORMS_KEY=your-key npm run build   # writes ./out
```
`./out` is static HTML (`/page/index.html`), so it works on any static host without rewrites; use HTTPS and one canonical host. Indexing needs both `ALLOW_INDEXING=true` and a real non-localhost `SITE_URL`; otherwise the build emits `noindex` and `Disallow: /`.
Total `out/` is about 35 MB (media); each page loads only what it needs (see section 6).

## 6. What was actually tested
- `npm run build` (9 static routes), `tsc --noEmit`, `eslint`: pass.
- Interaction tests (Playwright, installed Chrome; `node scripts/e2e.mjs <url> true|false`): 17/17 pass with a test form key and the form endpoint mocked (the no-key run passes 19/19, which adds the video-pause and photo-distortion checks): header and floating quote buttons open the dialog, Escape closes, validation messages, success shown only after `success:true`, error on `success:false`, error on network failure, correct payload, /contact shows the inline form instead of a dialog, mobile menu navigates and closes, lightbox opens/arrow/Escape, video autoplays in view and the **Pause video / Play video** button pauses and resumes it (WCAG 2.2.2), and the hero photo reused as a gallery tile is a plain, undistorted `<img>`. Without a key: the form shows the not-connected note and the submit is disabled (also tested).
- **Not tested:** a real submission to Web3Forms (no key exists yet), the WhatsApp hand-off to a real number, screen-reader use, real devices. The Call/WhatsApp buttons were only render-checked earlier with dummy numbers.
- Lighthouse mobile emulation, local static server, indexable build (lab results, not field data):

| Page | Perf | A11y | BP | SEO | LCP | CLS | Weight |
|---|---|---|---|---|---|---|---|
| Home | 93 | 100 | 100 | 100 | 3.2 s | 0 | ~1.1 MB |
| Services | 90 | 100 | 100 | 100 | 3.6 s | 0 | 0.7 MB |
| Our Work | 94 | 100 | 100 | 100 | 3.2 s | 0 | 1.1 MB |
| Documentary | 95 | 100 | 100 | 100 | 3.0 s | 0 | 2.8 MB |
| About | 96 | 100 | 100 | 100 | 2.8 s | 0 | 0.5 MB |
| Contact | 96 | 100 | 100 | 100 | 2.9 s | 0 | 0.4 MB |

  LCP is above the 2.5 s target on every page in this simulated slow-4G lab model; the LCP image is eager and prioritised, and Home uses a cropped mobile variant of the hero (LCP 5.0 s to 3.2 s). Re-measure on the real host and tune from field data.
- Visual review: real scrolling screenshots (Playwright) of Home, Services, Our Work, Documentary, About and Contact at both 1440 px and 390 px, every sheet opened and looked at; no horizontal overflow (0 px) on any page. Home was last Lighthouse-tested before the final small fixes (video pause button, picture scoping); Services, Our Work, Documentary, About and Contact numbers below are from the same build family. Hero copy contrast measured on the actual pixels behind it (`node scripts/contrast.mjs <url> <dir>`): 4.7-10.1:1 on desktop, 9.4-15.8:1 on mobile.

## 7. Design and motion notes
Hero and page headers: full-bleed photo that fades into the page through eased multi-stop gradients, with the headline on the fade (words rise on load). Services, the documentary teaser and every documentary chapter are moving photographs (video) with text on a scrim. Motion is CSS only: word rise on load, scroll-driven reveals (progressive enhancement; content is visible without them), all disabled under `prefers-reduced-motion`. A page crossfade is wired in (React `<ViewTransition>` plus CSS) but was **not exercised or verified** in a browser. Looping videos can be paused with a button. No animation or smooth-scroll libraries.

## 8. Asset map (stills)
Original photos map as in `scripts/build-media.sh`. New stills (taken from 4K footage): IMG_8770 @10s -> `jcb-loader-bucket-tilting-soil-blue-sky` (home hero); IMG_8770 @18s -> `...carrying-soil-past-brick-stack`; IMG_8770 @28s -> `...and-crew-laying-blocks`; IMG_8768 @14s -> `...raising-bucket-over-sand-heap`; IMG_8768 @30s -> `...tipping-sand-beside-block-channel`; IMG_8767 @2s -> `...digging-sand-pile` (still only; the 4 s IMG_8767 clip was dropped as unused); IMG_8841 @12s/25s/45s -> concrete-ring stills. Clips: IMG_8768 8-20s (dig), IMG_8770 0-13s (loader), IMG_8770 24-36s (crew), IMG_8841 0-14s (rings).

## 9. Google Business Profile checklist (owner-led)
Owner creates and owns the profile (developer gets Manager access only). Exact name "VMS Traders and Earth Movers"; categories from real operations; decide service-area-business eligibility before hiding/showing an address; verified service areas, phone, live website URL, hours, genuine photos, factual description, owner verification; ask real customers for reviews, never buy or write them. Nothing here has been created or verified.

## 10. Suggested next steps
Get the Web3Forms key, WhatsApp number and phone; approve story wording and worker consent; deploy and re-measure Core Web Vitals on the live URL; submit the sitemap in Search Console; add more real site photos over time.
