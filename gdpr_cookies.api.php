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
 *   Substitute 'en' for your language code if you need to find a particular
 *   string.
 */
function hook_gdpr_cookies_custom_text_alter(array &$custom_text) {
  $custom_text = array(
    'alertBigPrivacy' => 'This site uses cookies. Select which ones to activate. You can activate others later if needed.',
  );
}
