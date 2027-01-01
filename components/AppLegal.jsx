// components/AppLegal.jsx
// The Potatopedia app (iPhone and Android) is published by AgPro Consulting Private Limited,
// not by the company behind the website. Its legal pages take the company from here.
import { A, P } from "@/components/LegalPage";

export const APP_COMPANY = {
  legalName: "AgPro Consulting Private Limited",
  cin: "U70200DL2025PTC450905",
  gstin: "07ABDCA2166Q1ZB",
  address: "Office at Plot No. 1-2, Ground Floor, Suraksha Vihar, Vikas Nagar, Uttam Nagar, New Delhi 110059, India",
  email: "hi@potatopedia.com",
};

export const APP_UPDATED = "December 31, 2026";
export const APP_PRIVACY_UPDATED = "January 1, 2027";

export function AppCompany({ grievance = false }) {
  return (
    <P>
      <strong>{APP_COMPANY.legalName}</strong>
      <br />
      {APP_COMPANY.address}
      <br />
      CIN {APP_COMPANY.cin} · GSTIN {APP_COMPANY.gstin}
      <br />
      {grievance ? "Grievance Officer: " : "Email: "}
      <A href={`mailto:${APP_COMPANY.email}`}>{APP_COMPANY.email}</A>
    </P>
  );
}
