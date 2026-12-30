// If any custom text is defined pass it to tarteaucitron.
let customText = Backdrop.settings.gdpr_cookies.customText;
if (customText !== false) {
  var tarteaucitronCustomText = customText;
}

// Initiate tarteaucitron with the defined settings.
tarteaucitron.init({
  "hashtag": Backdrop.settings.gdpr_cookies.hashtag, /* Automatically open the panel with the hashtag */
  "highPrivacy": Boolean(Backdrop.settings.gdpr_cookies.highPrivacy), /* disabling the auto consent feature on navigation? */
  "orientation": Backdrop.settings.gdpr_cookies.orientation, /* the big banner should be on 'top' or 'bottom'? */
  "showAlertSmall": Boolean(Backdrop.settings.gdpr_cookies.showAlertSmall), /* show the small banner on bottom right? */
  "cookieslist": Boolean(Backdrop.settings.gdpr_cookies.cookieslist), /* Display the list of cookies in the small banner? */
  "cookieslistEmbed": Boolean(Backdrop.settings.gdpr_cookies.cookieslistEmbed), /* Display the list of cookies in the control panel ? */
  "removeCredit": Boolean(Backdrop.settings.gdpr_cookies.removeCredit), /* remove the credit link? */
  "defaultRejected": Boolean(Backdrop.settings.gdpr_cookies.defaultRejected), /* Should the services be rejected by default? */
  "privacyUrl": Backdrop.settings.gdpr_cookies.privacyUrl, /* Privacy policy url */
  "iconSrc": Backdrop.settings.gdpr_cookies.iconSrc, /* Optional: URL or base64 encoded image */
  "iconPosition": Backdrop.settings.gdpr_cookies.iconPosition, /* Position of the icon between BottomRight, BottomLeft, TopRight and TopLeft */
  "useExternalCss": true, /* The CSS is loaded by the library function to make it easier to override in the theme. */
});
