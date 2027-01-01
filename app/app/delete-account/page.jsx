// app/app/delete-account/page.jsx: Google Play asks for an address where an account can be deleted without the app.
import LegalPage, { A, Callout, H2, LI, P, UL } from "@/components/LegalPage";
import { APP_COMPANY, APP_PRIVACY_UPDATED, AppCompany } from "@/components/AppLegal";

export const metadata = {
  title: "Delete Your App Account",
  description: "How to delete your Potatopedia app account and the data that belongs to it, in the app or by email.",
  alternates: { canonical: "https://www.potatopedia.com/app/delete-account" },
};

const MAIL = `mailto:${APP_COMPANY.email}?subject=${encodeURIComponent("Delete my Potatopedia account")}`;

export default function DeleteAccountPage() {
  return (
    <LegalPage
      eyebrow="The Potatopedia app"
      title="Delete your account"
      updated={APP_PRIVACY_UPDATED}
      intro={`For accounts in the Potatopedia app for iPhone and Android, published by ${APP_COMPANY.legalName}.`}
    >
      <H2>In the app</H2>
      <P>
        Open <strong>Me</strong>, choose <strong>Delete account</strong>, tick the box and confirm. It happens at once.
      </P>

      <H2>Without the app</H2>
      <P>
        Send an email from the address of your account to <A href={MAIL}>{APP_COMPANY.email}</A>. Use the subject
        &ldquo;Delete my Potatopedia account&rdquo;. We delete it within 30 days and tell you when it is done.
      </P>

      <Callout>
        If you have Potatopedia Premium, cancel the subscription in your Apple or Google Play account first. Deleting the
        account does not stop the payments.
      </Callout>

      <H2>What is deleted</H2>
      <UL>
        <LI>Your email address, name, firm, phone number and country.</LI>
        <LI>Your price alerts and their notices, your sign-ins and your notification address.</LI>
        <LI>Requests for an introduction that we have not yet taken up.</LI>
        <LI>Lots and advertisements our desk has not taken on, with their photos, files and links.</LI>
        <LI>An article for Expert voices that is not yet published, with its photos and files. It is never published.</LI>
      </UL>

      <H2>What stays</H2>
      <UL>
        <LI>The store&apos;s purchase reference and the list of sheets opened, without your name.</LI>
        <LI>The contact details that a firm received when we introduced you to it, and our own record of that introduction.</LI>
        <LI>
          Lots and advertisements our desk has already taken on, with your contact and files. Write to{" "}
          <A href={`mailto:${APP_COMPANY.email}`}>{APP_COMPANY.email}</A> to have them removed. We keep only what the law asks
          of us, such as invoices.
        </LI>
        <LI>News tips, pictures and proposals we have already used.</LI>
        <LI>An article already published, until you ask us to take it down.</LI>
        <LI>Copies in our backups, until older backups are replaced.</LI>
      </UL>
      <P>
        More in the <A href="/app/privacy">app privacy policy</A>.
      </P>
      <AppCompany />
    </LegalPage>
  );
}
