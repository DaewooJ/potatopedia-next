// app/app/terms/page.jsx: the terms of the iPhone and Android app, Potatopedia Premium included.
import LegalPage, { A, Callout, H2, LI, P, UL } from "@/components/LegalPage";
import { APP_COMPANY, APP_UPDATED, AppCompany } from "@/components/AppLegal";

export const metadata = {
  title: "Terms of the App",
  description:
    "The terms of the Potatopedia app for iPhone and Android: Potatopedia Premium, renewal and cancelling, use of the sheets, prices and introductions.",
  alternates: { canonical: "https://www.potatopedia.com/app/terms" },
};

export default function AppTermsPage() {
  return (
    <LegalPage
      eyebrow="The Potatopedia app"
      title="App Terms"
      updated={APP_UPDATED}
      intro={`These terms are between you and ${APP_COMPANY.legalName} ("we", "us"), the publisher of the Potatopedia app for iPhone and Android. By using the app you accept them. The website potatopedia.com has its own terms.`}
    >
      <H2>1. The app</H2>
      <P>
        Potatopedia publishes dated, numbered sheets on potato prices and trade, together with prices, news, events and
        offers. Some parts are free. The rest belongs to Potatopedia Premium. You must be at least 18 to hold an account.
      </P>

      <H2>2. Potatopedia Premium</H2>
      <UL>
        <LI>Premium is a subscription by the month or by the year. The app shows the price in your store&apos;s currency before you buy.</LI>
        <LI>Apple or Google charges your store account when you confirm the purchase.</LI>
        <LI>
          The subscription renews by itself, each month or each year, until you cancel it. Cancel at least 24 hours before
          the current period ends, or the next period is charged.
        </LI>
        <LI>You cancel in your Apple or Google Play account, under subscriptions. Premium stays open until the end of the period you have paid for.</LI>
        <LI>Refunds for store purchases are decided by Apple or Google under their own rules. Write to us if something went wrong and we will help.</LI>
        <LI>Deleting the app or your account does not cancel the subscription.</LI>
      </UL>

      <H2>3. Your account</H2>
      <P>
        You sign in with a code sent to your email address. Keep that mailbox safe, and give details that are true. An
        account is for one person.
      </P>

      <H2>4. Using the sheets and figures</H2>
      <UL>
        <LI>You may read, save and print the sheets for your own work, and forward a single sheet to colleagues and business partners.</LI>
        <LI>You may quote single figures if you name Potatopedia and the date.</LI>
        <LI>You may not resell the sheets, publish them in full, or copy the prices in bulk by hand or by machine.</LI>
      </UL>
      <P>
        Many figures come from public bodies such as the United Nations, Eurostat, the European Commission, FAO and the
        European Central Bank, who keep their own rights in them. Exchange rates of the European Central Bank are
        available free of charge on its website.
      </P>

      <H2>5. What a price is, and is not</H2>
      <P>
        Every price carries its day, its source and its kind: a market price, a customs value or a farm price. Prices are
        information, not an offer to buy or sell and not financial advice. Official figures are corrected later and markets
        move between two dates. Check a price before you act on it.
      </P>

      <H2>6. Offers and introductions</H2>
      <P>
        The Offer Sheet lists lots as their sellers describe them. When you ask for an introduction, we pass your details
        to the other side. We are not a party to any deal that follows and do not guarantee quality, quantity, payment or
        delivery. Check the other firm and agree your own contract.
      </P>

      <H2>7. Ask Potatopedia</H2>
      <P>
        Answers are put together with the help of artificial intelligence from the figures we hold. They can be incomplete
        or wrong. The figures and sources under an answer let you check it, and you can report an answer in the app.
      </P>

      <H2>8. Fair use</H2>
      <P>
        Do not break into, overload or misuse the service, and do not use it for anything unlawful. We may close an account
        that does, after telling its owner where we can.
      </P>

      <H2>9. If something goes wrong</H2>
      <P>
        We work to keep the app correct and available but cannot promise that it always will be. As far as the law allows,
        we are not liable for lost profit or other indirect loss, and our total liability is limited to what you paid for
        the app in the twelve months before the claim. Nothing here takes away rights that the law of your country gives
        you as a consumer.
      </P>

      <H2>10. Apple and Google</H2>
      <P>
        These terms are with us, not with Apple or Google. They are not responsible for the app or its content and have no
        duty to maintain or support it. If you use the app on an iPhone, Apple and its subsidiaries may enforce these terms
        against you as a third-party beneficiary.
      </P>

      <H2>11. Law</H2>
      <P>The law of India applies, and the courts of New Delhi decide disputes, unless the law of your country gives you another court.</P>

      <H2>12. Changes and contact</H2>
      <P>
        If these terms change, the new text and its date appear on this page. How we handle your data is in the{" "}
        <A href="/app/privacy">app privacy policy</A>.
      </P>
      <Callout>
        Questions: <A href={`mailto:${APP_COMPANY.email}`}>{APP_COMPANY.email}</A>
      </Callout>
      <AppCompany />
    </LegalPage>
  );
}
