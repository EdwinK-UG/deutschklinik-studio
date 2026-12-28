# Alltag im Haus Linde

The owner can open the interactive world from C1 Alltag, chapter 261. The app issues the world link through the existing Worker after checking the founder role. The setting for open access to other lessons has no effect on this check.

The direct entry link opens the launch card even if the page has not loaded the account profile. The button prompts for sign-in or shows the result of the access check. [Open Haus Linde](https://deutschklinik.com/?haus-linde=1#/v/261)

The complete versioned package goes into the existing private film bucket. GitHub Pages serves only the launch card. Keep the recordings, texts, Rive files and release lists out of Git.

## Release

1. Use the verified `codex-c1-alltag/result/paket` in the private films repository. Pass its full source commit to `node tools/prepare-alltag-world.cjs /absolute/path/to/paket <commit>`. The script writes the upload lists under the ignored `.local/alltag-world/<commit>/`.
2. With the production Wrangler configuration, use `wrangler r2 bulk put deutschklinik-film-audio --filename <files.json> --remote --concurrency 8`. Repeat with `<release.json>` after all files have uploaded. This sets the current release. An existing launch continues to use its original version.
3. Deploy the Worker with its existing production bindings and settings. Verify that a signed-out call from the site cannot get a world link, then check an owner launch.
4. Merge the tested site change to `main` and verify the card at `https://deutschklinik.com/#/v/261` while signed in with the owner account.

To restore a previous R2 release, update the current release pointer to its verified commit. The owner card in `WELTEN` controls whether the webapp offers a launch.
