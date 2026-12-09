# Chrome Web Store listing (draft)

**Name:** Otto: Resume Match for Job Posts

The name says what Otto does with free features only: no "autofill" (Fill with Otto is Pro), no site names (see the 2026-11-24 rejection below) and no keyword lists. It replaced "Otto for Chrome" in 0.2.4, which named no task, so store search rarely showed it. Keep it: every rename goes back through review. Otto for Chrome stays the product's name on the site.

**Summary** (132 characters at most): See how your resume matches a job post, and whether you can take the job, right on the page where you read it.

**Category:** Productivity › Workflow & Planning. **Language:** English. Translated listings: [Spanish](extension-store-listing.es.md), [Portuguese–Brazil](extension-store-listing.pt-BR.md), [French](extension-store-listing.fr.md), [German](extension-store-listing.de.md); the name and summary in each come from `extension/_locales`. The same text fills the Microsoft Edge Add-ons listing.

**Homepage:** https://www.ottosensei.com · **Support:** https://www.ottosensei.com (support email in the footer) · **Privacy policy:** https://www.ottosensei.com/privacy

## Description

No lists of job site or company names: the first version listed hiring systems by name and the store rejected it as keyword spam (2026-11-24).

Otto checks every job post against your resume, right on the page where you read it.

Open a job post on a job site or a company's careers page. A small Otto badge appears in the corner, with no click:

- The role and the company.
- How many of the post's skills your resume shows, such as "7 of 9 skills found", and the ones it's missing.
- Whether you can take the job, or a warning such as "Needs US work authorization".

Then one click: Save adds the job to your Otto board, with a copy of the post, because posts get taken down.

To have Otto open by itself on job posts and application forms on any site, press "Let Otto open on every job site" once and allow it. Otto reads a page only to see whether it's a job post. On a page where Otto doesn't open, press its button in the toolbar and select the job post's text.

The match runs on your computer. Checking a post sends nothing anywhere; only Save sends the job to your Otto account.

On supported application forms, Fill with Otto fills in the form from your resume and the answers you saved, attaches your resume, and can draft answers to written questions. You check everything and press Submit yourself: Otto never sends an application and never answers self-identification or consent questions. When the company's page thanks you, Otto adds the application to your board.

The badge, the match and Save are free. The work-rights check and Fill with Otto come with Otto Pro and Max.

Needs a free Otto Sensei account: the extension opens the connect page when you add it.

## Images

| Asset                                         | File                                                                                                                                                                                                                                                  |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Store icon, 128×128 (96×96 art, 16 px margin) | `icons/128.png`                                                                                                                                                                                                                                       |
| Small promo tile, 440×280                     | `icons/promo-440x280.png`                                                                                                                                                                                                                             |
| Marquee promo tile, 1400×560 (optional)       | `icons/promo-1400x560.png`                                                                                                                                                                                                                            |
| Screenshots, 1280×800                         | `screenshots/1-fill.png`, `2-match.png`, `3-rights.png`, `4-connect.png`, in that order (4K masters in `screenshots/4k/`). Raw shots come from `bun extension/scripts/store-shots.ts`, then each sits under a short headline on the paper background. |
