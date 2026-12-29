<?php
/**
 * @file
 *
 * Hooks for GDPR Cookies module.
 */

/**
 * Override the tarteaucitron language strings.
 *
 * @param array $custom_text
 *   An array of custom text strings in the format:
 *    - tarteaucitron label (e.g. "alertBigPrivacy").
 *    - custom text string to use.
 *   Labels for custom text strings can be found in:
 *    libraries/tarteaucitron/lang/tarteaucitron.en.min.js
 *   If you are searching for a particular string you can see in the module's
 *   output, but you are unsure what the label is, you can substitute 'en' for
 *   your language code to find the right language file then search for that
 *   string within that file.
 */
function hook_gdpr_cookies_custom_text_alter(array &$custom_text) {
  $custom_text = array(
    'alertBigPrivacy' => 'This site uses cookies. Select which ones to activate. You can activate others later if needed.',
  );
}
