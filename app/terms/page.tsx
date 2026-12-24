import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: {
    absolute: "Terms of Service | Vyop",
  },
  description:
    "Review the Vyop Terms of Service governing retail billing, inventory management, digital khata, subscriptions, Safe Harbor, and merchant storefront usage.",
  alternates: { canonical: "/terms" },
};

export default function TermsOfService() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />

      <article className="max-w-4xl mx-auto px-6 pb-20 pt-28 md:pt-32">
        <div className="space-y-8">
          <div>
            <h1
              className="text-3xl md:text-4xl font-bold text-gray-950 mb-2"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Vyop — Terms of Service
            </h1>
            <p className="text-sm font-medium text-gray-500">
              Last updated: December 25, 2026
            </p>
          </div>

          <div className="h-px bg-gray-200 w-full" />

          {/* Section 1 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              1. Acceptance of Terms
            </h2>
            <p className="text-gray-700 leading-relaxed">
              By downloading, installing, registering, accessing, or administering the Vyop business application (&quot;App&quot;), or by accessing merchant storefronts, table QR portals, or digital invoice links (collectively, the &quot;Services&quot;), you agree to be bound by these Terms of Service (&quot;Terms&quot;).
            </p>
            <p className="text-gray-700 leading-relaxed">
              These Terms constitute a legally binding agreement between you (&quot;User&quot; or &quot;Merchant&quot;) and Vyop (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). End-customers browsing a merchant&apos;s public online storefront (<code className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">vyop.shop/s/:slug</code>) are subject to the Storefront Visitor Notice, and accept the Storefront Terms when interacting with the checkout, submitting contact details, or placing an order.
            </p>
            <p className="text-gray-700 leading-relaxed">
              If you do not agree with any part of these Terms, you must immediately discontinue use of the App and Services.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              2. Eligibility &amp; Territorial Scope
            </h2>
            <p className="text-gray-700 leading-relaxed">
              You must be at least 18 years old and possess the legal capacity to enter into a legally binding contract to use this App. By creating an account or using any feature, you represent and warrant that you satisfy these eligibility criteria.
            </p>
            <p className="text-gray-700 leading-relaxed">
              The App is developed, hosted, and operated from India, primarily intended for commercial use by shopkeepers, retailers, merchants, and service providers operating in India under Indian law. Users accessing the Services from jurisdictions outside India do so on their own initiative and risk, are solely responsible for compliance with their local laws, and agree that Indian law governs all disputes.
            </p>
          </section>

          {/* Section 3 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              3. Description of Service
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Vyop is a comprehensive business management and point-of-sale (POS) software platform. Key features provided by the App include:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
              <li>Local-first inventory, stock, and barcode/SKU management</li>
              <li>Voice-assisted and manual billing, GST invoicing, and thermal print generation</li>
              <li>Digital customer accounts, credit/udhaar tracking, and ledger records</li>
              <li>Customer-facing online storefronts, digital catalogs, and custom domain white-labeling</li>
              <li>Restaurant &amp; cafe table QR code menus and kitchen order ticket (KOT) workflows</li>
              <li>Specialized industry vertical modules, including daily dairy/milk subscriptions, pharmacy batch &amp; expiry tracking, and electronics serial/IMEI tracking</li>
              <li>Dynamic and static UPI payment QR code generation for peer-to-peer customer settlements</li>
              <li>Staff permissions, marketer commissions, and business performance analytics</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              Vyop operates purely as a software and technology provider. The App is provided on an &quot;as is&quot; and &quot;as available&quot; basis.
            </p>
          </section>

          {/* Section 4 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              4. User Accounts, Staff Permissions &amp; Security
            </h2>
            <p className="text-gray-700 leading-relaxed">
              When registering or administering an account, you agree to:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
              <li>Provide accurate, truthful, and complete business and identification details</li>
              <li>Maintain the confidentiality of your account login credentials, Sync Password, and staff invite codes</li>
              <li>Accept sole responsibility for all transactions, orders, data modifications, and staff actions conducted under your account</li>
              <li>
                Notify us immediately at{" "}
                <a href="mailto:support@vyop.in" className="text-[var(--brand-primary)] font-medium hover:underline">
                  support@vyop.in
                </a>{" "}
                or{" "}
                <a href="mailto:vyop4shop@gmail.com" className="text-[var(--brand-primary)] font-medium hover:underline">
                  vyop4shop@gmail.com
                </a>{" "}
                of any unauthorized account access, credential compromise, or suspected security breach
              </li>
            </ul>
            <div className="bg-[#f3f0eb] p-4 border-l-4 border-[var(--brand-primary)] rounded-r-md mt-3 space-y-2">
              <h3 className="text-sm font-semibold text-gray-900">
                4.1 Staff, Cashier &amp; Marketer Multi-User Operations
              </h3>
              <p className="text-xs text-gray-700 leading-relaxed">
                If you delegate permissions, assign roles, or provide login credentials to employees, store managers, cashiers, marketers, or delivery agents under your business account, you remain solely, vicariously, and strictly liable for all their actions, omissions, cash collection, manual discount overrides, bill voids/deletions, or customer interactions. Vyop is not responsible for internal theft, employee embezzlement, fraudulent price changes, or data tampering conducted by authorized personnel.
              </p>
            </div>
            <div className="bg-[#f3f0eb] p-4 border-l-4 border-[var(--brand-primary)] rounded-r-md mt-3 space-y-2">
              <h3 className="text-sm font-semibold text-gray-900">
                4.2 Merchant Contact &amp; Service Communications
              </h3>
              <p className="text-xs text-gray-700 leading-relaxed">
                By registering an account and providing your phone number and email address, you expressly consent to Vyop and its authorized support team contacting you via phone call, SMS, WhatsApp, or email for onboarding assistance, technical support, account and compliance verification, fraud-prevention checks, security alerts, and essential service or subscription updates. You may opt out of non-essential outreach or product feedback calls at any time by informing us during a call or emailing{" "}
                <a href="mailto:support@vyop.in" className="text-[var(--brand-primary)] hover:underline font-medium">
                  support@vyop.in
                </a>{" "}
                or{" "}
                <a href="mailto:vyop4shop@gmail.com" className="text-[var(--brand-primary)] hover:underline font-medium">
                  vyop4shop@gmail.com
                </a>
                ; however, essential security, legal, and compliance notices remain active while your account is open.
              </p>
            </div>
            <p className="text-gray-700 leading-relaxed font-medium">
              Vyop shall have zero liability for any loss, damage, or unauthorized transaction resulting from compromised credentials or failure to safeguard your account.
            </p>
          </section>

          {/* Section 5 */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              5. Local-First Architecture — Storage, Cloud Sync &amp; Data Loss Risk
            </h2>
            <div className="bg-red-50 p-4 border-l-4 border-red-500 rounded-r-md">
              <p className="text-sm font-bold text-red-800 mb-2">
                Important Notice on Local Data &amp; Device Backups
              </p>
              <p className="text-sm text-red-700 leading-relaxed">
                Vyop employs a Local-First architecture engineered for uninterrupted offline functionality and lightning-fast local response times:
              </p>
              <ul className="list-disc list-inside text-sm text-red-700 space-y-1.5 mt-2">
                <li>
                  <strong>Local Offline Execution:</strong> Your records, pending bills, and inventory updates are stored locally on your device to ensure continuous operation without active internet access.
                </li>
                <li>
                  <strong>Encrypted Cloud Sync:</strong> When cloud sync is enabled, synchronized records are encrypted on your device before backup to cloud servers. Signing into your account on a replacement device and entering your Sync Password (or using encrypted account recovery) restores your key client-side and decrypts your cloud-synced records.
                </li>
                <li>
                  <strong>Unsynced Data Irrecoverability:</strong> Any local data created while offline that has not completed cloud synchronization prior to app uninstallation, browser cache clearance, device damage, loss, or factory reset cannot be recovered by Vyop. Free and unrestricted data export (Excel / PDF / JSON) is provided within the App at all times.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-950">5.1 Merchant Backup Obligations</h3>
              <p className="text-gray-700">You are solely responsible for:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
                <li>Regularly exporting local backups of your invoices, customer ledgers, and inventory</li>
                <li>Maintaining an active internet connection to ensure regular cloud synchronization</li>
                <li>Keeping the application updated and verifying sync completion indicators before changing devices</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-950">5.2 Complete Disclaimer for Data Loss</h3>
              <p className="text-gray-700 leading-relaxed">
                To the maximum extent permitted by law, Vyop shall not be liable for any lost profits, lost sales records, disrupted customer ledgers, or data corruption arising from hardware malfunction, app uninstallation, storage exhaustion, or synchronization delays.
              </p>
            </div>

            <div className="space-y-3 bg-[#f3f0eb] border-l-4 border-[var(--brand-primary)] p-4 rounded-r-md">
              <h3 className="text-base font-bold text-gray-900">
                5.3 Client-Side Encryption &amp; Separate Sync Password
              </h3>
              <p className="text-xs text-gray-700 leading-relaxed">
                Your account login password (used for sign-in and resettable via your registered email) is separate from your Cloud Sync encryption password configured in Sync Data. When Cloud Sync is set up, your AES-256-GCM encryption key is derived client-side via PBKDF2 (100,000 iterations), and an encrypted recovery escrow tied to your authenticated account allows key restoration across devices.
              </p>
              <p className="text-xs text-gray-800 leading-relaxed font-semibold mt-1">
                Keep your account credentials and Sync Password secure. If you lose access to your account or have not completed Cloud Sync before device loss or uninstall, unsynced local records cannot be recovered.
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              6. Acceptable Use &amp; Merchant Compliance
            </h2>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-950">
                6.1 Strict Prohibition of Counterfeit, Illegal, or Fraudulent Goods
              </h3>
              <div className="bg-red-50 p-4 border-l-4 border-red-500 rounded-r-md">
                <p className="text-sm font-bold text-red-800 mb-1">
                  Zero Tolerance Policy for Counterfeits &amp; Fraud
                </p>
                <p className="text-sm text-red-700 leading-relaxed">
                  Vyop is created strictly for lawful commercial operations. You are expressly prohibited from listing, billing, advertising, or distributing counterfeit, stolen, grey-market, adulterated, or unauthorized imitation products through the App or online storefronts.
                </p>
              </div>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
                <li>You shall not use Vyop for deceptive commercial practices, misleading pricing, or consumer fraud</li>
                <li>You shall not generate bogus, inflated, circular, or fake tax invoices for tax evasion or fraudulent input tax credit (ITC) claims</li>
                <li>
                  Vyop operates solely as an application software provider and assumes <strong>zero liability</strong> for physical products sold, billed, or delivered by merchants
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-950">
                6.2 Mandatory Merchant Compliance Acknowledgement
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Merchants must complete the digital Merchant Compliance Acknowledgement. By acknowledging or continuing use of Vyop, you formally represent and warrant that your business is lawfully registered, holds all requisite municipal and statutory trade licenses, and sells genuine, non-infringing goods. We reserve the right to restrict or terminate access if compliance is violated.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-950">
                6.3 Platform Integrity &amp; System Security
              </h3>
              <p className="text-gray-700 leading-relaxed">You agree not to:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
                <li>Reverse engineer, decompile, disassemble, or extract the source code of the App</li>
                <li>Interfere with, overload, flood, or compromise the integrity of our servers or API endpoints</li>
                <li>Automate scraping, data harvesting, or programmatic crawling of storefronts without explicit permission</li>
                <li>Upload malicious scripts, viruses, trojans, or harmful payloads through product descriptions or customer portals</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-950">
                6.4 Statutory Invoice Sequence &amp; Local Reset Limits
              </h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
                <li>
                  <strong>One-Time Start Fresh Window:</strong> Eligible accounts may execute the in-app Start Fresh business data reset once within seven (7) days of signup. Start Fresh is permanently disabled once any GST tax invoice has been issued.
                </li>
                <li>
                  <strong>Free-Tier GST Continuity Guard:</strong> Clearing local browser/app data on a GST-registered Free account after issuing GST invoices automatically restores your Financial Year invoice sequence counter from server metadata so sequential numbering does not reset to #00001. Repeated local data wipes (three (3) or more) will automatically lock Free-tier GST invoicing until you upgrade to Pro Cloud Backup or obtain compliance review.
                </li>
              </ul>
            </div>
          </section>

          {/* Section 7 */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              7. Online Storefronts, Catalogs &amp; Intermediary Safe Harbor
            </h2>
            <div className="bg-amber-50 border-l-4 border-[var(--brand-primary)] p-4 rounded-r-md">
              <p className="text-sm font-bold text-gray-900 mb-1">
                Intermediary Status under Information Technology Act, 2000 (Section 79 Safe Harbor)
              </p>
              <p className="text-xs text-gray-700 leading-relaxed">
                Vyop provides digital storefront technology (<code className="bg-white px-1 py-0.5 rounded border border-amber-200">vyop.shop/s/:slug</code>), table QR portals, and custom domain routing. Vyop functions exclusively as an <strong>&quot;Intermediary&quot;</strong> as defined under Section 2(1)(w) of the Information Technology Act, 2000 (India) and relevant safe harbor provisions worldwide.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-950">
                7.1 Independent Contract of Sale Between Merchant and Customer
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Vyop is <strong>NOT</strong> an e-commerce marketplace, retailer, broker, manufacturer, auctioneer, or delivery agent. Any order placed by an end-customer via a digital storefront or QR code constitutes an independent, bilateral contract of sale strictly between the merchant and the customer. Vyop is never a party to, nor an agent in, any commercial transaction.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-950">
                7.2 Complete Disclaimer of Product &amp; Order Liability
              </h3>
              <p className="text-gray-700 leading-relaxed">
                The Merchant bears sole, exclusive legal responsibility under the Consumer Protection Act, 2019 and the Consumer Protection (E-Commerce) Rules, 2020 for:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
                <li>Accuracy of item descriptions, product images, stock quantities, and maximum retail prices (MRP)</li>
                <li>Product legality, authenticity, quality, freshness, safety, and manufacturer warranty fulfillment</li>
                <li>Order fulfillment, order cancellations, delivery logistics, doorstep handover, and transit damage</li>
                <li>Mandatory disclosures, including expiry dates, country of origin, and return/refund policies</li>
                <li>Resolution of consumer grievances, chargebacks, customer dissatisfaction, and dispute claims</li>
              </ul>
              <p className="text-gray-700 leading-relaxed font-medium mt-2">
                Vyop shall have zero liability for delayed deliveries, wrong items dispatched, spoiled goods, out-of-stock orders, or fraudulent consumer purchases.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-950">
                7.3 Custom Domains &amp; CNAME Mapping
              </h3>
              <p className="text-gray-700 leading-relaxed">
                If a merchant configures a custom domain (e.g., <code className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">store.yourbrand.com</code>) to point to their Vyop catalog, the merchant represents and warrants that they are the legitimate owner or authorized licensee of said domain. The merchant is solely responsible for DNS management, domain renewal, SSL certificates, and ensuring their domain name does not infringe any third-party trademark or intellectual property rights.
              </p>
            </div>

            <div className="space-y-3 bg-gray-50 border border-gray-200 rounded-lg p-4">
              <h3 className="text-base font-semibold text-gray-950">
                7.4 Prohibited Content &amp; Listings on Digital Storefronts
              </h3>
              <p className="text-xs text-gray-700 leading-relaxed">
                In accordance with Rule 3(1)(b) of the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, merchants are strictly prohibited from publishing or selling:
              </p>
              <ul className="list-disc list-inside text-xs text-gray-700 space-y-1 ml-2">
                <li>Counterfeit, stolen, grey-market, pirated, or replica goods</li>
                <li>Prescription-only drugs without valid prescription, narcotics, psychotropic substances, or hazardous chemicals</li>
                <li>Sexually explicit, pornographic, obscene, or adult products</li>
                <li>Defamatory, hateful, libelous, harassing, or blasphemous content</li>
                <li>Items infringing any third-party patent, trademark, copyright, or trade secret</li>
                <li>Gambling, betting, lottery tickets, deceptive pyramid schemes, or dark patterns intended to mislead consumers</li>
              </ul>
            </div>

            <div className="space-y-3 bg-[#f3f0eb] p-4 border-l-4 border-[var(--brand-primary)] rounded-r-md">
              <h3 className="text-base font-semibold text-gray-900">
                7.5 Statutory Notice-and-Takedown Procedure (IT Rules 2021 Safe Harbor)
              </h3>
              <p className="text-xs text-gray-700 leading-relaxed">
                If any trademark owner, copyright holder, regulatory agency, or consumer discovers unlawful or infringing content hosted on a merchant&apos;s storefront (<code className="bg-white px-1 py-0.5 rounded">vyop.shop/s/:slug</code>), a formal takedown notice may be served to our Nodal Grievance Officer at{" "}
                <a href="mailto:support@vyop.in" className="text-[var(--brand-primary)] hover:underline font-medium">
                  support@vyop.in
                </a>{" "}
                or{" "}
                <a href="mailto:vyop4shop@gmail.com" className="text-[var(--brand-primary)] hover:underline font-medium">
                  vyop4shop@gmail.com
                </a>{" "}
                containing:
              </p>
              <ol className="list-decimal list-inside text-xs text-gray-700 space-y-1 ml-2">
                <li>Identification of the copyrighted/trademarked work or statutory violation alleged;</li>
                <li>The exact URL (<code className="bg-white px-1 py-0.5 rounded">vyop.shop/s/:slug/...</code>) or specific listing identifier;</li>
                <li>Proof of legal ownership or authorization to act on behalf of the rightsholder;</li>
                <li>Contact details of the complainant (Name, Phone Number, Address, and Email).</li>
              </ol>
              <p className="text-xs text-gray-800 leading-relaxed mt-2 font-medium">
                In compliance with Rule 3(1)(d) of the IT Rules, 2021: Vyop will acknowledge receipt of legitimate grievances within <strong>forty-eight (48) hours</strong>, and upon receiving actual knowledge via court order or authorized government notification, or upon verifying prima facie unlawful infringement, will disable access or remove the offending content within <strong>thirty-six (36) hours</strong>.
              </p>
            </div>
          </section>

          {/* Section 8 */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              8. Direct UPI QR Codes, Merchant Payment Gateways &amp; Financial Transactions (Not a Payment Aggregator)
            </h2>
            <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-md">
              <p className="text-sm font-bold text-gray-900 mb-1">
                Non-Payment Aggregator Status (RBI Regulatory Notice)
              </p>
              <p className="text-xs text-gray-700 leading-relaxed">
                Vyop is <strong>NOT</strong> a Payment Aggregator (PA), Payment Gateway (PG), Prepaid Payment Instrument (PPI) issuer, or banking institution under the Reserve Bank of India (RBI) Payment and Settlement Systems Act, 2007. Vyop does NOT collect, receive, hold, pool, route, or escrow any consumer or merchant funds at any time, and charges zero transaction commission on customer-to-merchant payments.
              </p>
            </div>

            <ul className="list-disc list-inside text-gray-700 space-y-2.5 ml-2">
              <li>
                <strong>Direct Peer-to-Peer / Merchant Settlement:</strong> All UPI QR codes, deep links (<code className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">upi://pay?...</code>), or payment prompts generated by the App encode the merchant&apos;s own registered UPI Virtual Payment Address (VPA). Payments flow directly from the customer&apos;s bank account / UPI app (Google Pay, PhonePe, Paytm, BHIM, etc.) to the merchant&apos;s designated bank account.
              </li>
              <li>
                <strong>Merchant-Connected Third-Party Payment Gateways (BYO-PG, e.g., Razorpay):</strong> Where Vyop provides an optional interface allowing a merchant to connect their own RBI-authorized third-party payment gateway account (such as Razorpay) using their public publishable Key ID (<code className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">rzp_live_...</code>), the payment gateway relationship, KYC approval, merchant agreement, settlement schedule, MDR/gateway fees, and regulatory compliance exist strictly and exclusively between the Merchant and their chosen payment gateway provider. Vyop never requests, receives, or stores secret API keys, card details, UPI PINs, or banking credentials, and never touches settled funds.
              </li>
              <li>
                <strong>Payment Capture, Verification &amp; Auto-Refunds:</strong> Merchants using their own connected payment gateway (e.g., Razorpay) are solely responsible for configuring gateway settings (including enabling Auto-Capture or manually capturing authorized payments in their gateway dashboard to avoid automatic refunds), maintaining valid and active API keys, and independently verifying confirmed payment receipt in their gateway dashboard, bank statement, or official SMS/email alerts <strong>prior to dispatching goods or fulfilling orders</strong>. Vyop displays client-reported payment references for convenience only and does not independently guarantee or underwrite bank settlement.
              </li>
              <li>
                <strong>Merchant Responsibility for VPA &amp; Key Accuracy:</strong> You are solely responsible for ensuring that the UPI ID, Store QR image, or Payment Gateway Key ID entered in your store settings is accurate, active, and belongs to your business. Vyop is not responsible for failed checkouts, misrouted payments, or funds sent to incorrect accounts due to merchant misconfiguration or typographical error.
              </li>
              <li>
                <strong>Payment Failures, Chargebacks &amp; Disputes:</strong> Any transaction failure, gateway outage, bank server timeout, pending status, duplicate charge, uncaptured payment, UPI app error, fraud claim, or chargeback dispute is solely between the customer, the merchant, and their respective participating banks, payment gateway provider, or the National Payments Corporation of India (NPCI).
              </li>
              <li>
                <strong>Refunds &amp; Reversals:</strong> Because Vyop never holds funds, Vyop cannot process refunds, reversals, or chargeback compensations. All refund claims must be settled directly between the merchant and the customer (or through the merchant&apos;s own payment gateway dashboard).
              </li>
            </ul>
          </section>

          {/* Section 9 */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              9. Specialized Industry &amp; Vertical Disclaimers
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Vyop includes tailored workflows and catalog templates designed for diverse retail and commercial business types. Users utilizing these specific industry verticals acknowledge and agree to the following distinct statutory terms and disclaimers:
            </p>

            {[
              {
                title: "🛒 9.1 Kirana, Grocery, Departmental Stores & Supermarkets",
                intro: "Vyop provides loose and packaged commodity billing, barcode scanning, FMCG templates, and weight-based pricing.",
                items: [
                  { label: "Packaged Commodities & MRP Compliance:", text: "Merchants must strictly comply with the Legal Metrology (Packaged Commodities) Rules, 2011. Charging above Maximum Retail Price (MRP) or obscuring mandatory manufacturer declarations on packaged food items is strictly prohibited." },
                  { label: "Weighing Instrument Calibration:", text: "The merchant is solely responsible for periodic statutory verification and stamping of electronic weighing scales under the Legal Metrology Act, 2009." },
                  { label: "Food Safety & Expiry Audits:", text: "The merchant must possess valid FSSAI retail registrations and independently inspect incoming stock for pest damage, seal tampering, and expiry dates. Vyop disclaims all liability for spoiled or expired food sales." },
                ],
              },
              {
                title: "🥛 9.2 Dairy, Milkmen & Subscription Delivery Services",
                intro: "Vyop provides dairy customer quotas (Morning/Evening), delivery exceptions (Absent/Extra/Less), and monthly ledger statements.",
                items: [
                  { label: "Software Record-Keeping Only:", text: "Vyop is not a dairy cooperative, milk producer, distributor, or delivery agent. Vyop provides arithmetic and recording software only." },
                  { label: "FSSAI & Quality Standards:", text: "The dairy merchant warrants valid FSSAI licensing and complete responsibility for milk purity, fat/SNF levels, adulteration prevention, hygiene of storage cans, cold-chain refrigeration, and doorstep delivery fulfillment." },
                  { label: "Indemnity for Spoilage & Disputes:", text: "Vyop shall have zero liability for sour milk, curdling, bacterial contamination, food poisoning, or discrepancies between delivered quantities and recorded ledger numbers." },
                ],
              },
              {
                title: "🥕 9.3 Fruits, Vegetables & Fresh Perishables",
                intro: "Vyop facilitates dynamic daily rate updates, rapid loose-produce billing, and fractional weight calculations.",
                items: [
                  { label: "Natural Shrinkage & Weight Loss:", text: "Fresh fruits and vegetables are subject to natural evaporation and weight loss during transit and storage. Vyop is not responsible for moisture loss or weight variance after purchase." },
                  { label: "Daily Mandi Rate Fluctuations:", text: "Daily market rates fluctuate continuously. Merchants are solely responsible for setting accurate retail prices and clearly communicating market rates to consumers." },
                ],
              },
              {
                title: "🍽️ 9.4 Restaurants, Cafes, Cloud Kitchens & Dine-In Table QR Ordering",
                intro: "Vyop facilitates table QR digital menus, kitchen order tickets (KOT), take-away orders, and dining bills.",
                items: [
                  { label: "Food Hygiene & Safety:", text: "The food business operator warrants valid FSSAI restaurant licensing and assumes sole responsibility for kitchen hygiene, cooking temperatures, and food safety standards." },
                  { label: "Allergen & Dietary Disclosures:", text: "Restaurant operators are strictly responsible for disclosing allergens (nuts, gluten, dairy, seafood) and declaring accurate dietary classifications (Veg, Non-Veg, Halal, Jain). Vyop disclaims all liability for allergic reactions or foodborne illnesses." },
                  { label: "Service & Billing:", text: "Restaurant operators manage wait times, service charges, dining room operations, and restaurant GST rates independently." },
                ],
              },
              {
                title: "🍰 9.5 Sweets (Mithai), Bakeries & Confectionery",
                intro: "Vyop supports perishable shelf-life tracking, sweet box packaging, and weight-based mithai billing.",
                items: [
                  { label: "Sweet Box Tare Weight:", text: "Under Legal Metrology regulations, merchants must deduct sweet box packaging weight (tare weight) so that customers are charged only for the net weight of the sweet product. Vyop provides net weight calculation tools, but physical weighing compliance rests solely with the merchant." },
                  { label: "Perishable Milk Sweets & Khoya:", text: "Merchants are strictly responsible for displaying \"Best Before\" dates for khoya and chhena sweets as mandated by FSSAI and maintaining temperature control." },
                ],
              },
              {
                title: "💊 9.6 Pharmacies, Chemists & Medical Healthcare Stores",
                intro: "Vyop provides batch number tracking, manufacturing/expiry date alerts, and strip/tablet unit conversions.",
                items: [
                  { label: "Drugs & Cosmetics Act Compliance:", text: "Pharmacy merchants warrant holding a valid Retail Drug License (Forms 20/21) under the Drugs and Cosmetics Act, 1940 and Pharmacy Act, 1948. Vyop does NOT verify licenses or validate doctor prescriptions." },
                  { label: "Prescription-Only Schedule Drugs:", text: "Dispensing Schedule H, H1, or X drugs without a signed, valid medical prescription from a registered medical practitioner is strictly illegal and grounds for instant account termination." },
                  { label: "Zero Tolerance for Expired Drugs:", text: "The pharmacy merchant is exclusively responsible for auditing batch stock and ensuring expired, banned, or spurious pharmaceuticals are never billed or distributed." },
                ],
              },
              {
                title: "👕 9.7 Clothing, Apparel, Garments & Footwear",
                intro: "Vyop supports size/color variant matrices, barcode tagging, and alteration tracking.",
                items: [
                  { label: "Fit, Color & Fabric Care:", text: "The merchant is solely responsible for accurate garment sizing, fiber composition declarations, wash-care instructions, and fabric defect disclosures." },
                  { label: "Return & Exchange Policies:", text: "Merchants must publish clear trial, return, and exchange terms on invoices or digital storefronts. Vyop is not party to customer fitting disputes or exchange refusals." },
                ],
              },
              {
                title: "📱 9.8 Electronics, Mobile Handsets, Gadgets & Electricals",
                intro: "Vyop supports logging IMEI numbers, serial numbers, and warranty durations on customer invoices.",
                items: [
                  { label: "Lawful Sourcing & Anti-Theft:", text: "Merchants warrant that all serialized hardware (smartphones, gadgets, appliances) is original, procured through authorized distributor channels, and not reported lost, stolen, or blacklisted." },
                  { label: "Manufacturer Warranty:", text: "All warranty service, replacement, or repair obligations rest exclusively between the consumer and the original equipment manufacturer (OEM). Vyop accepts zero liability for device defects or denied warranty claims." },
                  { label: "Electrical Safety:", text: "Electrical merchants must ensure all wires, switches, and appliances meet Bureau of Indian Standards (BIS / ISI mark) safety certifications." },
                ],
              },
              {
                title: "💎 9.9 Jewellery, Precious Metals & Goldsmiths",
                intro: "Vyop supports carat purity, gross/net weight calculation, gemstone weight deductions, making charges, and daily metal rate updates.",
                items: [
                  { label: "BIS Hallmarking Compliance:", text: "Jewellers must strictly comply with mandatory Bureau of Indian Standards (BIS) Hallmarking regulations for gold and silver articles. Displaying false purity or selling un-hallmarked gold where prohibited is strictly illegal." },
                  { label: "Rate Volatility & Net Weight:", text: "Merchants are responsible for accurately updating live bullion rates and explicitly deducting gemstone weights from gold metal value on bills." },
                  { label: "Statutory Anti-Money Laundering (PMLA):", text: "Jewellers must comply independently with Prevention of Money Laundering Act (PMLA) rules, including collecting customer KYC and PAN for high-value transactions exceeding statutory thresholds." },
                ],
              },
              {
                title: "🔧 9.10 Automobile Parts, Bike/Car Spares & Garages / Workshops",
                intro: "Vyop supports vehicle registration number tracking, job cards, service labour charges, and spare part inventories.",
                items: [
                  { label: "Spare Part Compatibility & OEM Standards:", text: "Workshop operators are solely responsible for ensuring mechanical parts match vehicle specifications and are safely installed. Vyop has zero liability for vehicular accidents, mechanical failures, or engine damage." },
                  { label: "Vehicle Custody & Bailment:", text: "The garage or workshop owner is the legal bailee of vehicles parked on premises for repair. Vyop is not liable for vehicle theft, accidental damage, or road test incidents." },
                ],
              },
              {
                title: "🔨 9.11 Hardware, Sanitary, Paints & Construction Materials",
                intro: "Vyop supports dimensional measurements (meters, feet, kilograms, pieces), bulk construction billing, and paint tinting codes.",
                items: [
                  { label: "Structural Safety Disclaimers:", text: "Hardware merchants are not structural engineers. Vyop and merchants provide construction materials without implied warranties of fitness for critical load-bearing structural designs." },
                  { label: "Transit Damage & Breakages:", text: "Tiles, ceramic sanitaryware, and glass are fragile items. Merchants must define on-site delivery and transit breakage terms clearly with buyers." },
                ],
              },
              {
                title: "✒️ 9.12 Stationery, Books & Printing / Xerox Services",
                intro: "Vyop supports stationery retail, book inventories, paper ream units, and job-based printing/copying services.",
                items: [
                  { label: "Copyright Act Compliance:", text: "Merchants offering photocopying, xerox, scanning, or digital printing services must strictly observe the Indian Copyright Act, 1957. Unlawful mass reproduction of copyrighted academic textbooks, books, or proprietary materials is strictly prohibited." },
                  { label: "Content Legality:", text: "Merchants are solely responsible for refusing to print obscene, defamatory, subversive, or unlawful content submitted by customers." },
                ],
              },
              {
                title: "✨ 9.13 Cosmetics, Beauty Products, Salons & Personal Care",
                intro: "Vyop supports beauty inventory, salon appointments, service charges, and cosmetic product retail.",
                items: [
                  { label: "Cosmetic Product Safety:", text: "Beauty merchants must supply only CDSCO-approved cosmetics. Merchants and salon practitioners must recommend patch tests for hair dyes, bleaches, and chemicals. Vyop disclaims all liability for allergic dermatological reactions or hair damage." },
                  { label: "Salon Hygiene & Sanitization:", text: "Salon operators are solely responsible for sterilizing blades, scissors, towels, and equipment to prevent infections." },
                ],
              },
              {
                title: "🏢 9.14 General Retail, Wholesalers & Multi-Category Traders",
                intro: "Vyop provides multi-tier wholesale/retail pricing, bulk pack conversions, and B2B commercial invoicing.",
                items: [
                  { label: "B2B Trade Contracts:", text: "Wholesale transactions, e-way bill generation, credit terms, and goods-return covenants operate under independent bilateral commercial contracts between buyer and seller." },
                  { label: "Transport & Transit Insurance:", text: "Wholesalers and distributors are solely responsible for transit insurance, carrier contracts, and freight arrangements." },
                ],
              },
            ].map((vertical) => (
              <div key={vertical.title} className="space-y-3 bg-gray-50 border border-gray-200 rounded-lg p-5">
                <h3 className="text-lg font-semibold text-gray-950">{vertical.title}</h3>
                <p className="text-gray-700 text-sm leading-relaxed">{vertical.intro}</p>
                <ul className="list-disc list-inside text-xs text-gray-700 space-y-1.5 ml-2">
                  {vertical.items.map((item) => (
                    <li key={item.label}>
                      <strong>{item.label}</strong> {item.text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Section 10 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              10. Subscriptions, Fees, Free Access, Cancellations &amp; Refunds
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Vyop offers both free local-first tiers and optional premium subscription plans for advanced capabilities (such as expanded encrypted cloud backups, custom domain storefronts, and premium integrations).
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
              <li>
                <strong>Pricing &amp; Taxes:</strong> Subscription fees are published within the App or on our website. All published fees are exclusive of applicable Goods and Services Tax (GST), which will be charged at statutory rates where applicable.
              </li>
              <li>
                <strong>Advance Billing &amp; Automatic Renewal:</strong> Paid subscriptions are billed in advance on a recurring monthly or annual basis. Your subscription will renew automatically at the end of each billing cycle unless cancelled prior to the renewal date.
              </li>
              <li>
                <strong>Cancellation:</strong> You may cancel your subscription at any time through your Account Settings. Upon cancellation, your premium benefits will remain active until the conclusion of your current paid billing period.
              </li>
              <li>
                <strong>Refund Policy:</strong> Because Vyop provides a free local-first tier to evaluate the App prior to upgrading and cloud resources are provisioned immediately upon subscription activation, paid subscription fees are non-refundable, except where mandated by statutory consumer protection regulations or in the case of verified duplicate charges. We do not provide prorated refunds for mid-cycle cancellations.
              </li>
              <li>
                <strong>Fee Modifications:</strong> We reserve the right to revise subscription fees upon providing at least thirty (30) days&apos; advance notice. Continued use following a price change constitutes acceptance of the new fee structure.
              </li>
            </ul>
          </section>

          {/* Section 11 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              11. Third-Party Messaging &amp; Communications (WhatsApp, SMS, Email)
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Vyop enables merchants to generate pre-filled WhatsApp messages (<code className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">wa.me</code> deep links), SMS texts, or emails to share invoices, payment reminders, and dairy statements with their customers.
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
              <li>
                <strong>No Affiliation with WhatsApp / Meta:</strong> Vyop is an independent software tool and is not endorsed, affiliated, associated, or sponsored by WhatsApp LLC, Meta Platforms, Inc., or any telecommunications provider.
              </li>
              <li>
                <strong>Spam &amp; Telecom Regulations:</strong> The Merchant is solely responsible for complying with the WhatsApp Business Policy, Anti-Spam laws, and telecom regulations (including TRAI regulations and DLT registration in India). Merchants must ensure customer consent before sending electronic messages.
              </li>
              <li>
                <strong>Account Restrictions:</strong> Vyop is not liable if a merchant&apos;s WhatsApp account or phone number is restricted, flagged, rate-limited, or banned by WhatsApp/Meta due to high message volumes or spam complaints.
              </li>
              <li>
                <strong>Delivery Guarantee:</strong> Vyop does not guarantee the successful transmission, receipt, or opening of third-party messages.
              </li>
            </ul>
          </section>

          {/* Section 12 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              12. Ownership of Business Data &amp; Customer Privacy (DPDP Compliance)
            </h2>
            <p className="text-gray-700 leading-relaxed">
              You retain full ownership of all business records, inventory data, customer files, and financial statements you enter into the App. Vyop does not claim intellectual property rights over your proprietary business records.
            </p>
            <div className="bg-[#f3f0eb] p-4 border-l-4 border-[var(--brand-primary)] rounded-r-md my-3 space-y-2">
              <p className="text-sm font-semibold text-gray-900">
                Data Protection Governance (DPDP Act, 2023 &amp; DPDP Rules, 2025):
              </p>
              <p className="text-xs text-gray-700 leading-relaxed">
                Vyop complies with the Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025 as they come into force across phased implementation schedules.
              </p>
              <ul className="list-disc list-inside text-xs text-gray-700 space-y-1 ml-2">
                <li>
                  <strong>Vyop as Data Fiduciary for Merchant Account Data:</strong> Vyop acts as the Data Fiduciary for merchant registration details (name, phone number, email, shop credentials, and billing information) required to manage user accounts, authenticate logins, and render subscription services.
                </li>
                <li>
                  <strong>Merchant as Data Fiduciary for Customer Data:</strong> The Merchant acts as the <em>Data Fiduciary</em> for customer personal details (names, phone numbers, delivery addresses) collected via in-store billing or public storefront checkout. The merchant warrants that they obtain lawful consent from their customers.
                </li>
                <li>
                  <strong>Vyop as Data Processor:</strong> Vyop operates strictly as a technical <em>Data Processor</em> providing AES-256-GCM encrypted storage, computation, and sync infrastructure for merchant business records. Vyop does not sell, broker, monetize, or profile customer personal data.
                </li>
              </ul>
            </div>
          </section>

          {/* Section 13 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              13. Voice Services, AI Transcription &amp; Algorithmic Assistance
            </h2>
            <p className="text-gray-700 leading-relaxed">
              By utilizing voice billing, AI item suggestions, or voice search features within the App, you agree to the following:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
              <li>
                Voice audio is temporarily transmitted over encrypted TLS connections to third-party AI transcription infrastructure (Groq Whisper) solely to convert speech into textual billing commands
              </li>
              <li>Audio streams are processed transiently and discarded immediately after transcription; raw audio files are not retained</li>
              <li>You represent that you have notified all individuals in your physical retail environment whose voices might be captured during billing</li>
              <li>Vyop is not liable for transcription errors, regional dialect misinterpretations, or erroneous billing entries caused by acoustic noise</li>
            </ul>
            <div className="bg-[#f3f0eb] p-4 border-l-4 border-[var(--brand-primary)] rounded-r-md mt-3 space-y-2">
              <h3 className="text-sm font-semibold text-gray-900">
                13.1 Human-in-the-Loop Principle &amp; Assistive AI Verification
              </h3>
              <p className="text-xs text-gray-700 leading-relaxed">
                Consistent with the human-oversight principle in India&apos;s AI Governance Guidelines: All speech-to-intent parsers, camera OCR document scanners, and automated billing recommendations provided by Vyop operate strictly as <strong>assistive tools</strong> under human merchant review. Vyop&apos;s software does not make autonomous or legally binding commercial decisions. The human merchant is strictly required to review, verify, and confirm all cart items, rates, quantities, and totals prior to saving, executing, or printing bills.
              </p>
            </div>
          </section>

          {/* Section 14 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              14. Billing, Invoicing &amp; Mathematical Calculations
            </h2>
            <p className="text-gray-700 leading-relaxed">
              The billing, invoicing, rate calculation, and tax computation features are automated software tools provided to assist your commercial operations. You are solely responsible for:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
              <li>Verifying the correctness of unit prices, item quantities, discounts, and line-item totals before finalizing transactions</li>
              <li>Ensuring all issued tax invoices meet statutory requirements under the Central Goods and Services Tax Act, 2017 (India) or applicable local laws</li>
              <li>Independent reconciliation of cash drawers, card terminal receipts, and UPI bank settlement registers</li>
            </ul>

            <div className="space-y-3 bg-gray-50 border border-gray-200 rounded-lg p-4 mt-4">
              <h3 className="text-base font-semibold text-gray-950">
                14.1 Pre-Populated Master Barcode Database &amp; AI Product Suggestions
              </h3>
              <p className="text-xs text-gray-700 leading-relaxed">
                The App includes access to a pre-seeded master catalog of FMCG barcode numbers, suggested retail prices (MRPs), standard packaging units, and tax classifications as starting conveniences. Manufacturers frequently alter packaging weights, MRPs, and formulas without notice. You bear sole responsibility for verifying that suggested item names, MRPs, and tax rates exactly match physical product packaging before printing invoices or publishing items to your online catalog. Vyop disclaims all liability for pricing disputes, overcharging violations under the Legal Metrology (Packaged Commodities) Rules, 2011, or tax mismatches arising from master database templates.
              </p>
            </div>

            <div className="space-y-3 bg-gray-50 border border-gray-200 rounded-lg p-4 mt-4">
              <h3 className="text-base font-semibold text-gray-950">
                14.2 Customer Credit (Udhaar / Khata) Ledger — No Debt Guarantee
              </h3>
              <p className="text-xs text-gray-700 leading-relaxed">
                Customer credit tracking and udhaar balance ledgers are digital bookkeeping utilities intended solely to help you log debts. Vyop is not a credit bureau, lending institution, debt collection agency, or financial recovery intermediary. Vyop does not evaluate the creditworthiness of your customers and assumes zero liability for customer payment defaults, bad debts, disputed credit entries, or customer insolvency.
              </p>
            </div>
          </section>

          {/* Section 15 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              15. Tax &amp; Statutory Compliance — Software Only (No Accounting or Legal Advice)
            </h2>
            <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-md">
              <p className="text-sm font-bold text-gray-900 mb-1">
                Statutory Notice: No Professional Accounting or Legal Services
              </p>
              <p className="text-xs text-gray-700 leading-relaxed">
                Vyop is a software calculation and inventory record-keeping tool. Vyop does NOT provide legal, accounting, auditing, or tax consulting services, and is not a certified tax practitioner.
              </p>
            </div>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
              <li>
                <strong>User Responsibility for Tax Setup:</strong> You are solely responsible for determining your obligation to register for GST, VAT, or local business levies, selecting the appropriate tax scheme (Regular, Composition, or Unregistered), and applying accurate HSN/SAC codes and tax rates.
              </li>
              <li>
                <strong>Mandatory Independent CA / Professional Audit:</strong> All tax summaries, GSTR export spreadsheets, Form CMP-08 figures, and P&amp;L summaries generated by Vyop are automated mathematical outputs based strictly on data you provide. You must independently audit and reconcile all figures with a qualified Chartered Accountant (CA) or certified tax professional prior to filing tax returns or remitting taxes.
              </li>
              <li>
                <strong>Complete Disclaimer of Tax Penalties:</strong> Vyop, its founders, and developers shall have zero liability for tax assessments, penalties, scrutiny notices, interest, or fines issued by the Central Board of Indirect Taxes and Customs (CBIC), State GST departments, or any revenue authority.
              </li>
            </ul>
          </section>

          {/* Section 16 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              16. Intellectual Property &amp; Nominative Fair Use
            </h2>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-950">
                16.1 Vyop&apos;s Intellectual Property
              </h3>
              <p className="text-gray-700 leading-relaxed">
                All software source code, user interfaces, visual design, brand assets, logos, and documentation related to Vyop are the exclusive intellectual property of Vyop, protected under the Copyright Act, 1957 (India), the Trade Marks Act, 1999 (India), and international treaties.
              </p>
              <p className="text-gray-700 leading-relaxed">
                You are granted a limited, revocable, non-exclusive, non-transferable license to use the App solely for your internal business operations. You may not distribute, sublicense, modify, or create derivative works of the App without prior written authorization.
              </p>
            </div>

            <div className="space-y-3 mt-4">
              <h3 className="text-lg font-semibold text-gray-950">
                16.2 Third-Party Trademarks &amp; Nominative Fair Use
              </h3>
              <div className="bg-[#f3f0eb] p-4 border-l-4 border-[var(--brand-primary)] rounded-r-md">
                <p className="text-gray-700 leading-relaxed text-sm">
                  All product names, logos, brand trademarks, and manufacturer images displayed within the inventory catalog or billing views are the property of their respective trademark holders. Such references are used strictly for identification and inventory management purposes under <strong>Nominative Fair Use</strong>. Display does not imply endorsement, affiliation, or sponsorship by any brand owner.
                </p>
              </div>
            </div>
          </section>

          {/* Section 17 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              17. Disclaimers &amp; No Warranty
            </h2>
            <p className="text-gray-700 leading-relaxed">
              The App and Services are provided on an &quot;as is&quot; and &quot;as available&quot; basis without warranties of any kind, whether express, statutory, or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, title, and non-infringement.
            </p>
            <p className="text-gray-700 leading-relaxed">We do not warrant or guarantee that:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
              <li>The Services will meet your unique business requirements or operate without interruption</li>
              <li>The App will be completely free of errors, bugs, or calculation oversights under all edge cases</li>
              <li>Customer storefronts, custom domains, or QR ordering pages will experience 100% continuous uptime</li>
              <li>All third-party hardware peripherals (such as ESC/POS thermal printers, USB/Bluetooth barcode scanners, cash drawers, or electronic weighing scales) will maintain seamless compatibility or driver stability across different operating systems</li>
            </ul>
          </section>

          {/* Section 18 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              18. Limitation of Liability
            </h2>
            <p className="text-gray-700 leading-relaxed">
              To the maximum extent permitted by applicable law, in no event shall Vyop, its founders, directors, employees, or agents be liable for:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
              <li>Indirect, incidental, special, consequential, or punitive damages</li>
              <li>Loss of revenue, sales, business opportunities, profits, or goodwill</li>
              <li>Loss, corruption, or recovery expenses for business data or inventory records</li>
              <li>Product liability claims, food spoilage, dairy disputes, or customer allergic reactions</li>
              <li>Payment gateway, UPI network, banking downtime, or failed transaction disputes</li>
              <li>Tax penalties, interest, audit scrutiny, or regulatory assessments</li>
              <li>Third-party service outages (Firebase, Groq, Cloudinary, Netlify, WhatsApp)</li>
            </ul>
            <p className="text-gray-700 leading-relaxed font-medium mt-2">
              Our total aggregate liability to you for any verified claim arising out of or related to these Terms or the Services shall not exceed the total subscription fees actually paid by you to Vyop in the twelve (12) months preceding the incident, or INR 5,000, whichever is greater (except where liability cannot be excluded or limited under applicable law, such as in cases of gross negligence, willful misconduct, or fraud by Vyop).
            </p>
          </section>

          {/* Section 19 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              19. Indemnification &amp; Hold Harmless
            </h2>
            <p className="text-gray-700 leading-relaxed">
              You agree to defend, indemnify, and hold harmless Vyop, its founders, officers, contractors, licensors, and affiliates from and against any and all claims, liabilities, damages, losses, costs, expenses, and reasonable legal fees arising out of or in connection with:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
              <li>Your use or misuse of the App, digital storefronts, table QR portals, or custom domains</li>
              <li>Any product, food item, milk delivery, medication, or service sold, billed, or distributed by your business</li>
              <li>Any breach by you of these Terms or violation of applicable statutory laws (including FSSAI, Consumer Protection, DPDP Act, GST, or Legal Metrology)</li>
              <li>Any claim, complaint, chargeback, or lawsuit brought against Vyop by your customers or third parties</li>
              <li>Any infringement of third-party intellectual property, privacy, or publicity rights resulting from content you upload</li>
            </ul>
          </section>

          {/* Section 20 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              20. Force Majeure
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Vyop shall not be liable for any failure or delay in performance resulting from events beyond our reasonable control, including natural disasters, acts of God, pandemics, wars, civil unrest, government embargoes or regulations, internet infrastructure failures, cloud service outages, power grid failures, or strikes.
            </p>
          </section>

          {/* Section 21 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              21. Third-Party Services &amp; Infrastructure
            </h2>
            <p className="text-gray-700 leading-relaxed">
              The App integrates with and relies on select third-party infrastructure providers (such as Google Firebase, Groq AI, Cloudinary, and Netlify). Your use of features dependent on these services is subject to their respective terms and operating standards. Vyop does not control and is not liable for third-party service outages or data policies.
            </p>
          </section>

          {/* Section 22 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              22. Service Availability &amp; Modifications
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We continuously enhance and update the App. We reserve the right to add, modify, pause, or retire features or services at our sole discretion. We strive to notify users of substantial changes via in-app notices or release logs.
            </p>
          </section>

          {/* Section 23 */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              23. Account Suspension, Deletion &amp; Data Purge Timeline
            </h2>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-950">Account Deletion by You</h3>
              <p className="text-gray-700 leading-relaxed">
                You may terminate your account at any time through App Settings. When you initiate account deletion, your account credentials and cloud-synced database records are permanently purged from active servers within thirty (30) days, subject only to statutory tax retention records where required by applicable law. Local offline data remains on your physical device until you clear application storage or uninstall the App.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-950">Termination by Vyop</h3>
              <p className="text-gray-700 leading-relaxed">
                We reserve the right to immediately suspend, restrict, or terminate your account and revoke storefront access if:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
                <li>You violate any provision of these Terms or applicable laws</li>
                <li>We receive substantiated consumer fraud, copyright infringement, or food safety complaints against your store</li>
                <li>Required by law enforcement or judicial order</li>
                <li>Your account engages in abusive, defamatory, or malicious activities</li>
              </ul>
            </div>
          </section>

          {/* Section 24 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              24. Changes to Terms
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We reserve the right to revise these Terms periodically. For material changes, we will provide at least fifteen (15) days&apos; prior notice through an in-app banner or notification where practical. Continued use of the App following the effective date of revised Terms constitutes full acceptance.
            </p>
          </section>

          {/* Section 25 */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              25. Governing Law and Dispute Resolution
            </h2>
            <p className="text-gray-700 leading-relaxed">
              These Terms shall be governed by, interpreted, and construed exclusively in accordance with the substantive laws of India, without regard to conflict of law principles.
            </p>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-950">25.1 Informal Resolution</h3>
              <p className="text-gray-700 leading-relaxed">
                Prior to initiating formal legal proceedings, both parties agree to make a good-faith effort to resolve any dispute or grievance informally by contacting Vyop at{" "}
                <a href="mailto:support@vyop.in" className="text-[var(--brand-primary)] hover:underline font-medium">
                  support@vyop.in
                </a>{" "}
                or{" "}
                <a href="mailto:vyop4shop@gmail.com" className="text-[var(--brand-primary)] hover:underline font-medium">
                  vyop4shop@gmail.com
                </a>{" "}
                within thirty (30) days.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-950">25.2 Exclusive Jurisdiction</h3>
              <p className="text-gray-700 leading-relaxed">
                If informal resolution is unsuccessful within thirty (30) days, any legal action, dispute, or proceeding arising under or in connection with these Terms shall be subject to the exclusive jurisdiction of the competent courts situated in Jaipur, Rajasthan, India.
              </p>
            </div>
          </section>

          {/* Section 26 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              26. Severability &amp; Entire Agreement
            </h2>
            <p className="text-gray-700 leading-relaxed">
              If any provision of these Terms is deemed invalid or unenforceable by a court of competent jurisdiction, that provision shall be modified to the minimum extent necessary to make it valid, and the remaining provisions shall continue in full force and effect.
            </p>
            <p className="text-gray-700 leading-relaxed">
              These Terms, together with our{" "}
              <a href="/privacy" className="text-[var(--brand-primary)] hover:underline font-medium">
                Privacy Policy
              </a>{" "}
              and any applicable compliance acknowledgements, constitute the entire, integrated agreement between you and Vyop regarding the App and supersede all prior communications or understandings.
            </p>
          </section>

          {/* Section 27 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              27. Contact Us
            </h2>
            <p className="text-gray-700 leading-relaxed">
              If you have questions, feedback, or legal inquiries regarding these Terms of Service, please reach out to us at:
            </p>
            <div className="text-gray-700 space-y-1.5 bg-[#f3f0eb] p-4 rounded-lg">
              <p><strong>Entity:</strong> Vyop (A commercial digital software venture, Rajasthan, India)</p>
              <p>
                <strong>Support Email:</strong>{" "}
                <a href="mailto:support@vyop.in" className="text-[var(--brand-primary)] hover:underline font-medium">
                  support@vyop.in
                </a>
              </p>
              <p>
                <strong>Alternate Email:</strong>{" "}
                <a href="mailto:vyop4shop@gmail.com" className="text-[var(--brand-primary)] hover:underline font-medium">
                  vyop4shop@gmail.com
                </a>
              </p>
              <p>
                <strong>Website:</strong>{" "}
                <a href="https://vyop.in" className="text-blue-600 hover:underline" target="_blank" rel="noreferrer">
                  https://vyop.in
                </a>
              </p>
              <p>
                <strong>Online Store Service:</strong>{" "}
                <a href="https://vyop.shop" className="text-blue-600 hover:underline" target="_blank" rel="noreferrer">
                  https://vyop.shop
                </a>
              </p>
            </div>
          </section>

          {/* Section 28 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              28. Statutory Grievance Redressal Officer
            </h2>
            <p className="text-gray-700 leading-relaxed text-sm">
              In accordance with Rule 3(2) of the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, and the Consumer Protection (E-Commerce) Rules, 2020, the details of the designated Grievance Officer are:
            </p>
            <div className="text-gray-700 space-y-1.5 text-sm bg-gray-50 border border-gray-200 rounded-lg p-4">
              <p>• <strong>Designation:</strong> Grievance &amp; Nodal Officer, Vyop</p>
              <p>
                • <strong>Email:</strong>{" "}
                <a href="mailto:support@vyop.in" className="text-[var(--brand-primary)] hover:underline font-medium">
                  support@vyop.in
                </a>{" "}
                /{" "}
                <a href="mailto:vyop4shop@gmail.com" className="text-[var(--brand-primary)] hover:underline font-medium">
                  vyop4shop@gmail.com
                </a>
              </p>
              <p>• <strong>Place of Business / Address:</strong> Jaipur, Rajasthan - 302001, India (Digital Grievance Redressal via support@vyop.in / vyop4shop@gmail.com)</p>
              <p>• <strong>Turnaround Time:</strong> Grievances and legal notices are acknowledged within 48 hours and redressed within 30 days from receipt.</p>
            </div>
          </section>
        </div>
      </article>

      <Footer />
    </main>
  );
}
