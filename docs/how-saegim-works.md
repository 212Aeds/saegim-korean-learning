Speak and conversation follow-up: Speak cards now use explicit Stop & check with the existing 30-second capture cap, rather than offering pause settings that may be unreliable around background noise. Live voice conversation retains automatic endpoint detection. A synthetic test verifies that manual Speak capture stays open beyond ten seconds of quiet and releases the microphone exactly once when stopped.

Conversation reply help uses a separate validated reply-help mode on the existing authenticated, quota-limited endpoint. It passes the recent dialogue and latest partner question, asks for an editable learner answer, and does not append suggestions to conversation history or send the answer for the learner. The UI clears suggestions when the dialogue changes, cancels stale requests, and lets learners edit the phrase before sending. Normal conversation instructions explicitly answer the latest learner question or acknowledge a concrete detail before a related follow-up. Mock-provider tests prove the actual latest transcript and previous exchange reach the provider; they do not prove all generated dialogue is linguistically perfect or always different.

Automatic cached file preparation remains on page load, separate from model inference. The large technical conversation voice setup box was removed; only a brief Preparing audio status or retry action remains when necessary. First-visit network preparation can still take time. No paid providers, accounts, credentials, permissions, progress or usage caps changed. AI assistance was used to implement and verify this increment. Browser checking used the actual component with synthetic question/answer fixtures, no microphone recordings or private provider prompts.

Mobile update: see [the compact voice decision and test evidence](mobile-tts-2026-10-21.md). The new phone profile supersedes the earlier blanket unknown-memory iPhone block documented below.

# How Saegim works — a guided code walkthrough

Phone/cellular reliability follow-up (October 21): a bounded streaming reader removes the retained-chunks-plus-full-copy allocation during voice downloads and rejects incomplete files before model initialization. Phones, cellular/slow connections and data-saving mode do not automatically start the large model. Reported low-memory devices and phones with unknown memory use a conservative speak-and-read path. This is an application safety policy, not hardware certification. Start conversation prepares eligible voices on demand instead of remaining disabled. The fallback captures microphone turns and displays generated text replies; it does not pretend recorded phrases are generated speech. Worker errors terminate the worker and release pending requests.

