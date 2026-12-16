# Nigeria Student Companion (MVP)

A mobile-first, static website MVP for Nigerian applicants and university students.

## Included in this first release

- Admissions hub with official JAMB, JAMB e-Facility, CAPS FAQ, change-of-course/institution, NELFUND and FUTO links.
- University directory section linking to the NUC Nigerian University System searchable directory and published federal/state university lists.
- Admissions checklist saved locally in the visitor's browser.
- Cumulative CGPA calculator supporting common 5.0 and 4.0 grade-point examples, including previous total quality points and credit units.
- Scholarship/funding discovery directory with search and category filters.
- Responsive layout and installable PWA shell.
- Basic offline caching for the core website files.

## Important accuracy notes

- This is an independent student resource, not an official JAMB, NELFUND or university website.
- Scholarship listings are discovery links, not confirmation that an application is currently open.
- The GPA calculator uses common grade-point mappings. Institutions and departments may use different grading regulations. Confirm the applicable handbook.
- Do not add unverified deadlines, cut-off marks, fees or admission claims. Check official sources and show the date each item was last verified.
- The scholarship and admission pages link to official sources; they do not scrape portals or collect student login credentials.
- The university directory opens the NUC's live external directory; university records, programme approvals and profiles are maintained by the NUC.

## Run locally

You can open `index.html` in a browser for basic testing. For service-worker/PWA testing, serve the folder over localhost, for example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Free deployment option: Cloudflare Pages

1. Create a free GitHub account at https://github.com/.
2. Create a new public repository, for example `nigeria-student-companion`.
3. Upload all files in this folder to the repository root.
4. Create/sign in to a Cloudflare account at https://dash.cloudflare.com/.
5. Open Workers & Pages, choose Create, then Pages, then Connect to Git.
6. Select the repository.
7. For this static HTML project, use no build command and set the output directory to `/` (the repository root, if the setup screen permits it).
8. Deploy and test the generated `pages.dev` address on an Android phone.

Cloudflare's dashboard labels may change. Check its current free-plan limits before deployment.

## Before public launch

- Replace the placeholder sitemap domain with the actual deployed domain.
- Update `robots.txt` and `sitemap.xml` with the actual domain.
- Add a privacy notice before introducing analytics, forms, accounts or other data collection.
- Verify every official link and all content.
- Test on Android Chrome, including calculator validation, mobile navigation and offline loading.
- Connect Google Search Console after deployment.
- Use only original content and obtain permission for any third-party logos or images.

## Suggested next version

- Add a maintained in-site university index with verified source/date fields if a reliable, reusable NUC data feed becomes available.
- Institution-specific CGPA grading presets after verifying official handbooks.
- Scholarship records with provider, eligibility, application window, official link and last-checked date.
- Optional saved bookmarks and deadline reminders.
- A lightweight admin workflow for updating content without editing source code.
