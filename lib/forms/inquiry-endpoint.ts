// Single source of truth for where website inquiry forms are delivered.
// Used by /contact, the localized contact forms, the product quote form and the /oem RFQ form,
// so a future change of provider or recipient applies everywhere at once.
export const INQUIRY_FORM_ACTION = "https://formsubmit.co/kloe@powerbasefit.com";
export const INQUIRY_FORM_METHOD = "POST";
export const INQUIRY_FORM_TEMPLATE = "table";
export const INQUIRY_FORM_CAPTCHA = "false";