References: [ONNX Runtime large-model memory constraints](https://onnxruntime.ai/docs/tutorials/web/large-models.html), [MDN approximate, limited-availability deviceMemory](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/deviceMemory). Synthetic device/network hints, stream disconnects and worker failures are tested. No physical phone/cellular-network testing is claimed. The exact reported device-specific crash remains unconfirmed pending device/browser details. No paid provider, model/preset change or account migration is involved.

Audio release safeguard (October 21, 2026): the hosted build runs the audio audit before compiling. It checks declared WAV/container lengths, complete chunk boundaries, nonempty PCM16 mono samples, and both block voices. Synthetic malformed buffers prove that truncated files fail while valid padded metadata passes. This AI-assisted engineering change protects file integrity; it does not certify pronunciation or make speech recognition perfect. All 1,870 current recordings passed the audit.

This explains the current implementation, not a claim that every design is final. The app was developed iteratively with AI assistance in this project thread. Being able to explain and verify a change matters more than claiming to have typed every line manually.

## Why the app exists

The creator wanted to learn Korean to connect with family, and found subscriptions and unsuitable lessons frustrating. That led to a free-first beta with level-specific paths, referenced material, listening and recall. The useful outcome is an understandable learning session, not maximizing time spent. Guest access and gentle, optional reminders follow that goal.

## Start here in the source

1. `apps/web/app/page.tsx` coordinates the current section, account, progress and open dialogs. React state changes the visible interface; effects restore and persist data. Large inactive interfaces use Next dynamic imports so visitors do not need all their code immediately.
2. `apps/web/app/curriculum.ts` combines authored lesson collections. `learning-profile.ts` chooses suitable starting material and prerequisites. A self-reported level opens appropriate starting lessons; it does not mark earlier lessons mastered.
3. `apps/web/app/ui/lesson-questions.ts` prepares varied lesson questions. `lesson-modal.tsx` runs practice and quiz phases. Missed questions return later. Retries do not increase the first-attempt score. `lesson-answer.ts` accepts existing approved alternatives and conservative English spelling slips with a correction note; it is not unrestricted semantic grading.
4. `apps/web/app/progress.ts` defines progress and review updates. Guest data uses separate browser keys from account progress. `ui/guest-learning.tsx` tells nested practice components which mode is active. Guests get listening/writing practice; protected AI requests still require an account.
5. `apps/api/src` contains the Nest API. Authentication guards protect account progress, tutor and transcription routes. The database connection uses configuration stored outside committed source. Do not put credentials in browser code or examples.
6. `apps/web/app/ui/tutor-page.tsx` sends a question with bounded recent dialogue and selected completed-lesson references. `tutor-conversation.tsx` manages chat, replay and voice-turn states. `apps/api/src/tutor` validates requests and applies the existing hosted inference policy. Model output can still be mistaken; this is not a fluent-teacher guarantee.
7. `ui/speech.ts` prepares and plays recorded Chris/Jessica clips. `browser-voices.ts` prepares the matching conversation voice model automatically on eligible desktops and on demand on eligible phones and synthesizes new audio on the device. `conversation-recording.ts` captures bounded turns; `local-speech-server.ts` prepares WAV data and requests transcription. Cancellation guards stop further preparation/upload after a canceled turn. Transcription is a wording aid, not a pronunciation score.

## Three concrete journeys

**A new guest:** open the landing page, choose no-email learning, pick a level/goals/time, then study. Progress stays in that browser. Clearing site data can erase it. No account server needs to finish before public content is shown.

**A signed-in learner:** the browser restores the session and loads saved progress before enabling account writes. An existing account's saved progress takes precedence over guest progress. An empty account can inherit the current guest session. A version guard prevents a late background session response from replacing a newly chosen guest or explicit login flow.

**A speech turn:** the learner explicitly starts recording, pauses for their selected interval, and submits bounded audio for transcription. The UI can show the recognized Korean and romanization. A recognition mismatch waits for confirmation rather than automatically counting as a wrong answer. Cancellation must stop later work and stale results must not replace a newer attempt.

## Why these tradeoffs were made

- Free hosting and capped hosted inference keep spending controlled, but can introduce cold starts and busy periods. Free does not mean unlimited capacity.
- Recorded audio gives stable voices for authored material. The approximately 430 MB browser model extends those voices to novel conversation, at a device/storage cost. Eligible desktops prepare it automatically after page render; phones and constrained connections wait for a user action; the initial transfer and device inference still take time. Fixed reading blocks and Speak cards have hosted recordings and do not wait for that model.
- Browser storage makes no-email learning possible without opening anonymous AI endpoints. The tradeoff is no automatic cross-device backup for guests.
- Startup JavaScript was measured before and after deferring interfaces. `npm run perf:startup` reports exported home script sizes and enforces a 360,000-byte gzip budget. This is an asset-size metric, not proof of a particular phone load time.
- Sharing, feedback and calendar reminders are user-controlled. Donation features remain off; email reminders are preparation only. No new attention analytics or automatic contact campaigns are enabled.

## How to investigate a change yourself

Pick one user action and trace its button handler to the state change, storage update or API call. Ask: what input is accepted, what fails, what happens when canceled, and which test proves the behavior? Read a small function first rather than trying to memorize the whole app.

Useful commands from the repository root:

```sh
npm test
npm run audio:check
npm run build:hosted
npm run perf:startup
```

The hosted build requires `NEXT_PUBLIC_API_URL` to be set to the existing API URL or `/api`; use the existing deployment configuration. Do not publish secret environment files. Tests use synthetic fixtures, not the user's microphone or private conversations. A passing build does not replace actual phone testing, native Korean review or a small invited beta.

## A truthful interview explanation

“I started this project to make Korean learning more accessible for people connecting with family. I used AI assistance, then reviewed and tested changes. Feedback showed that first visits waited on account services, so I separated public rendering from account restoration and added guest learning. I measured startup script size before and after code splitting. I chose optional accounts and user-controlled reminders rather than collecting attention data by default.”

Use that as a starting point, not a script to recite. Only claim decisions and results you can explain. The dated documents in `docs/` contain the detailed evidence and limits.

October 21, mobile Listen follow-up: Listen now unlocks its reusable audio element inside the tap gesture before awaiting synthesis. Chat controls have 44px minimum touch targets, wrapping replies and 16px mobile composer text. Unsupported novel replies explicitly say audio is unavailable rather than offering an apparently broken Listen action; fixed recordings remain playable. The synthesis adapter releases per-utterance tensors in finally, including failure paths, and releases denoising-step inputs/outputs immediately after copying their data. Shared voice styles are retained. Synthetic inference tests confirm ownership and exactly-once disposal; this does not establish a physical iPhone memory or latency improvement. Current unknown-memory iPhone guard remains: full generated Chris/Jessica audio is still blocked pending a genuinely smaller verified runtime/model or a free hosted synthesis resource. Removing the guard would reintroduce the reported crash risk. No paid services or alternative device voices enabled.

Reference for lifecycle semantics: https://github.com/microsoft/onnxruntime/blob/main/js/common/lib/tensor.ts . The implementation was developed with AI assistance; its deterministic synthetic tests check success and mid-denoising failure, not acoustic quality or physical touchscreen behavior.


## Sign-in and conversation availability (2026-10-22)

The login endpoint now returns the verified learner and a learningProgress snapshot together. The browser skips a second progress request when this field exists, then removes it from the account object. The separate progress endpoint still works for existing clients. No password or session rules changed.

The conversation starter buttons first open app-authored guided practice from ui/guided-conversation.ts. Its choices have meanings and references, and partner lines use existing recorded voices. This requires no AI requests. A learner can switch to open-ended AI explicitly. If the AI returns a limit or service-unavailable response, typed practice offers the labelled guided flow rather than ending at an error. Scripts do not evaluate arbitrary free text or pretend to be AI. Full reasoning and test limits: sign-in-and-always-available-practice-2026-10-22.md.

Correction, later October 22: primary conversation starters now use actual AI again; guided scripts are optional only. Both typed and voice turns share recent conversation history. Before sending history, the browser keeps only role and content: display-only reply/partner fields caused strict API validation to reject reply suggestions. A regression uses realistic UI turns against the actual request schema. See restore-ai-conversation-2026-10-22.md for evidence and free usage limits.

October 22 follow-up: generated conversation lines now prepare audio while visible, using an already-ready engine. Listen joins an identical in-flight synthesis rather than generating it twice. Reply suggestions reject exact echoes of the question and malformed responses. Session restoration returns progress alongside the verified account, removing one browser/server round trip while retaining compatibility with older API responses. See conversation-preparation-2026-10-22.md for the tradeoffs and test evidence; these changes do not guarantee instant model startup or perfect AI translations.

The browser's generated-audio cache also has an 8-MiB total budget, in addition to its six-clip count limit. Old cached audio is discarded when needed; the currently requested large audio can still play without being kept for replay. This limits retained clips, not the voice model's total memory. The change and synthetic evidence are described in conversation-preparation-2026-10-22.md.

Sign-in follow-up: session lookup no longer performs an expired-session deletion on every read; the expiry check remains in the SELECT. Session creation performs cleanup and insertion together, saving another database round trip. Render's free instance wake-up still delays requests before this code can run. See sign-in-latency-2026-10-22.md for the evidence, limits and verified Next.js security patch.

Beta regression check, October 22: live testing found the AI could repeat the learner's entire Korean message. The conversation path now rejects that exact echo before saving or reading it aloud, keeps the typed draft and offers explicit retry. This uses the existing normalized comparison also used by reply suggestions; it does not judge semantic quality or silently consume another provider request. See beta-readiness-2026-10-22.md for tests, device limits and remaining beta risks.

Chat read-aloud: the reusable playback element stays hidden; Listen and Stop audio are the controls, including another Listen tap if Safari blocks autoplay. Different synthesis jobs are serialized because the worker can generate only one line at a time. This avoids busy errors resetting the model, while keeping the same voices, generation quality settings and speaking pace. Details: chat-audio-controls-2026-10-22.md.

Bubble replay: partner message content is now a native replay button, with translation controls outside it. Novel browser-generated replies play complete sentences in sequence and prepare the next while the first plays. This can reduce the wait to the first audio; it does not make AI responses or cold model setup instantaneous. A single warmed-engine measurement and the cancellation/pace tests are documented in bubble-replay-2026-10-22.md.

Node security update (2026-10-22): both Render services pin Node 24.22.1; see docs/node-security-2026-10-22.md for the advisory, scope, and verification.

Speak playback recovery (2026-10-23): startup now releases on cancellation, timeout, and media failure; Speak can interrupt Listen. See docs/speak-card-recovery-2026-10-23.md for catalog coverage, short-word feedback, sources, and test limitations.

Beta follow-up (2026-10-23): conversation practice notes use authored guidance while dialogue stays AI-generated; voice sessions pause on page leave. Scoped Neon CLI patch overrides clear the known dependency advisories. See docs/beta-followup-2026-10-23.md for sources, tradeoffs, test evidence, and physical iPhone limitations.

Ding and conversation openings (2026-10-23): corrected missing success sounds and added gesture-time sound unlock after Stop & check. Exact prepared short openings can play while later text generates, without changing TTS pace. See docs/ding-openings-2026-10-23.md for evidence and limits.

Native practice sound recovery (2026-10-23): feedback uses a reusable native audio clip instead of a Web Audio context, with visible retry if playback is rejected. Conversation prompts request a brief meaningful first sentence; all voice speeds remain unchanged. See docs/native-practice-sounds-2026-10-23.md for measurements, implementation tradeoffs, and unconfirmed iPhone outcome.

Completed-card feedback (2026-10-23): the screenshot identified the separate Practiced · Next card action. That branch now plays the same optional sound as first-time completion without awarding progress again. See docs/beta-flow-audit-2026-10-23.md for the failing reproduction, 227-test result, browser walkthrough, deployment, and remaining beta limits.

Letter introductions (2026-10-23): lesson-questions.ts derives a short pronunciation introduction from the existing Hangul letter data. LessonModal shows it once per letter during practice, then stores the letter key in its existing seen-topics list. The Listen button uses the same recorded voices and selected pace. Quizzes skip this teaching screen. Website headings now describe the activity instead of repeating small-step slogans. See docs/letter-introductions-2026-10-23.md for sources and checks.

Beta FAQ (2026-10-23): public help now distinguishes guest browser storage from account sync and describes current voice preparation/cache limitations without the obsolete 430 MB promise. See docs/beta-faq-2026-10-23.md for evidence. Playback and storage behavior are unchanged.

Letter audio transition (2026-10-24): leaving a pronunciation introduction now runs the same audio cleanup as a question change. This prevents overlapping audio and stale busy/error state while keeping the current voices and pace. See docs/letter-audio-transition-2026-10-24.md for the reproduction and synthetic browser check.

Website analytics (2026-10-24, explicitly authorized): RootLayout loads a production-host-only Cloudflare beacon after hydration, with automatic SPA measurement off and browser privacy signals respected. It supplies no custom learner events or identifiers. The public token is not an API credential. The privacy page describes the collection; docs/web-analytics-2026-10-24.md explains metrics, limitations, tests, and removal.
# Private developer reporting

The hosted Developer section uses the existing account session plus a server-side owner-email check. The browser's developerAccess flag only controls navigation; the guarded API controls access to existing project quota totals. The report does not expose learner records or enable new event collection. See `docs/developer-section.md` for authorization, interpretation and verification details. Beta invitation edits stay on the user's device until they choose to copy or share them.
# Service checks and AI allowance

The private developer page now puts service checks and allowance ahead of traffic/history. Its health request checks the existing API/database endpoint without spending an AI request. The quota summary reads existing UTC reservation counters without increasing them. Cloudflare request handling keeps only the latest sanitized tutor/speech outcome in process memory; it never records content or raw errors. A 429 is labeled rate/quota limited rather than confirmed free-allocation exhaustion. See `docs/developer-health.md` for evidence, limits and rollback.

# A focused first session

Brand-new learners see a focused Today view during the first three existing Hangul lessons. A pure helper reads the curriculum route and completion IDs; it does not create progress or skip prerequisites. The full-dashboard option is remembered only in app memory for that account. Starter lesson questions stay in their authored choice/typing form instead of being automatically replaced with speaking turns. Listening remains available. After a completion, the next lesson and an optional feedback link appear. See docs/first-session-design.md for browser-test evidence, limits and rollback. AI assisted this implementation; no new Korean content or learner tracking was introduced.

Request parser hardening (2026-10-28): the API uses patched upstream request
parsers and validation dependencies. A disposable loopback test checks that
malformed compressed JSON does not stop subsequent requests. Voices, pace,
account behavior and request limits are unchanged. See
docs/request-parser-security-2026-10-28.md for sources, verification and remaining
development-tool audit findings.

Personalized Today (2026-10-29): after the three-lesson beginner introduction,
Today now starts with one eligible recommendation from the learner's existing
level/interest route, optional due review, and collapsed alternatives. Settings
updates the plan; the full dashboard remains optional with a return button.
No new tracking, AI requests or progress writes were added. See
docs/personalized-today-design.md for the code map, test evidence, tradeoffs,
AI assistance and the real-user validation still needed.

File-preview accounts (2026-10-29): a loopback-only, credential-free health check
recognizes static previews with no account API. Their account modal offers the
existing live website and an explicit return to guest practice. Hosted sign-in,
cookies and learner data are unchanged. Personalized action buttons have 44px
minimum height. See docs/preview-account-service-2026-10-29.md for the root cause,
synthetic test evidence, Cloudflare assessment and remaining verification limits.

Live account recovery follow-up (2026-10-29): DatabaseService now handles pg idle
connection errors so they cannot escape as unhandled pool events. It logs only
fixed stages and allowlisted codes for failed queries, then propagates failures
without replaying writes. The creator clarified that the original account report
was on the live site; this is distinct from preview routing. See
docs/live-account-recovery-2026-10-29.md for reproduction evidence and the actual
sign-in retry still needed to confirm the reported failure is resolved.

Optional Firebase preparation (2026-10-29): the creator selected Firebase. A
separate Google sign-in exchanges a verified Firebase token for the existing
Saegim session. Linking an existing email requires its current password and
never rewrites progress. The UI/SDK are lazy-loaded; guest and password flows
remain. The Spark project, Google provider and server/web configuration were activated
with explicit creator approval on October 30; the unused download key was replaced
through public-certificate upload. First real Google consent/linking and physical
Safari verification still require the creator.
See docs/firebase-auth-design.md and docs/firebase-auth-setup.md for the code map,
verification, deletion/recovery tradeoffs, activation permissions and AI assistance.

### Reading the developer dashboard

The private `/developer/` screen separates sources: existing API reservation
counts and manual health checks appear inside Saegim; actual visits, referrers
and page performance open in Cloudflare. `app/developer/report.ts` checks the
snapshot shape and computes the labeled totals. A missing report is an error,
not zero visitors. Internal developer/preview pages no longer install the
Cloudflare beacon. See `docs/developer-health.md` for evidence and limitations.

Provider reliability is now aggregated in `apps/api/src/provider-health.ts` with
fixed counters and latency buckets. The owner report presents those as observations
since server restart; successful provider responses do not prove correct Korean,
accurate transcription or completed playback. Daily token reservations remain
budget estimates. The coverage table names what has not been measured.

The creator subsequently approved the read-only Cloudflare connection. Traffic
now has a separate owner-guarded `/v1/developer/traffic` endpoint. The fixed query,
size/time limits, five-minute cache and stale-state handling live in
`apps/api/src/cloudflare-analytics.ts`; only the Render API holds its read token.
The developer-only `CloudflareTraffic` component displays those aggregate visits,
performance and category lists independently of the account-health request. No
additional learner events are collected. See the embedded-traffic section of
`docs/developer-health.md` for the data boundary, expiry and test evidence.

Review also offers an optional listen-first checkbox. It hides the Korean until
Reveal, reuses the selected voice at the same pace, and leaves recall ratings to
the learner. It adds no homepage panel or stored preference. Playback failures now
release the Listen button so a learner can retry or reveal and continue. See
`docs/listen-first-review.md` for the reasoning, synthetic tests and limitations.

Lesson playback recovery (November 5, 2026): `lesson-modal.tsx` now catches
rejected playback promises and releases its busy state in `finally`. The learner
can retry Listen or continue writing. The existing attempt counter prevents an
old playback failure from changing a new lesson step. This AI-assisted fix follows
the existing Review recovery pattern. Two synthetic regressions check failure,
successful retry and obsolete results. All 296 tests passed. Physical iPhone
playback and the historical Render API exit still require separate verification.

API startup incident (November 5, 2026): Render logs at 13:31:20 showed
`Connection terminated due to connection timeout` in `DatabaseService.onModuleInit`.
The replacement process started successfully at 13:31:34. The first readiness
query previously had one attempt with a five-second connection timeout. It now
makes up to three attempts for recognized temporary connection failures, waiting
one and then two seconds between attempts. Permanent errors still fail immediately.
Only `SELECT 1` readiness is retried. Existing request queries and transactions
retain their failure behavior. Logs use a fixed message without connection details.
AI assisted the diagnosis and fix. Synthetic tests reproduced the startup failure
before the patch and cover recovery, retry exhaustion, immediate authentication
failure and sanitized diagnostics. All 298 tests and the API build passed.
References: https://node-postgres.com/apis/pool and https://render.com/docs/health-checks.
The underlying reason the database connection timed out is still unconfirmed.
Commit `1357ab0` deployed successfully as `dep-dbmfnvmi0phs739eeq1g` on the
existing free API service. Render logged successful startup and marked it live.
The same-origin health check returned HTTP 200 with the database connected, and
anonymous developer access remained HTTP 401. Synthetic tests exercise timeout
recovery; a future production timeout has not yet been observed on this release.

Analytics interpretation (November 5, 2026): the owner traffic cards now compare
their displayed p75 LCP, INP and layout shift with Google's good-range targets
(2,500 ms, 200 ms and 0.100). Missing values show No assessment. Existing sample
counts, snapshot dates and stale notices provide context for those labels.
`webVitalAssessment` in `developer/traffic-report.ts` handles inclusive boundaries
and preserves a real zero. Synthetic tests cover boundaries and invalid values.
The source guidance is linked inside Metric definitions & privacy at
https://web.dev/articles/vitals. AI assisted this presentation improvement.
GitHub publication recovered on November 6. Commit `e61a075` is live through
Render deploy `dep-dbn32tpsrm7s73d81nq0`. The published developer JavaScript
returned HTTP 200 and contains all three assessment labels. Eight focused
analytics/database regressions passed before publication. The prior full suite
passed 299 tests and the hosted build passed. The owner dashboard's live visual
layout still needs a separate browser check.

Landing scene (November 10, 2026): the existing Hangul illustration now sits
inside a sunrise arch with two layered hills. Decorative geometry lives in an
aria-hidden, pointer-events-none backdrop. A short CSS sequence draws the three
pieces of 한 toward the central syllable. Added motion runs once, finishes within
four seconds and is enabled only with prefers-reduced-motion: no-preference.
The static scene remains visible with reduced motion. Artwork uses existing
colors and inline geometry, adding no external asset requests or animation library.
AI assisted the implementation. All 299 tests and the hosted build passed.
Startup JavaScript measured 356,285 gzip bytes against the 360,000-byte budget.
Browser checks covered the desktop composition, a 375px layout without horizontal
overflow, sample-answer feedback and entry into guest onboarding. Browser warning
and error logs were empty. Physical-phone testing and runtime emulation of the OS
reduced-motion preference were not performed.

### Landing scenery follow-up
The landing illustration now keeps its readable white cards in separate top and bottom lanes, with decorative Hangul orbiting the central syllable. Faint background letters move with scrolling where CSS view timelines are supported; other browsers show static decoration. A scenery pause button and reduced-motion rules keep the movement optional. This was implemented with AI assistance using CSS rather than another animation dependency. Verification: 299 automated tests and the hosted build passed; desktop and 375-pixel browser layouts were inspected, including the pause control. This is responsive browser testing, not physical iPhone testing. Startup JavaScript remains within the existing budget (356,500 gzip bytes).

### Visible falling Hangul
The creator found the edge-only scroll effect too subtle. It now uses 16 staggered glyphs across a fixed viewport layer, falling continuously with CSS transforms. It cannot intercept clicks, supports the scenery pause control, and remains static under reduced motion. No animation library or network requests were added. AI-assisted verification: 299 tests and the hosted build passed; browser inspection confirmed visible moving glyphs, working pause/resume, and no horizontal overflow at a 375-pixel layout. Physical-device performance has not been measured.

### Repeatable scroll reveals
Landing content sections now fade and lift into view, and reset after leaving the viewport so they reappear on a return scroll. IntersectionObserver only changes presentation classes; content remains in the document and keeps its layout space. Keyboard focus forces a section visible. Unsupported browsers, reduced-motion preferences, printing, and paused scenery retain readable content. The observer disconnects on unmount. AI-assisted verification: 299 tests and the hosted build passed; browser checks confirmed a section entering at opacity 1, leaving at opacity 0, working sample controls, and no horizontal overflow at 375 pixels. No physical-phone test was performed.

### Stronger entrance choreography
At the creator's request, section entrances now lift 48 pixels with a slight scale and spring-like settling. Learning-path and promise cards follow at 80/160/240 millisecond intervals. Exit transitions remain shorter. The existing pause control shows every section and card immediately; reduced motion bypasses these effects. CSS-only change, AI assisted. Hosted production build passed, browser inspection confirmed the stagger timings and final readable state, pause disabled transitions, and the 375-pixel layout had no horizontal overflow. No physical-device performance claim is made.

### Phone scenery tuning
The yellow sun is decorative. Small screens now use a smaller sun, eight rather than sixteen falling glyphs, a shorter section entrance, and a tighter orbit that clears the caption. This reduces simultaneous decoration without adding dependencies or changing learning features. AI-assisted verification: hosted build and 320/430-pixel browser layout checks, with no horizontal overflow. These checks do not measure actual iPhone Safari performance; a connected Mac's Safari Web Inspector is the next device-testing step.

### App motion system
A small app-motion stylesheet gives navigation a brief lift, dialogs a soft scale entrance, new conversation turns a short arrival, and controls immediate press feedback. All new motion respects reduced motion. Touch avoids persistent hover movement, and phone transitions are shorter. No AI/audio logic or playback speed changed. Animations finish without retaining transforms, avoiding a persistent containing block around nested dialogs. AI-assisted verification: 299 tests and hosted build passed; local synthetic guest navigation through Learn, Speak and AI Tutor plus Settings open/close worked; desktop timing 360ms and phone timing 280ms were observed, with no horizontal overflow or console errors. Physical-device frame rate and live AI/audio were not tested in this styling pass.

### Practice celebration and conversation continuity
The top navigation no longer carries a scenery pause button. Its optional motion control is under footer Display preferences; system reduced-motion support stays in place. Scenery is CSS/SVG shipped with the page, not a separate download. A delighted, thumbs-up Saegim appears for 1.1 seconds when marking a speaking card practiced, including revisits; it does not intercept taps or delay the existing next-card timing. Its timer cleans up on unmount. Conversation requests retain the first exchange plus four recent exchanges after the history window fills, preserving topic context within the existing eleven-message cap. Speech no longer combines a short opening with a second sentence when the resulting chunk exceeds 48 characters; this reduces text queued before initial synthesis without changing voices or pace. It does not guarantee generation latency or eliminate cold-start downloads. AI-assisted verification: 300 tests and hosted build passed; synthetic guest checks verified first and repeat practice celebrations, automatic cleanup, card progression, and 375-pixel fit with no console errors. No private learner content or microphone was used, and no physical iPhone speed measurement was made.

### Visible next-card flip
Practiced now turns both the prompt and the listening/writing panel outward during the existing 400ms completion interval. The keyed replacement panels turn inward over 380ms. Completed-card revisits use the same guarded interval without awarding completion again. Prompt and practice keys are distinct to prevent duplicate React siblings. New effects are disabled under reduced motion. AI-assisted verification: 300 tests and hosted build passed; synthetic guest UI confirmed outgoing/incoming animation names, exactly one prompt/panel after advance, controls restored, and no horizontal overflow at 375 pixels. No microphone, private learner content or physical-device measurements were used.

### Progress, earned unlocks and saved feedback
Existing lesson/speaking progress transforms now use a 300ms ease-out rather than layering another animation. The roadmap briefly highlights lessons that became available after an actual completion; initial placement and level changes do not earn a celebration. Unlock timers clean up. Successful profile saves show a checkmark and polite status with a 240ms entrance; error messages retain alert behavior. No request waits for motion, no animation dependency was added, and new effects respect reduced motion. AI-assisted verification: 301 tests and the hosted build passed, including synthetic earned-unlock versus placement and timer-clear checks. A local guest profile save showed the successful checkmark, the initial roadmap had no false highlights, and 375-pixel layout checks found no horizontal overflow or browser errors. No physical-device frame-rate measurement was made.

### Weekly checkpoint prototype (not deployed)
The optional checkpoint lives in a collapsed panel inside Review. It selects up to five distinct existing questions only from completed authored lessons, round-robin across lessons with recent completions first. Unknown lesson IDs, duplicate completions, generated-practice-only lessons and supplemental practice-only questions are excluded. If fewer than five eligible questions exist, the actual smaller count is shown. Existing answer matching, tips and references are reused; this does not add editorial verification to existing content. Each answer gets feedback, then the recap lists lesson topics to revisit and can start a round of missed questions. There is no timer, deadline, streak penalty, analytics event, account write or review-schedule change. Results live only in component state. The separate /checkpoint-preview/ route uses three clearly labeled sample completed lessons so the creator can try it without changing their account; it is marked noindex. AI-assisted implementation. Evidence: 303 tests, hosted production build, and manual synthetic browser run with one deliberate miss yielded 4/5, a one-question retry, working early exit, no console errors and no horizontal overflow at phone width. Startup stays below the existing 360,000 gzip-byte limit. This prototype is pushed for safekeeping but should not be deployed until the creator has tried it.

### Learning-screen visual preview
Today and the learning sections now use warm paper/sage surfaces, editorial display headings, larger controls, and a shared responsive spacing system that follows the landing page. Beginner Today retains its accessible section label while removing its duplicate visible headline; its recommended lesson and the personalized recommendation share a small decorative Hangul/mascot composition. That composition is hidden on small phones to preserve room for learning. Vocabulary topic buttons are now inside a native Browse topics disclosure, keeping search easier to reach. Feedback is a quieter strip. No account, recommendation, audio, AI or progress semantics change. AI-assisted verification: 303 tests and hosted build passed, including existing personalized Today action checks. A local synthetic guest walkthrough covered all seven navigation sections at desktop and 375-pixel widths without horizontal overflow; the topic disclosure and topic selection worked. No private account or microphone was used and physical iPhone frame rate was not measured. This remains a local visual preview alongside the unpublished checkpoint prototype; do not deploy the prototype bundle before creator review.

### Consistent audio and practice panels
Shared panel tokens now align the guest listening/writing box, signed-in speech panel, local recording panel and lesson speaking exercise with the other learning cards: sage inset surface, 16px corners, consistent border/padding, 12px controls, 46px selectors/answer fields and clear spacing. Outer practice/session containers retain a larger 20px radius for hierarchy. Recording and stopping border colors remain distinct. Phone voice/pace controls stack and action buttons wrap. This is CSS-only; audio, microphone, model, request and saved-progress behavior is unchanged. AI-assisted verification: hosted build passed within the startup size budget; local synthetic guest checks verified voice dropdown selection and a correctly matched written answer, 375px fit, single-column controls and no console errors. No microphone or private learner content was used. This remains in the local visual preview with the unpublished checkpoint.

### Matching build-and-write practice
The Hangul block builder's CSS module now consumes shared panel/control colors and border variables, matching the other practice sections. It uses an outer paper panel, sage inset tile groups/audio box, 16px inset corners, 12px controls, readable headings and 46px mode buttons. Consonant/vowel groups stack on phones and audio stays within its panel. The heading reflects writing versus tile mode. No composition, matching, audio or progress logic changed. AI-assisted verification: 303 tests and the hosted build passed; synthetic guest UI checks assembled ㄱ+ㅏ, accepted 가 in writing mode, switched modes, and showed the result/audio panel at 375px without horizontal overflow or console errors. No microphone or private learner content was used. This remains part of the local visual preview, not a public deployment.

### November 13 approved release
The creator approved the preview bundle for public release. This supersedes the earlier hold on deploying the checkpoint and visual previews. Render successfully published code commit 80c6d0c from fix/windows-local-setup after 303 tests and a hosted build passed (357,758 gzip startup JavaScript bytes, below the 360,000-byte limit). Verified public homepage HTTP 200, new shared layout stylesheet and recommended panel in the browser, plus HTTP 200 for the clearly labeled checkpoint demo. No API deployment, credentials, billing, accounts or progress changes were made. Prior live website code 3516d79 remains the rollback reference. Physical-device testing was not performed for this release.

### November 13 section usability audit
Reviewed Today, Learn, Practice, Review, Words, Speak and AI Tutor in the local synthetic guest workspace at desktop and 320px phone widths; no horizontal overflow was observed. Verified lesson open/close, Settings open/close and checkpoint completed-lesson guidance. Fixed an observed Words recovery gap: native search now has a labeled Clear search action that preserves category, and empty states explain learned-word versus general filters with a reset-to-all action that restores focus. Resets also clear stale remote pagination state. Checkpoint Hangul answers now use the shared Korean keyboard; romanized/English answers retain a simple field. Its form prevents Enter from checking or advancing while Korean IME composition is active. Phone search/checkpoint input text uses 16px. AI-assisted evidence: 305 tests and hosted build passed (357,895 startup gzip bytes); synthetic browser clear/reset recovered all 276 built-in words, preserved focus, and produced no console errors. New tests cover keyboard selection and composition-safe Enter. No microphone, private chat or live provider call was used; this audit does not claim physical-device or authenticated AI/audio verification.

### Account and owner-dashboard organization
Account now groups Settings and the existing owner-only developer link above the plan overview, avoids an empty email separator for guests, and places export/removal controls in a separate native disclosure. Existing export, deletion confirmation, sign-out, access checks and account IDs are unchanged. Account/Settings use the shared typography and a sticky close row. The developer dashboard leads with health; request totals move under request history instead of resembling visitor totals. Its report panels, state borders, typography and sticky mobile section navigation match Saegim. Tables have focusable labeled scroll regions. No analytics expansion, provider/configuration change, credentials or permissions were added. Confirmed the real owner dashboard returned a freshly synced Cloudflare analytics report and marked hosted AI configured; no inference request was made. Render remains the website/API host. AI-assisted verification: 305 tests and hosted build passed. Synthetic guest UI checks opened Settings and the data disclosure without invoking export/delete. A separate localhost-only fixture server (3047) labeled SYNTHETIC LOCAL PREVIEW exercised dashboard states without real data or provider calls. Actual measured 375px account/dialog and dashboard layouts fit without body overflow; no console errors. No physical iPhone or live audio/AI test was performed.

### External monitoring and search verification
The free UptimeRobot account checks the public website and API health URL independently every five minutes, with owner email alerts. The API timeout allows 60 seconds for hosting wake-up; neither check spends AI inference quota. Google Search Console ownership is prepared through public metadata, with the existing sitemap ready for submission. Sentry is gated on the creator's legal signup acceptance and is not collecting learner data. See docs/runbooks/external-monitoring.md for recovery steps and rollout limits. AI-assisted validation: 305 tests, hosted build and exported verification tag passed; API HEAD returned HTTP 200. Startup JavaScript remains 357,893 gzip bytes, below the 360,000-byte budget.

### Privacy-filtered browser crash reports
After the creator accepted Sentry terms, error-only reporting was added with the pinned official browser SDK, separate from startup code. It loads after window load plus 1.5 seconds and only on the public hostname without DNT/GPC; internal and preview routes are excluded. Its only automatic integration catches unhandled JavaScript errors/rejections. Before sending, a strict allowlist retains an error category and same-origin static code line/column, replaces the error message, and drops user context, requests, breadcrumbs and other fields. Repeated stacks are deduplicated and ten reports per page are allowed. Sentry's IP-storage prevention is enabled and source scraping disabled. No recordings, transcripts or AI instrumentation are attached. This privacy tradeoff limits diagnosis: handled application failures and errors without an app-code frame are not reported, source maps are not uploaded, and errors before SDK readiness are missed. UptimeRobot separately monitors website/API HTTP status. AI-assisted verification: 309 tests, a real SDK envelope inspected using synthetic content, successful synthetic event flush, and hosted build below the unchanged startup limit (358,787 gzip bytes). No physical-device or real learner content test is claimed.

### Learner follow-through
Today keeps one level-aware next unfinished lesson as its primary continuation action. Personal review now includes missed lesson questions immediately after a checked written/choice answer (or after continuing a speech result), without storing the submitted answer or completing the lesson. The existing review collection and scheduling handle these items; repeated misses reset the matching card instead of making duplicates. Focused Today and the beginner route offer up to five mistake cards. The existing checkpoint now identifies its completed-lesson sources and is reachable as a learning recap; it does not pretend to know which vocabulary was learned this calendar week.

Speak has mutually exclusive wording-check and pronunciation-comparison modes. Comparison uses the existing bounded microphone capture with explicit start/stop and a 20-second cap. Its WAV stays in an in-memory object URL, is never submitted to transcription, and is discarded on replacement, manual removal or leaving the mode/card. Example playback keeps the selected Chris/Jessica voice and pace. It is a self-comparison tool, not an automated pronunciation score. Owner launch tools link to existing monitoring/search/hosting dashboards only after developer access succeeds, without adding telemetry.

AI-assisted evidence: 312 tests passed, including synthetic mistake merge/reset and recording URL/cancellation lifecycle checks. Browser checks used a synthetic local guest: an incorrect ㄱ answer appeared in Today and opened personal review; comparison mode opened without requesting a microphone. The measured narrow Speak viewport was 360px with 360px body width and no warning/error console entries. The clearly labeled checkpoint demo listed three completed source lessons and started its five-question round; the owner dashboard used a clearly labeled synthetic report fixture. No physical-device microphone, private learner content or new AI-provider call was tested. Continued learning selects the next unfinished lesson; partially answered question restoration is not claimed.

Typography follow-up: recap, pronunciation-comparison and personal-review panel titles now use the existing Georgia heading stack, weight and responsive sizing. Their explanatory text inherits the existing system/Korean body stack and shared spacing. CSS-only change; no new fonts or runtime behavior. Hosted build passed at 359,210 startup gzip bytes. Browser computed styles confirmed Georgia for the recap heading and the shared system font stack for its information text. AI assistance was used.

Today title follow-up: the creator identified Ready to practice your Korean? as the exact reference (Georgia, serif; weight 500). Fixed the separate CSS-module headings used by focused Today and the beginner route, including questions to revisit and first-three-lessons titles; matched the checkpoint preview page title too. Browser computed styles confirmed the reference family and weight across those local guest headings. Hosted build passed at 359,210 gzip startup bytes. CSS only, no font files or JavaScript changes; AI-assisted implementation.

Unified interface font: the creator clarified with a screenshot that headings, information text, labels and buttons should all share the Georgia reference face. The previous title-only changes did not satisfy that request. The global body now uses Georgia, serif, and text inputs/textarea/select inherit their containing font; buttons and links already inherit. Explicit Korean-learning glyph styles and the branded Google sign-in control retain their specialized fonts. This is a font-family change, not a change to learning behavior or a new font download. AI assistance was used.
Verification: hosted build passed at 359,209 startup gzip bytes; browser computed styles confirmed Georgia, serif for the guest welcome line, main title, description, lesson title, lesson information and primary button.

The creator reversed the global Georgia-body change. Restored styles.css from b36ede7: shared interface body text uses the original system sans-serif stack again, while the established serif headings remain. This supersedes the unified-interface-font note above. No learning behavior changed.

Rollback build note: the first build displayed a Next.js security warning for GHSA-mfr8-8qww-v76h / CVE-2026-119790. The official Vercel advisory lists 16.4.5 as patched and requires a use-cache function also invoked through unstable_cache while reading root params. No use-cache/unstable_cache usage was found under apps/web; the hosted site exports static HTML and uses a separate account API. This supports proceeding with the font-only rollback, but is not a dependency security clearance. A verified patch update remains recommended as separate work. Source: https://github.com/vercel/next.js/security/advisories/GHSA-mfr8-8qww-v76h . No dependency or warning configuration was changed.
The build retry hit the same advisory warning. Restored the existing verified b36ede7 Render artifact instead; dashboard reported rollback Live with no configuration differences. Source rollback 2a3308a is on GitHub. Live browser computed styles confirmed system sans-serif body/lesson descriptions and Georgia headings. No dependency, credentials or account/progress changes.

Speaking-mode usability (November 17): code inspection found the two mutually exclusive speaking modes used identical quiet-button styling, with no visible selected state. Added a scoped selected treatment, keyboard focus outline, 48px minimum touch targets, a single-column layout below 480px, and one contextual explanation distinguishing transcript matching from learner-led pronunciation comparison. Preserved fonts, recording behavior, voices and pace; no assets or dependencies added. AI-assisted implementation. Verification: all 312 tests and web TypeScript checks passed; git diff --check passed. Hosted build remains blocked by the existing Next.js security advisory guard, so this change is local only and has not been pushed or deployed. Browser/device layout verification remains pending; the prior local preview server was unavailable. No physical-device testing or speed improvement is claimed.

November 17 security follow-up (AI-assisted): verified the official Vercel advisory GHSA-mfr8-8qww-v76h (https://github.com/vercel/next.js/security/advisories/GHSA-mfr8-8qww-v76h), which lists 16.4.5 as patched, and the official 16.4.6 patch release notes (https://github.com/vercel/next.js/releases/tag/v16.4.6). Updated only the pinned Next.js version from 16.4.1 to 16.4.6 and its matching env/SWC lockfile entries; no forced audit fix, other dependency upgrades, billing or provider changes. All 312 tests, TypeScript, and the hosted static build passed. Exported home startup JavaScript is 359,018 gzip bytes under the unchanged 360,000-byte cap; this is a bundle measurement, not a measured user latency improvement. Browser checks confirmed switching the existing speaking modes and the active styling; at an actual 360px viewport both controls measured 48px high with no document horizontal overflow. No microphone capture or physical-device testing occurred. The full npm audit still reports 20 findings (9 high, 10 moderate, 1 low) across other dependencies, including development tooling; Next is no longer listed. This fixes the specific Next build blocker, not all dependency findings. Install-time npm output reported zero findings inconsistently; the separately saved full audit is the source of truth. Remaining findings require individual advisory and reachability review before further changes.

Release verification: pushed 1b4f437 (including the previously unpublished 5091f42 speaking-mode layout) to GitHub. Existing free Render static deployment dep-dbub52o8v5cc738ilh40 reported Deploy succeeded|Live, with Next.js 16.4.6 in its build log and 358,977 startup gzip bytes. The live index page loaded and its actual served stylesheet contained the speaking-mode rules; computed body font remained the original system sans-serif stack. Local browser switching back to wording mode was also confirmed. Separate API build passed, but the API service was not redeployed because no API source changed. Other npm audit findings remain open as documented above.

Practice animation polish (November 17, AI-assisted): added three short, one-shot CSS effects: a 220ms selected-mode settle, a 240ms speech/recap feedback entrance, and a 420ms mascot nod only for matching speech. All are inside prefers-reduced-motion: no-preference, use opacity/transform only, and add no JavaScript, timers, assets, network requests or interaction locks. Existing action timing, voices and pace stay unchanged. Verified all 312 tests and the hosted build; startup JavaScript remains 359,018 gzip bytes. Local browser computed style confirmed practice-mode-settle on the selected control, and a synthetic written g response for ㄱ still matched normally. No microphone, inference quota, physical-device or user latency measurements were used; mascot speech and recap animations were checked at the CSS/selector level, not with live learner recordings.

Publishing status: f201fa9 is on GitHub, but Render redirected the deploy dashboard to its planned-maintenance notice. The notice says the dashboard is unavailable until November 17 at 7:00 p.m. Pacific, with no interruption to deployed services/databases. No deploy was initiated. The animation changes remain available in the local 3046 preview; the public site still uses the preceding verified release.

November 18 motion polish (AI-assisted): added a 320ms vocabulary entrance stagger (25ms steps, max125ms delay) only to the first six cards, plus a one-shot selected tutor-icon and focused/hovered speaker-icon pop. Effects use opacity and transforms under prefers-reduced-motion: no-preference. Hover-only speaker effects require a fine pointer; touch tutor tiles no longer retain their hover translation. No new JavaScript, dependencies, timers, images, requests, audio timing changes or server work. Browser inspection of the actual 276-card local Words screen confirmed only six cards have the entrance animation (one iteration) and the seventh has none. Desktop 1265px and actual narrow 375px viewports had no document horizontal overflow. Hosted build and 312 tests passed; startup JavaScript remains exactly 359,018 gzip bytes. These are bounded-rendering and bundle checks, not physical-iPhone testing or a measured user-load-time improvement. Reduced-motion gating was checked in CSS; the OS preference was not changed.

Selector follow-up before final publication: the older tutor-scenario class is not used by the current conversation component. Retargeted the new selection animation to the actual conversation-situations buttons with aria-pressed=true, using a 220ms small scale/translation settle. Speaker icons retain the separate pop. This supersedes the selected tutor-icon wording above. Final hosted rebuild passed at the same 359,018 gzip bytes. Guest testing confirmed AI access remains account-gated; no learner account was created and no conversation request was sent to test decoration.

Release verified: 904ba7b was pushed to GitHub and the existing free Render static service reported Deploy succeeded|Live (1m26s). The live index page served word-card-arrive on the first vocabulary card and the corrected topic-choice-settle CSS. Screenshot: work/mobile-tts-evaluation/animated-words-live.jpg. This release also publishes f201fa9, previously held by Render maintenance. No paid services or API deployment were introduced.

November 19 bounded vocabulary browsing (AI-assisted): the existing Words screen rendered 276 local cards immediately. It now renders 60 matches initially and adds 60 on each explicit Show more words action. Filtering still searches the full loaded word bank before slicing, so words outside the first batch remain discoverable. Search/category/collection changes reset the display batch. Remote dictionary pagination remains separate and appears after the loaded matching cards are displayed; expanding already loaded words does not itself fetch the server. Source references, audio targets, current animations, account progress and providers are unchanged. A React-rendered synthetic fixture reproduced 137 initial cards before the patch and now proves 60/120/137 expansion, complete coverage, beyond-batch search, correct audio target, and filter resets. All 313 tests passed; focused coverage was extended and rerun successfully. Hosted build passed at 359,076 startup gzip bytes (58 bytes above the prior build, still under the unchanged 360,000 cap). Actual local guest-browser checks confirmed 60/276 initial cards, 120 after expansion, geosil search finding 거실, and 60 after clearing. An actual 375px viewport had no document overflow. This reduces initial card DOM work, not proven user latency; no physical-phone or microphone tests occurred. A Replit integration was discovered and suggested but remains uninstalled/unconnected, so no Replit agent or AIDesigner service was used, no trial credit was consumed, and no production credentials were shared.

Publication confirmed: c0f621a is on GitHub and Render reported Deploy succeeded|Live (1m19s). The live Words screen was checked directly and displayed 60 of 276 matching words with a Show more words button; the DOM contained exactly 60 word cards. Replit remained uninstalled at the final connection check, so external collaboration is still pending the creator's connection.

November 25 security maintenance: patched the root Neon CLI's indirect Undici dependency from 7.30.0 to 7.30.2 within its existing allowed range, after checking official advisories and release notes. A loopback-only regression verifies that excessive response encodings are rejected without crashing the caller. All 314 tests and both builds passed; the browser bundle size is unchanged. This is a development-tool patch, with no change to learner accounts, voices, pace, providers or the live UI. See [the engineering evidence and limitations](undici-security-2026-11-25.md). AI assistance was used; other moderate/low audit findings remain open.

November 26 Replit isolation and regression review (AI-assisted): the clean checkout and GitHub branch both pointed to 85cf6b8 before this documentation update. Searching tracked app, test and script directories found no Replit prototype project ID, mockup route or experiment component references. The public homepage returned HTTP 200 and contained no Replit preview embed; the API health endpoint returned HTTP 200 with database connected. This verifies the checked source and response, not every historical external action. The separate Replit prototype has not been merged into this application.

All 314 automated tests passed, including synthetic microphone, playback cancellation, conversation, lesson and account regressions. Web TypeScript checking passed; the audio manifest validated 1,878 clips (798 Hangul block clips). The existing exported startup bundle measured 359,076 gzip bytes against the unchanged 360,000-byte cap. No application source changed, so no rebuild or deployment was necessary. These checks do not establish physical iPhone playback, live AI latency or an absence of all bugs. Voices, speaking pace, providers, accounts, progress and analytics collection were left unchanged. No learner recordings or private conversation data were used. The next change should follow a reproducible learner issue rather than add another feature solely for breadth.

December 1 beginner-flow refinement (AI-assisted): reused the existing guest entry, level routes, authored briefings, mistake review and recap instead of adding another learning section. A collapsed What you’ll practice panel now uses the lesson's authored use case and actual prerequisite lesson titles, including the reading foundation required for non-Hangul lessons. The first-three-lessons outline is collapsed to keep the first action prominent. The personalized recap identifies a known completed lesson and its practice focus without claiming mastery; unknown saved IDs do not create a completion claim. Speak now announces preparation separately from the playback-start callback, with the existing attempt version preventing canceled callbacks from changing the status. The account guide now correctly explains manual Stop & check and the 30-second maximum. Voices, pace, auth, saved progress and providers were not changed. No new Korean vocabulary or translations were authored. See beginner-beta-usability-check.md for the optional five-person test procedure; no learners were contacted. Automated rendering/synthetic playback checks are not physical-phone or human learning validation.

Verification: all 317 tests and the hosted build passed. Startup JavaScript is 359,480 gzip bytes, below the unchanged 360,000-byte cap. All 1,878 packaged audio clips validated. Local guest browser inspection confirmed the collapsed lesson context, the authored first-lesson use case, a 44px disclosure target and no horizontal overflow at an actual 375px document width; the primary action opened the Hello, Hangul briefing. The existing Render dashboard session expired and its GitHub login requires the creator to sign in, so production publication is pending; the checked local preview is available at http://127.0.0.1:3046/. No physical device or learner recording was used.

December 1 hosted release: Render deployment dep-dc7ir5c0916s73ai16vg published b018fa7 successfully (1m25s). The public Today page was reloaded and the new What you’ll practice disclosure was present. During live synthetic chat testing, the retired Cloudflare tutor model failed; see [the model retirement diagnosis and repair](tutor-model-retirement-2026-12-01.md). This failure was not an exhausted app allowance or database outage.
