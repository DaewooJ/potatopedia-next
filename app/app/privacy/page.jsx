// app/app/privacy/page.jsx: the privacy policy of the iPhone and Android app.
// Every line here follows what the app's service keeps (potatoapp: api/schema.sql, api/accounts.py, api/ask.py).
import LegalPage, { A, Callout, H2, LI, P, UL } from "@/components/LegalPage";
import { APP_COMPANY, APP_PRIVACY_UPDATED, AppCompany } from "@/components/AppLegal";

export const metadata = {
  title: "Privacy Policy of the App",
  description:
    "What the Potatopedia app for iPhone and Android keeps about you, why, who helps us run it, and how to delete it.",
  alternates: { canonical: "https://www.potatopedia.com/app/privacy" },
};

export default function AppPrivacyPage() {
  return (
    <LegalPage
      eyebrow="The Potatopedia app"
      title="App Privacy Policy"
      updated={APP_PRIVACY_UPDATED}
      intro={`This policy covers the Potatopedia app for iPhone and Android, published by ${APP_COMPANY.legalName} ("we", "us"). The website potatopedia.com has its own privacy policy.`}
    >
      <Callout>
        In short: you can read the free parts without an account. The app shows no advertising from ad networks, does not
        track you across other apps or websites, and we do not sell your data. You can delete your account in the app at
        any time.
      </Callout>

      <H2>1. What we keep, and why</H2>
      <UL>
        <LI>
          <strong>Your email address</strong>, when you sign in. We send a six-digit code to it; there is no password.
          We also note when you accepted this policy and when you last used the app.
        </LI>
        <LI>
          <strong>Your name, firm, phone number and country</strong>, only if you fill them in. We need name, firm and
          phone when you ask us to introduce you to a buyer or seller, or send us a lot or an advertisement.
        </LI>
        <LI>
          <strong>Requests for an introduction</strong>: the lot, the quantity, when you need it and your contact details.
        </LI>
        <LI>
          <strong>What you send with List a lot or Advertise</strong>: your answers, the photos, files and links you add, and
          the name, firm, phone number, email address and country on your account. We save each photo as a new copy, without
          the place and camera details a phone writes into it. PDF, Word and Excel files are kept as you send them.
        </LI>
        <LI>
          <strong>An article for Expert voices</strong>: your photo, name, work, company or institute, country, the lines about
          you, the article with its pictures, files and links, and your declaration. We show you the final text first. After
          your yes, readers of the app and of potatopedia.com see the article with your photo, name, work, company and country.
        </LI>
        <LI>
          <strong>A news tip, pictures or a partnership idea</strong>: what you write and add. If you ask us not to name you,
          we do not name you. Pictures we use carry the name you gave.
        </LI>
        <LI>
          <strong>Your price alerts</strong>, and the notices they sent you.
        </LI>
        <LI>
          <strong>Which sheets you opened in full</strong>, with the date and the name and firm on your account.
        </LI>
        <LI>
          <strong>Your phone</strong>: its model name, so that your sign-ins can be told apart, and a notification address
          if you allow notifications.
        </LI>
        <LI>
          <strong>Your subscription</strong>: which plan, its status and end date, and the store&apos;s purchase reference.
          Apple or Google takes the payment. We never see your card or bank details.
        </LI>
        <LI>
          <strong>Questions you ask in Ask Potatopedia</strong>. See section 2.
        </LI>
      </UL>
      <P>
        Your language, your chosen news look and the sheets you save stay on your phone. A form you
        have not sent yet stays on your phone too, but a photo or file is sent to us as soon as you add it.
      </P>
      <P>
        The app opens your camera, photos or files only when you choose to add something to a form, and we receive only what
        you pick. It does not ask for your location, contacts or microphone. Your internet address reaches our server, as it does with
        every online service, and is used to limit misuse.
      </P>

      <H2>2. Ask Potatopedia</H2>
      <P>
        Where Ask is open, your question is answered with the help of an artificial intelligence service run by Anthropic,
        a company in the United States. We send the question and the potato figures needed to answer it. We do not send
        your name, email address or account.
      </P>
      <P>
        We take out email addresses and most phone numbers before a question is sent or saved. The question and its answer
        are saved without your name or account, for up to a year, so that we can see what readers look for and correct
        mistakes. How many questions you asked on a day is counted separately. Please do not write personal details into a
        question.
      </P>

      <H2>3. Who receives your details</H2>
      <UL>
        <LI>
          <strong>A buyer or seller</strong>, only when you ask for an introduction, or when we introduce you to someone for a
          lot you sent us. The other side then gets your name, firm, phone number and email address.
        </LI>
        <LI>
          <strong>Readers of the app and the Offer Sheet</strong>, when your lot goes on show: they see what is offered,
          the quantity, place and price, without your name or contact details. An advertisement shows what you agree with us.
        </LI>
        <LI>
          <strong>Companies that help us run the app</strong>: Hetzner (our server, in Finland), Amazon Web Services
          (sign-in emails, sent from Australia), Expo in the United States (app updates and notifications), Apple and
          Google (notifications, subscriptions) and Anthropic (Ask).
        </LI>
        <LI>
          <strong>Authorities</strong>, where the law requires it.
        </LI>
      </UL>
      <P>Nobody else. We do not sell or rent personal data, and we do not share it for advertising.</P>

      <H2>4. How long we keep it</H2>
      <UL>
        <LI>Your account and what belongs to it: until you delete the account.</LI>
        <LI>Sign-in codes: they stop working after ten minutes.</LI>
        <LI>Questions to Ask: up to a year, without your name.</LI>
        <LI>Photos and files you add to a form but never send: about two days.</LI>
        <LI>
          Lots and advertisements our desk has taken on, with your contact and files: for our work and our accounts, also
          after you delete the account. Write to us to have them removed. We keep only what the law asks of us, such as
          invoices.
        </LI>
        <LI>
          An article you agreed to: for as long as it is published. Write to{" "}
          <A href={`mailto:${APP_COMPANY.email}`}>{APP_COMPANY.email}</A> and we take it down, with your photo.
        </LI>
        <LI>
          Purchase references: kept without your name after you delete the account, so that a subscription you still pay
          for can be claimed again, and for our accounts.
        </LI>
      </UL>

      <H2>5. Deleting your account</H2>
      <P>
        In the app, open <strong>Me</strong>, then <strong>Delete account</strong>. Your email address, name, firm, phone
        number, alerts, open requests, and lots and advertisements our desk has not taken on, with their files, are deleted
        at once. What our desk has taken on stays with us until you write to us. If you no longer have the app, see{" "}
        <A href="/app/delete-account">how to delete your account</A> by email. Copies in our backups disappear as older
        backups are replaced. A firm we have already introduced you to keeps the contact it was given, and we keep our
        own record of that introduction.
      </P>
      <P>
        An article already published stays after you delete the account, until you ask us to take it down. One not yet
        published is never published.
      </P>
      <Callout>
        Deleting the account does not stop a subscription. Cancel it in your Apple or Google Play account first.
      </Callout>

      <H2>6. Your rights</H2>
      <P>
        You can see and correct your details in the app under <strong>Me</strong>. You can also write to us to ask for a
        copy of your data, to have it corrected or deleted, to withdraw your consent, or to complain. Depending on where
        you live, for example in India, the European Union or the United Kingdom, the law gives you these and further
        rights, including the right to complain to your data protection authority.
      </P>
      <P>
        We use your details to give you the service you signed up for, with your consent for notifications and
        introductions, and to keep the service safe. Our server is in the European Union; our team works from India.
      </P>

      <H2>7. Security</H2>
      <P>
        Everything between the app and our server is encrypted on the way. Sign-in codes and sign-in keys are stored only
        in scrambled form. No system is perfectly secure; if something goes wrong that affects you, we will tell you.
      </P>

      <H2>8. Children</H2>
      <P>The app is made for people in the potato trade and is not meant for anyone under 18.</P>

      <H2>9. Changes</H2>
      <P>If this policy changes, the new text and its date appear on this page.</P>

      <H2>10. Contact</H2>
      <AppCompany grievance />
    </LegalPage>
  );
}
