# OliForge FAQ

FAQ sets as a custom post type. Each FAQ post holds questions and answers; place it with a shortcode, a Gutenberg block or an Elementor widget. Outputs `FAQPage` structured data.

**Version:** 0.2.2 · **Requires:** WordPress 6.5+, PHP 7.4+

## Usage

1. Create a set under **FAQ → Add New** and add questions and answers (drag to reorder, basic HTML allowed in answers).
2. Show it:
   - Shortcode: `[oliforge_faq id="123" open="none|first|all" schema="yes|no"]`
   - Gutenberg: the **OliForge FAQ** block (pick the FAQ in the sidebar).
   - Elementor: the **OliForge FAQ** widget (category *OliForge*).

Only one `FAQPage` JSON-LD block is printed per page, as Google expects. Use `schema="no"` to disable it.

## Export / Import

**FAQ → Export / Import** (also a button above the FAQ list) moves sets between sites as a JSON file. Import shows a preview first. A set with the same title or slug is updated in place (same ID and shortcode); the target can be changed, created as new or skipped. A single set can also be exported from its row in the FAQ list.

## Admin

The FAQ list and editor use the shared OliForge admin look (header, orange buttons, branded table) and show the ID and a copy-able shortcode per FAQ.

## Files

- `oliforge-faq.php` bootstrap
- `includes/` plugin class and Elementor widget
- `blocks/faq/` block.json and editor script (no build step)
- `assets/` front-end, admin and copy-button assets
