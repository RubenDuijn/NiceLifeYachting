# Publication preparation

This is a preparation procedure, not permission to commit, push, change settings,
or deploy. The live site currently uses GitHub's automatic Pages build. Confirm
the current source, custom domain and most recent successful deployment in
repository Settings > Pages and Actions before changing anything.

## Build and validate locally

Node.js 18 or newer is required. From the project root:

```sh
node build-calendar.cjs --check
node --test calendar-logic.test.cjs image-slots.test.cjs editorial.test.cjs
node build-publication.cjs
node --test publication.test.cjs
python3 -m http.server 4181 --bind 127.0.0.1 --directory .publication/site
```

The explicit `publication-files.json` list is the deployment allowlist. Add
only reviewed public pages and their required assets and notices; update it when
references change. The builder copies files unchanged to the ignored
`.publication/site/` directory. It does not delete source files or unexpected
output: if an unexpected output file is detected, inspect and remove that
specific file before rebuilding. The artifact tests check exact contents,
unchanged copies, links, images, metadata, sitemap and generated event IDs.
Existing tests and the calendar generator still use the source project.

Open the artifact server, not the source server, for browser checks. Inspect
desktop and mobile layouts, navigation, images, alt text and fallbacks, calendar
filters and event links. The tests do not establish legal compliance, external
link availability, email delivery or photographic usage rights. The
photographer credits and licence links remain in the published pages. Internal
rights records stay outside the artifact; preserve them in the project.
The locally hosted Cormorant Garamond and Manrope font subsets and their SIL
Open Font License 1.1 notices are included in the artifact under `fonts/`.
The WOFF2 files are unchanged subsets from Google Fonts: Cormorant Garamond
v21 and Manrope v23. Their original character ranges and requested weights are
retained in `fonts/fonts.css`; only the stylesheet's asset URLs were made local.
The licence notices originate from the Google Fonts repository:
[Cormorant Garamond](https://github.com/google/fonts/blob/main/ofl/cormorantgaramond/OFL.txt)
and [Manrope](https://github.com/google/fonts/blob/main/ofl/manrope/OFL.txt).

## Controlled transition after approval

The workflow in `.github/workflows/pages-publication.yml` runs only on manual
dispatch. A blank confirmation builds and validates without deploying. A
deployment can run only from `main` with the exact confirmation `PUBLISH`,
after the build succeeds. The `github-pages` environment may be configured with
available protection rules; confirm plan availability and permissions.

1. Record the current Pages source, domain, HTTPS settings, deployment run and
   exact live commit. Preserve a copy of the previously published site and
   record how to restore it. Check current Actions permissions and storage
   limits. Resolve the `www` certificate and legal/privacy blockers separately.
2. Obtain approval for the transition, the exact file list and any necessary
   commit and push. Review all existing local changes individually; include the
   two new editorial images and CSS used by approved pages, but do not include
   unrelated unfinished work. Do not commit the generated `.publication/`
   output, ignored originals or secrets.
3. Keep the existing branch source unchanged while preparing a review branch.
   **Do not push the refinements to the current publishing branch:** its
   automatic workflow can publish them immediately. Confirm that the review
   branch is not itself a publishing source.
4. At the agreed change window, an administrator changes Settings > Pages >
   Build and deployment > Source to **GitHub Actions**, confirming the custom
   domain remains set to `nicelifeyachting.com`. This supersedes branch-source
   automatic builds. Verify the setting and observe the live site; do not assume
   the switch is risk-free or will itself preserve service in every case.
   Stop if the source cannot be confirmed.
5. Only after the switch is confirmed, and only with separate permission to
   commit and push, merge the reviewed source and workflow into `main`. The
   prepared workflow has no push trigger. Confirm that no other workflow or
   branch-source configuration can deploy on the push. Review the workflow
   file and repository environment permissions before enabling it.
6. Dispatch the workflow from `main` with the confirmation blank. Review its
   source tests, artifact tests and uploaded artifact. This run does **not**
   publish. Recheck all user-facing content and browser behavior against the
   locally validated artifact.
7. Only after explicit publication approval, dispatch from `main` with
   `PUBLISH` and approve any configured environment gate. The deployment job
   requires `pages: write` and `id-token: write`; no personal access token or
   credentials belong in the repository. Do not change DNS as part of this
   procedure without separate approval.

GitHub Pages custom-workflow deployments use the custom-domain setting; a
repository `CNAME` file is not used to configure that deployment. The artifact
does not include `CNAME`. A public repository still exposes its tracked files
and history on GitHub even if the website artifact excludes them.

## Verification and rollback

After an authorised deployment, confirm the successful Actions run and
`github-pages` deployment point to the intended commit. Compare the uploaded
artifact with the reviewed manifest; verify production pages, links, all
calendar events and filters, images and credits, metadata, sitemap, robots and
mobile/desktop display. Check excluded paths such as `/README.md`,
`/calendar-logic.test.cjs` and `/docs/image-inventory.csv` return 404. Verify
both apex and `www` HTTPS independently; do not bypass certificate errors.
Check the email link without sending an unauthorised message.

For rollback, an administrator can restore the recorded branch-source
configuration and the recorded known-good commit using an explicitly prepared
rollback branch. Preparing or pushing that branch and switching Pages require
approval. Do **not** simply switch back to current `main`: it may contain newer
changes and publish them automatically. The former branch-based site exposed
development files, so restoring it also restores that exposure. Verify the
domain, HTTPS, live pages and deployment run after rollback. Neither switching
source nor rollback is guaranteed to be instantaneous or interruption-free.
