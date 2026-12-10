# Background remover H1 verification

Static review performed against the supplied repository snapshot.

## Route composition

- `/remove-background` renders `LandingPage` with `title="Remove image background online"` and then renders `BackgroundRemoverEditor`.
- `/background-remover` renders `LandingPage` with `title="Remove image background online"` and then renders `BackgroundRemoverEditor`.
- `LandingPage` contains the only H1 in the route composition. Its visible text is supplied by each route as `Remove image background online`.
- The editor now uses an H2 for `t("bg_editor_title")` and retains `Keep the focus on your image.` in a paragraph with the existing classes. It does not emit an H1.
- `Hero` remains unchanged and contains one H1 reading `Remove image background online`; it is not composed into either route inspected here.

## Result

Both `/remove-background` and `/background-remover` expose exactly one H1 with the visible text `Remove image background online` after the editor change. The shared Hero and SEO LandingPage implementations were not modified.

## Non-target review

The requested review of PayPal, credits, sitemap, robots.txt, `/tools/image-to-pdf`, and `/pricing` found no production changes in this task. The supplied regression review records those surfaces as passing.
