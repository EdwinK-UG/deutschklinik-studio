# Alltag im Haus Linde

Visitors can launch Haus Linde from [C1 Alltag](https://deutschklinik.com/#/v/261) or the [standalone launch page](https://deutschklinik.com/?haus-linde=1#/v/261). The Worker issues time-limited world links to requests from the site's allowed origins without requiring an account.

The complete versioned package goes into the existing private film bucket. GitHub Pages serves the launch card with a separate illustration of the market square. The illustration is independent of the private world package. Keep the recordings, texts, Rive files and release lists out of Git.

## Release

1. Use the verified `codex-c1-alltag/result/paket` in the private films repository. Pass its full source commit to `node tools/prepare-alltag-world.cjs /absolute/path/to/paket <commit>`. The script writes the upload lists under the ignored `.local/alltag-world/<commit>/`.
2. With the production Wrangler configuration, use `wrangler r2 bulk put deutschklinik-film-audio --filename <files.json> --remote --concurrency 8`. Repeat with `<release.json>` after all files have uploaded. This sets the current release. An existing launch continues to use its original version.
3. Deploy the Worker with its existing production bindings and settings. Verify that a signed-out request from the site gets a world link and that world files require a valid signature.
4. Merge the tested site change to `main` and verify the launch from the chapter and standalone page in a signed-out browser.

To restore a previous R2 release, update the current release pointer to its verified commit. The card in `WELTEN` controls whether the webapp offers a launch.
