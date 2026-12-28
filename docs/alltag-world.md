# Alltag im Haus Linde

Visitors can open the interactive world at the top of [C1 Alltag, chapter 261](https://deutschklinik.com/#/v/261). The Worker issues time-limited world links to requests from the site's allowed origins without requiring an account. The world's separate launch policy is independent of the setting for other lessons.

The complete versioned package goes into the existing private film bucket. GitHub Pages serves only the launch card. Keep the recordings, texts, Rive files and release lists out of Git.

## Release

1. Use the verified `codex-c1-alltag/result/paket` in the private films repository. Pass its full source commit to `node tools/prepare-alltag-world.cjs /absolute/path/to/paket <commit>`. The script writes the upload lists under the ignored `.local/alltag-world/<commit>/`.
2. With the production Wrangler configuration, use `wrangler r2 bulk put deutschklinik-film-audio --filename <files.json> --remote --concurrency 8`. Repeat with `<release.json>` after all files have uploaded. This sets the current release. An existing launch continues to use its original version.
3. Deploy the Worker with its existing production bindings and settings. Verify that a signed-out request from the site gets a world link and that world files require a valid signature.
4. Merge the tested site change to `main` and verify the card and world launch at `https://deutschklinik.com/#/v/261` in a signed-out browser.

To restore a previous R2 release, update the current release pointer to its verified commit. The card in `WELTEN` controls whether the webapp offers a launch.
