=== OliForge FAQ ===
Contributors: oliforge
Tags: faq, accordion, schema, shortcode, elementor
Requires at least: 6.5
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 0.3.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

FAQ sets as a custom post type with a shortcode, a Gutenberg block and an Elementor widget. Adds FAQPage structured data.

== Description ==

OliForge FAQ keeps every FAQ as its own post, so you can reuse one set of questions on any page, post or template.

* **FAQ post type** - create a set under FAQ, then add questions and answers in a sortable list. Basic HTML is allowed in answers.
* **Shortcode** - `[oliforge_faq id="123" open="none|first|all" schema="yes|no" style="cards|lines|plain"]`.
* **Gutenberg block** - the "OliForge FAQ" block renders on the server, so the editor preview matches the front end. No build step is needed.
* **Icon** - plus / minus or a chevron, for the whole site or for a single FAQ.
* **Elementor widget** - the "OliForge FAQ" widget (category OliForge) with typography, color, corner radius and spacing controls. It appears only when Elementor is active.
* **FAQPage structured data** - one `FAQPage` JSON-LD block is printed per page, as search engines expect. Use `schema="no"` to turn it off.
* **Accessible by default** - answers are native `<details>` / `<summary>` accordions, so they work without JavaScript and with the keyboard.

The FAQ list shows each set's ID, number of questions and a one-click copy button for its shortcode.

= Looks like your theme =

Fonts, text and link colors come from the theme, so the FAQ also works on dark designs.

* Three styles: Cards, Lines and Plain. Choose one for the whole site under FAQ > Appearance, with a live preview, and override it for a single FAQ in the shortcode, block or widget.
* Two icons: plus / minus or a chevron that turns up when the answer is open. Same choice for the site and for a single FAQ.
* Optional accent, text, background and border colors, corner radius and spacing on the same page.
* The block also has the standard editor controls for colors, typography and spacing.
* For your own CSS: `--oliforge-faq-accent`, `--oliforge-faq-text`, `--oliforge-faq-bg`, `--oliforge-faq-border`, `--oliforge-faq-radius` and `--oliforge-faq-gap`.

= Export and import =

Move FAQs between sites without retyping them, under FAQ > Export / Import.

* Open the page from the menu or with the "Export / Import" button above the FAQ list.
* Download all, several or one set as a JSON file (a single set also from the "Export" link in the FAQ list). The file name includes the date and time of the export.
* Upload the file on another site and check the preview: which questions are added, changed or removed.
* A set with the same title or slug is suggested for update. It keeps its ID, so shortcodes already on the site keep working. You can choose another target, create a new set or skip.
* Nothing is changed until you confirm. Export and import are available to editors and administrators.

== Installation ==

1. Upload the `oliforge-faq` folder to `/wp-content/plugins/`, or install the ZIP from Plugins > Add New.
2. Activate the plugin.
3. Go to FAQ > Add New, add your questions and publish.
4. Place the FAQ with the shortcode shown in the sidebar, the "OliForge FAQ" block, or the Elementor widget.

== Frequently Asked Questions ==

= Can I show the same FAQ in several places? =

Yes. The FAQ is a separate post; use its ID in the shortcode, block or widget wherever you need it.

= Why is only one FAQPage schema printed per page? =

Search engines expect a single FAQPage per URL. If you place several FAQs on one page, the first one outputs the schema. Use `schema="no"` on the others.

= Does it work without Elementor? =

Yes. The Elementor widget is registered only when Elementor is active.

= Where is my data stored? =

Each FAQ is a post of type `oliforge_faq`; questions and answers are stored as post meta. Nothing is sent to external services.

= What happens to my FAQs when I delete the plugin? =

They are kept by default. To remove all FAQs on uninstall, add `define( 'OLIFORGE_FAQ_REMOVE_DATA', true );` to wp-config.php before deleting the plugin.

== Changelog ==

= 0.3.0 =
* New: the FAQ takes its colors from the theme by default. Sites updated from an earlier version keep their white cards.
* New: Cards, Lines and Plain styles, selectable for the site and for a single FAQ.
* New: FAQ > Appearance page with colors, sizes and a live preview.
* New: color, typography and spacing controls in the block editor, and CSS custom properties.
* New: stricter check of import files: only files made by FAQ > Export are accepted (.json, UTF-8, known format and version, limits on the number and length of FAQs, questions and answers). Anything that does not fit is left out and listed in the preview instead of causing errors.
* New: choose the icon: plus / minus or a chevron that turns up when open. Set it for the site, in the shortcode (`icon="chevron"`), in the block or in the Elementor widget.
* New: the Elementor widget has background, accent, border, hover color, corner radius and item spacing controls.
* Fixed: a password-protected FAQ was shown without the password.
* Fixed: visitors could list all published FAQ titles through the REST API.
* Fixed: only about 497 questions of a long FAQ were saved in the editor.
* Fixed: authors and contributors saw an empty FAQ list in the block.
* Fixed: in the Elementor widget "Select FAQ" was at the bottom of the list.

= 0.2.2 =
* The name of an export file now includes the time, in the site's time zone.

= 0.2.1 =
* Added a sortable ID column to the FAQ list.

= 0.2.0 =
* Added export and import of FAQ sets as a JSON file, with a preview before anything is changed.
* Fixed: backslashes in questions and answers were removed when a FAQ was saved.

= 0.1.0 =
* First release: FAQ post type, shortcode, Gutenberg block, Elementor widget and FAQPage structured data.

== Upgrade Notice ==

= 0.3.0 =
Styles and appearance settings; fixes for password-protected and very long FAQs.

= 0.2.2 =
Export file names include the date and time.

= 0.2.1 =
Adds the FAQ ID to the list.

= 0.2.0 =
Adds export and import of FAQ sets.

= 0.1.0 =
First release.

== Privacy ==

The plugin does not collect, store or send personal data about visitors.
