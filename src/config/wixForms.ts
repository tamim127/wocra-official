/**
 * Which existing Wix form (dashboard → Forms) each section of the site renders.
 *
 * These are the forms already on the WOCRA site; none were created for this frontend. Fields,
 * labels, required marks and thank-you messages all come from Wix, so the owner edits them in
 * the dashboard: https://manage.wix.com/dashboard/f9b934c3-3cc2-4510-9106-bb4001fdf568/wix-forms
 *
 * Where no dedicated form exists yet (founder interest, Founders House partners, Associate
 * Board interest, speaking requests) the section uses "Contact us". To give one its own fields,
 * build the form in the dashboard and replace the id here.
 */
export const wixForms = {
  /** "Get on the List" — first name, last name, email. Join band on Home and Community. */
  communitySignup: '4cff0a41-b949-4946-8e9b-3426e22daeea',
  /** "Subscribe" — email + newsletter opt-in. Program, Summit and Founders House updates. */
  updates: 'af36b91a-cc2c-4b98-8657-8ac83fd48397',
  /** "Get In Touch" — name, title, company, email, city. For Organizations → Start a conversation. */
  organizationInquiry: 'e8f6b159-61e5-4fa3-9cce-a7523fd07a4d',
  /** "Contact us" — name, email, phone, message. General enquiries. */
  contact: 'f7086c6a-4c9c-4cac-b765-e4f04b3c9ba8',
} as const;

export type WixFormKey = keyof typeof wixForms;
