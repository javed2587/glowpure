// ============================================================
//  GOOGLE FORM SETTINGS (orders are saved in your Google Form)
//
//  How to fill this (see DEPLOYMENT-GUIDE.md, step 1):
//  1. Create a Google Form with these "Short answer"/"Paragraph" questions:
//     Full Name, Phone, Email, City, Address, Order Details, Total Amount, Notes
//  2. Click ⋮ > "Get pre-filled link", type any text in every field,
//     click "Get link" and copy it.
//  3. In that link you will see  entry.123456789=...  for each field.
//     Copy those numbers below.
//  4. formId = the long id in the link: docs.google.com/forms/d/e/<formId>/viewform
// ============================================================
export const GOOGLE_FORM = {
  formId: 'YOUR_FORM_ID_HERE',
  fields: {
    fullName: 'entry.1000000001',
    phone: 'entry.1000000002',
    email: 'entry.1000000003',
    city: 'entry.1000000004',
    address: 'entry.1000000005',
    orderDetails: 'entry.1000000006',
    totalAmount: 'entry.1000000007',
    notes: 'entry.1000000008',
  },
};

export const GOOGLE_FORM_ACTION = `https://docs.google.com/forms/d/e/${GOOGLE_FORM.formId}/formResponse`;
export const isGoogleFormConfigured = () => !GOOGLE_FORM.formId.startsWith('YOUR_');
