import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: {
    absolute: "Privacy Policy | Vyop",
  },
  description:
    "Read the Vyop Privacy Policy covering AES-256-GCM end-to-end encryption, device-side billing data protection, voice transcription, DPDP compliance, and user rights.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPolicy() {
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
              Vyop — Privacy Policy
            </h1>
            <p className="text-sm font-medium text-gray-500">
              Last updated: December 25, 2026
            </p>
          </div>

          <div className="h-px bg-gray-200 w-full" />

          {/* Section 1 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              1. Introduction
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Vyop (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) operates the Vyop mobile and web application (the &quot;App&quot;). The App is designed to help shopkeepers and small retailers manage inventory, billing, customer records, online storefronts, and business analytics — including voice-based billing.
            </p>
            <p className="text-gray-700 leading-relaxed">
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use the App or visit <a href="https://vyop.in" className="text-[var(--brand-primary)] hover:underline">vyop.in</a> or <a href="https://vyop.shop" className="text-[var(--brand-primary)] hover:underline">vyop.shop</a>. By creating an account or using the App, you <strong>consent</strong> to the collection and use of your information in accordance with this Privacy Policy.
            </p>
            <p className="text-gray-700 leading-relaxed font-medium">
              If you do not agree with this policy, please discontinue use of the App immediately.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              2. Data Security — End-to-End Encryption
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We take your privacy extremely seriously. Your business data is protected by <strong>AES-256-GCM End-to-End Encryption</strong>. This means:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
              <li>
                Your data is <strong>encrypted directly on your device</strong> using AES-256-GCM before it is ever transmitted to our servers
              </li>
              <li>
                <strong>Vyop has zero access</strong> to your unencrypted business data — we cannot read, share, or analyze your inventory or customer records
              </li>
              <li>
                <strong>Encryption keys are derived client-side on your device from your separate Sync Password (set in Sync Data) using PBKDF2 (100,000 iterations)</strong> — your Sync Password is never stored in plaintext. An encrypted recovery copy (escrow) tied to your authenticated account allows seamless restoration across devices when you sign in.
              </li>
              <li>
                When restoring your account on a replacement device, <strong>signing into your account and entering your Sync Password (or using encrypted account recovery) restores your key locally to decrypt your cloud backup</strong>
              </li>
              <li>
                The App is completely free of malware, spyware, and backdoor access
              </li>
            </ul>
            <div className="bg-amber-50/70 p-4 border-l-4 border-[var(--brand-primary)] rounded-r-md my-4">
              <p className="text-sm text-gray-800 leading-relaxed">
                <strong>Important exception — Voice Feature:</strong> When you use the voice billing feature, your voice input is temporarily transmitted to a third-party AI transcription service (Groq) to convert speech to text. This voice data is transmitted over a secure TLS connection and is <strong>not covered by the device-side E2E encryption model</strong> described above. Raw audio is not stored after transcription. See Section 8 for full details.
              </p>
            </div>
            <div className="bg-red-50 p-4 border-l-4 border-red-500 rounded-r-md mt-6">
              <h3 className="text-red-800 font-bold mb-2 flex items-center gap-2">
                <span>⚠️</span> Local-First Architecture &amp; Cloud Sync
              </h3>
              <p className="text-sm text-red-700 leading-relaxed mb-3">
                Vyop operates with a Local-First architecture designed for maximum reliability:
              </p>
              <ul className="list-disc list-inside text-sm text-red-700 space-y-1.5 ml-2">
                <li>
                  <strong>Offline Operations:</strong> Bills and store operations work smoothly offline. Records reside safely on your local device.
                </li>
                <li>
                  <strong>Encrypted Cloud Sync:</strong> When connected to the internet and enabled in Sync Data, synchronized records are backed up to our cloud database in encrypted format. Signing into your account on a replacement device and entering your Sync Password (or using encrypted account recovery) restores your key and synced records.
                </li>
                <li>
                  <strong>Unsynced Data Notice:</strong> If a device is lost, damaged, or uninstalled before local offline records have been synced to the cloud, those unsynced local records cannot be recovered. Regular local data exports (Excel / PDF / JSON) are always supported and unrestricted.
                </li>
              </ul>
            </div>
          </section>

          {/* Section 3 */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              3. Information We Collect
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Because of our encryption model, we only have access to a limited subset of your data. Here is a clear breakdown:
            </p>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-950">
                a) Account Information — Visible to Vyop
              </h3>
              <div className="overflow-x-auto border border-gray-200 rounded-lg">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-[#f3f0eb]">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-1/3">
                        Data
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Why We Collect It
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200 text-sm">
                    <tr>
                      <td className="px-4 py-3 font-medium text-gray-900">Name</td>
                      <td className="px-4 py-3 text-gray-700">Account identification</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-gray-900">Phone number</td>
                      <td className="px-4 py-3 text-gray-700">
                        Authentication, account recovery, onboarding assistance, customer support, and service/compliance contact (via phone call, SMS, or WhatsApp)
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-gray-900">Email address (optional)</td>
                      <td className="px-4 py-3 text-gray-700">Account recovery and support</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-gray-900">Shop or business name</td>
                      <td className="px-4 py-3 text-gray-700">Account setup</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-gray-900">Business address</td>
                      <td className="px-4 py-3 text-gray-700">Account setup</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-gray-900">Business Tax ID / GSTIN / VAT ID (optional)</td>
                      <td className="px-4 py-3 text-gray-700">
                        To render statutory tax invoices and filing exports (commercial tax ID only — no personal government IDs)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-950">
                b) Business Data — End-to-End Encrypted, Invisible to Vyop
              </h3>
              <div className="overflow-x-auto border border-gray-200 rounded-lg">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-[#f3f0eb]">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-1/3">
                        Data
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        How It&apos;s Stored
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200 text-sm">
                    <tr>
                      <td className="px-4 py-3 font-medium text-gray-900">Inventory records and product details</td>
                      <td className="px-4 py-3 text-gray-700">AES-256-GCM encrypted on device; only ciphertext reaches our servers</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-gray-900">Customer information</td>
                      <td className="px-4 py-3 text-gray-700">AES-256-GCM encrypted on device</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-gray-900">Billing and transaction history</td>
                      <td className="px-4 py-3 text-gray-700">AES-256-GCM encrypted on device</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-gray-900">Staff and marketer records</td>
                      <td className="px-4 py-3 text-gray-700">AES-256-GCM encrypted on device</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="bg-[#f3f0eb] p-4 border-l-4 border-[var(--brand-primary)] rounded-r-md">
                <p className="text-sm text-gray-800">
                  We only store the encrypted ciphertext of your business data. We cannot view, access, decode, or share the actual content.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-950">
                c) Customer Contact Information &amp; Public Store Links (DPDP Governance)
              </h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1.5 ml-2">
                <li>Customer phone numbers, names, and addresses entered during billing or public catalog ordering</li>
                <li>Used exclusively for generating digital invoices, sending order status updates, and fulfilling customer orders</li>
                <li>Stored as secure data for merchant store management</li>
              </ul>

              <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl space-y-2 mt-3">
                <h4 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                  <span>⚖️</span> Digital Personal Data Protection (DPDP) Roles &amp; Implementation
                </h4>
                <p className="text-xs text-gray-700 leading-relaxed">
                  Vyop complies with the Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025 as they come into force across phased implementation schedules:
                </p>
                <ul className="list-disc list-inside text-xs text-gray-700 space-y-1 ml-2">
                  <li>
                    <strong>Vyop as Data Fiduciary:</strong> For Merchant Account Information (name, mobile number, email, business name, credentials), Vyop acts as the Data Fiduciary to authenticate logins and render Services.
                  </li>
                  <li>
                    <strong>Merchant as Data Fiduciary:</strong> When end-customers place orders via a merchant&apos;s shared digital store link or QR code, the Merchant acts as the <em>Data Fiduciary</em> for customer personal details (Name, Mobile Number, Delivery Address).
                  </li>
                  <li>
                    <strong>Vyop as Data Processor:</strong> For all customer records held in the merchant&apos;s business ledger, Vyop operates strictly as the technical software platform (<em>Data Processor</em>) providing encrypted storage without profiling or advertising use.
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-950">
                d) Voice Input Data — Temporarily Processed, Not Stored
              </h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1.5 ml-2">
                <li>Voice commands are temporarily sent to Groq for speech-to-text transcription</li>
                <li>The transcription text is used only to process your billing command</li>
                <li>Raw audio is discarded after transcription and is not stored by Vyop or Groq</li>
                <li>See Section 8 for full details</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-950">
                e) Usage and Device Information — Collected Automatically
              </h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1.5 ml-2">
                <li>Device type and operating system</li>
                <li>App usage patterns and session data</li>
                <li>Crash logs and performance diagnostics</li>
              </ul>
              <p className="text-gray-600 text-sm mt-2 ml-2">
                This is collected via Firebase Analytics and crash reporting to improve App stability. This data is not linked to your business records.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-950">
                f) Tax Identification &amp; Statutory Filing Data
              </h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1.5 ml-2">
                <li>
                  Business tax identification numbers (such as GSTIN or VAT ID) entered voluntarily by you are used exclusively to format compliant commercial invoices (Bill of Supply, Tax Invoice) and generate periodic filing exports (GSTR-1, GSTR-3B, Form CMP-08).
                </li>
                <li>
                  Vyop does <strong>NOT</strong> transmit, report, or automatically file your tax records with any government or tax authority (such as the GST Portal, CBIC, or foreign revenue departments).
                </li>
                <li>
                  Tax data and turnover numbers are stored locally and encrypted in your cloud backup. They are <strong>never sold, shared with data brokers, or used for behavioral advertising</strong>.
                </li>
                <li>
                  <strong>Statutory Continuity &amp; Anti-Tamper Metadata (GST &amp; Non-GST Accounts):</strong> To preserve mandatory sequential invoice numbering under GST law, if you configure a GST registration (Regular, Composition, or GSTIN) on a Free plan, Vyop stores minimal non-PII statutory metadata in your server account record — specifically your Financial Year highest invoice sequence counter, immutable GST invoice audit summaries (bill number, totals, tax, edit/delete action), and local storage wipe counts. For Non-GST Free accounts, normal daily bills and business records remain local on your device; however, to prevent tampering or fraud, Vyop logs lightweight, immutable audit summaries to the server when a saved record is edited, deleted, permanently deleted, or when local app/browser data is wiped.
                </li>
                <li>
                  <strong>Start Fresh Reset Log:</strong> If an eligible non-GST account uses the one-time 7-day Start Fresh reset in Settings, Vyop stamps the reset timestamp and aggregate item/bill counts in our server audit trail to enforce the one-reset policy.
                </li>
                <li>
                  You retain complete control to generate, download, or delete your tax export files at any time.
                </li>
              </ul>
            </div>
          </section>

          {/* Section 4 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              4. How We Use Your Information
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Because your business data is encrypted, we only use your <strong>Account Information</strong> and <strong>Device Information</strong> for these purposes:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2 mb-4">
              <li>To create and manage your account and authentication (including enforcing one account per registered email and phone number)</li>
              <li>To improve App performance, security, and user experience</li>
              <li>To provide customer support and onboarding assistance</li>
              <li>
                <strong>Direct Merchant Communications:</strong> To contact you via your registered phone number (phone call, SMS, or WhatsApp) or email regarding account setup help, technical support, subscription/billing queries, compliance verification, fraud-prevention checks, and important service or security updates
              </li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              The App uses your <strong>encrypted Business Data</strong> solely to:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
              <li>Store your records securely in the cloud (as encrypted ciphertext)</li>
              <li>Enable you to access, bill, and manage your data locally on your device</li>
              <li>Enable you to share bills or reminders via SMS or WhatsApp from your device</li>
            </ul>
            <div className="bg-[#f3f0eb] p-4 border-l-4 border-[var(--brand-primary)] rounded-r-md mt-6">
              <p className="text-sm font-semibold text-gray-900">
                We do not use your data for advertising. We do not sell your data to any third party — ever. We physically cannot analyze your business data due to end-to-end encryption.
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              5. Permissions We Request
            </h2>
            <p className="text-gray-700 leading-relaxed">
              The App may request the following device permissions:
            </p>
            <div className="overflow-x-auto border border-gray-200 rounded-lg">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-[#f3f0eb]">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-44">
                      Permission
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Reason
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200 text-sm">
                  <tr>
                    <td className="px-4 py-3 font-semibold text-gray-900">Microphone</td>
                    <td className="px-4 py-3 text-gray-700">Voice-based billing and command input — core feature of the App</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-gray-900">Camera</td>
                    <td className="px-4 py-3 text-gray-700">Scanning barcodes or capturing product images for inventory</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-gray-900">Storage / Files</td>
                    <td className="px-4 py-3 text-gray-700">Saving exported invoices and reports to your device</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-gray-900">Internet</td>
                    <td className="px-4 py-3 text-gray-700">Syncing encrypted data to the cloud and receiving updates</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-gray-900">Phone State</td>
                    <td className="px-4 py-3 text-gray-700">Pre-filling your business phone number during onboarding</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              All permissions are requested only when the relevant feature is accessed. You may revoke any permission at any time from your device settings; doing so may limit the corresponding feature.
            </p>
          </section>

          {/* Section 6 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              6. Cloud Data Storage
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Encrypted business data that has been synchronized is stored using <strong>Google Firebase</strong> services, which provide:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
              <li>
                <strong>Encryption in transit:</strong> All data is transmitted using TLS 1.2 / TLS 1.3
              </li>
              <li>
                <strong>Encryption at rest:</strong> Firebase provides AES-256 server-side encryption as an additional layer on top of our client-side AES-256-GCM encryption
              </li>
              <li>
                <strong>Authentication-based access controls:</strong> Data is accessible only through your authenticated account
              </li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              Data is stored on secure servers operated by Google, which may be located in multiple geographic regions.
            </p>
          </section>

          {/* Section 7 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              7. Data Sharing &amp; Government Cooperation
            </h2>
            <p className="text-gray-700 leading-relaxed font-medium">
              We do <strong>not</strong> sell, rent, or trade your personal or business data to third parties for advertising or commercial monetization.
            </p>
            <p className="text-gray-700 leading-relaxed">
              We may share information strictly in the following situations:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
              <li>
                With essential service providers (Google Firebase, Groq for voice transcription, Cloudinary for product images) strictly for App functionality
              </li>
              <li>
                <strong>Government and Law Enforcement Agencies:</strong> Under the Information Technology Act, 2000 and the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, Vyop will fully cooperate with law enforcement, judicial bodies, tax authorities, and legal agencies upon receipt of a lawful order, subpoena, or court mandate
              </li>
              <li>
                To investigate, prevent, or take action regarding suspected financial fraud, counterfeit trade, GST evasion, or illegal commercial activities
              </li>
              <li>
                To protect the rights, safety, property, and security of Vyop, our users, or the public
              </li>
            </ul>

            <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl space-y-2 mt-4">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <span>📜</span> Immutable Compliance Audit Trail
              </h3>
              <p className="text-xs text-gray-700 leading-relaxed">
                When merchants complete the Merchant Compliance Acknowledgement form, a timestamped, tamper-proof compliance log (containing User ID, Email, Timestamp, and Accepted Version) is recorded in an immutable Firestore audit collection. This record cannot be edited or deleted by users and serves as verifiable legal evidence of merchant agreement to platform compliance standards.
              </p>
            </div>

            <p className="text-gray-600 leading-relaxed text-sm mt-3">
              All third-party service providers are bound by strict confidentiality obligations and are not permitted to use your data for any purpose other than providing their contracted service to Vyop.
            </p>
          </section>

          {/* Section 8 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              8. Voice Data, AI Transcription &amp; Cross-Border Processing
            </h2>
            <p className="text-gray-700 leading-relaxed">
              When you use the voice billing feature:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
              <li>
                Your voice input is sent over a <strong>secure TLS connection</strong> to Groq&apos;s transcription API infrastructure located in the United States
              </li>
              <li>
                The resulting text transcription is used solely to identify your billing command (e.g., &quot;add 5 kg sugar at ₹50&quot;)
              </li>
              <li>
                <strong>Raw audio is not stored</strong> by Vyop or Groq after transcription is complete
              </li>
              <li>No voice data is used to train AI models by Vyop</li>
              <li>
                This voice transmission falls outside the device-side E2E encryption model because the audio must be readable by the transcription service to function
              </li>
            </ul>
            <div className="bg-[#f3f0eb] p-4 border-l-4 border-[var(--brand-primary)] rounded-r-md mt-4 space-y-2">
              <p className="text-sm font-semibold text-gray-900">
                Cross-Border Data Transmission Disclosure
              </p>
              <p className="text-xs text-gray-700 leading-relaxed">
                To perform high-speed speech-to-text inference, transient voice streams are processed securely through Groq Cloud servers situated in the United States. No permanent audio files are stored internationally. If you prefer not to transmit voice data for cloud processing, you can use standard manual text or barcode billing, which operates entirely within your local device and client-side encryption.
              </p>
            </div>
          </section>

          {/* Section 9 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              9. Data Retention
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We retain your data only while your account is active.
            </p>
            <p className="text-gray-700 leading-relaxed">
              If you delete your account:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
              <li>
                All cloud-stored data will be <strong>permanently and irrecoverably deleted</strong>
              </li>
              <li>
                Data removal will be completed within <strong>30 days</strong> of your deletion request
              </li>
              <li>Locally stored data on your device is deleted immediately upon App uninstallation</li>
            </ul>
          </section>

          {/* Section 10 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              10. Your Rights and Choices
            </h2>
            <p className="text-gray-700 leading-relaxed">You have the right to:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
              <li><strong>Access</strong> your personal or business data</li>
              <li><strong>Update or correct</strong> your information</li>
              <li><strong>Export</strong> your data in a portable format</li>
              <li><strong>Delete</strong> your account and all associated cloud data</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-2">
              You can exercise all of these rights directly from <strong>App Settings</strong> or by emailing{" "}
              <a href="mailto:support@vyop.in" className="text-[var(--brand-primary)] font-medium hover:underline">
                support@vyop.in
              </a>{" "}
              or{" "}
              <a href="mailto:vyop4shop@gmail.com" className="text-[var(--brand-primary)] font-medium hover:underline">
                vyop4shop@gmail.com
              </a>.
            </p>
          </section>

          {/* Section 11 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              11. Data Deletion Instructions
            </h2>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-950">
                  Option 1: In-App Deletion (Recommended)
                </h3>
                <ol className="list-decimal list-inside text-gray-700 space-y-1.5 ml-2 mt-2">
                  <li>Open the Vyop App and log into your account</li>
                  <li>Go to <strong>Settings → Delete Account</strong></li>
                  <li>Confirm your choice</li>
                  <li>Your account and all cloud-stored data will be immediately and permanently deleted</li>
                </ol>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-950">
                  Option 2: Email Request
                </h3>
                <ol className="list-decimal list-inside text-gray-700 space-y-1.5 ml-2 mt-2">
                  <li>
                    Email{" "}
                    <a href="mailto:support@vyop.in" className="text-[var(--brand-primary)] font-semibold hover:underline">
                      support@vyop.in
                    </a>{" "}
                    (or{" "}
                    <a href="mailto:vyop4shop@gmail.com" className="text-[var(--brand-primary)] font-semibold hover:underline">
                      vyop4shop@gmail.com
                    </a>
                    ) from your registered email address
                  </li>
                  <li>Subject line: <strong>&quot;Account Deletion Request&quot;</strong></li>
                  <li>We will confirm and complete deletion within <strong>30 days</strong></li>
                </ol>
              </div>
            </div>
          </section>

          {/* Section 12 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              12. Google Play Data Safety Disclosure
            </h2>
            <p className="text-gray-700 leading-relaxed">
              In compliance with Google Play&apos;s Data Safety requirements:
            </p>
            <div className="overflow-x-auto border border-gray-200 rounded-lg">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-[#f3f0eb]">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Data Type
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Collected
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Shared w/ 3rd Party
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Encrypted in Transit
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      User Can Delete
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200 text-sm">
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Name</td>
                    <td className="px-4 py-3 text-center">✅</td>
                    <td className="px-4 py-3 text-center">❌</td>
                    <td className="px-4 py-3 text-center">✅</td>
                    <td className="px-4 py-3 text-center">✅</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Phone number</td>
                    <td className="px-4 py-3 text-center">✅</td>
                    <td className="px-4 py-3 text-center">❌</td>
                    <td className="px-4 py-3 text-center">✅</td>
                    <td className="px-4 py-3 text-center">✅</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Email address</td>
                    <td className="px-4 py-3 text-center">Optional</td>
                    <td className="px-4 py-3 text-center">❌</td>
                    <td className="px-4 py-3 text-center">✅</td>
                    <td className="px-4 py-3 text-center">✅</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Business tax ID (GSTIN / VAT ID)</td>
                    <td className="px-4 py-3 text-center">Optional</td>
                    <td className="px-4 py-3 text-center">❌</td>
                    <td className="px-4 py-3 text-center">✅</td>
                    <td className="px-4 py-3 text-center">✅</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Business records</td>
                    <td className="px-4 py-3 text-center text-gray-700">✅ (encrypted)</td>
                    <td className="px-4 py-3 text-center">❌</td>
                    <td className="px-4 py-3 text-center">✅</td>
                    <td className="px-4 py-3 text-center">✅</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Customer records</td>
                    <td className="px-4 py-3 text-center text-gray-700">✅ (encrypted)</td>
                    <td className="px-4 py-3 text-center">❌</td>
                    <td className="px-4 py-3 text-center">✅</td>
                    <td className="px-4 py-3 text-center">✅</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Voice input</td>
                    <td className="px-4 py-3 text-center text-gray-700">Temporary</td>
                    <td className="px-4 py-3 text-center text-gray-700">✅ (Groq)</td>
                    <td className="px-4 py-3 text-center">✅</td>
                    <td className="px-4 py-3 text-center text-gray-500">N/A</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Device &amp; usage data</td>
                    <td className="px-4 py-3 text-center">✅</td>
                    <td className="px-4 py-3 text-center">❌</td>
                    <td className="px-4 py-3 text-center">✅</td>
                    <td className="px-4 py-3 text-center">❌</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="bg-green-50 p-4 border-l-4 border-green-600 rounded-r-md mt-4 space-y-2 text-sm text-green-900">
              <p>✅ No data is used for advertising.</p>
              <p>
                ✅ No sensitive personal data (financial/banking credentials, card details, or personal government IDs such as Aadhaar, PAN, Passport, or Driving License) is collected. Only optional business tax registration identifiers (such as GSTIN or VAT ID) may be voluntarily entered by merchants solely to format statutory tax invoices and filing exports.
              </p>
              <p>✅ Business data is end-to-end encrypted — Vyop cannot access the plaintext content.</p>
            </div>
          </section>

          {/* Section 13 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              13. Protection of Children &amp; Age Eligibility
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Vyop is a commercial business management and point-of-sale platform intended solely for use by business owners, shopkeepers, and authorized staff who are at least 18 years of age (or the legal age of majority in their jurisdiction). The App is not directed to, marketed to, or intended for children or minors under 18 years of age (or under 13 in the United States under COPPA, or under 16 in the European Economic Area under GDPR).
            </p>
            <p className="text-gray-700 leading-relaxed">
              In compliance with India&apos;s Digital Personal Data Protection Act (DPDP Act, 2023) and prevailing 2026 enforcement rules, the US Children&apos;s Online Privacy Protection Act (COPPA), and the EU General Data Protection Regulation (GDPR), we do not knowingly collect, process, or solicit personal data from children or minors, nor do we engage in behavioral monitoring, tracking, or targeted advertising directed at children. If you believe a minor under 18 has provided us with personal data or registered an account without authorization, please contact our Statutory Grievance Redressal Officer immediately at{" "}
              <a href="mailto:support@vyop.in" className="text-[var(--brand-primary)] font-medium hover:underline">
                support@vyop.in
              </a>{" "}
              or{" "}
              <a href="mailto:vyop4shop@gmail.com" className="text-[var(--brand-primary)] font-medium hover:underline">
                vyop4shop@gmail.com
              </a>
              , and we will promptly verify, delete such information, and terminate the associated account.
            </p>
          </section>

          {/* Section 14 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              14. Third-Party Services
            </h2>
            <div className="overflow-x-auto border border-gray-200 rounded-lg">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-[#f3f0eb]">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-1/4">
                      Service
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-1/2">
                      Purpose
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-1/4">
                      Privacy Policy
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200 text-sm">
                  <tr>
                    <td className="px-4 py-3 font-semibold text-gray-900">Google Firebase</td>
                    <td className="px-4 py-3 text-gray-700">Auth, cloud storage, analytics, crash reporting</td>
                    <td className="px-4 py-3 text-blue-600 hover:underline">
                      <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">
                        View Policy
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-gray-900">Groq AI</td>
                    <td className="px-4 py-3 text-gray-700">Voice transcription (temporary, not stored)</td>
                    <td className="px-4 py-3 text-blue-600 hover:underline">
                      <a href="https://groq.com/privacy" target="_blank" rel="noreferrer">
                        View Policy
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-gray-900">Cloudinary</td>
                    <td className="px-4 py-3 text-gray-700">Product image storage</td>
                    <td className="px-4 py-3 text-blue-600 hover:underline">
                      <a href="https://cloudinary.com/privacy" target="_blank" rel="noreferrer">
                        View Policy
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              These services process data according to their own privacy policies. Vyop is not responsible for their practices.
            </p>
          </section>

          {/* Section 15 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              15. Security Practices
            </h2>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
              <li>No malware, spyware, or unauthorized data collection</li>
              <li>No background data harvesting or advertising trackers</li>
              <li>Role-based access controls (Admin, Marketer) within the App</li>
              <li>Firebase Security Rules enforce database-level access control</li>
              <li>Regular security audits of the codebase</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-4">
              To report a security vulnerability, email{" "}
              <a href="mailto:support@vyop.in" className="text-[var(--brand-primary)] font-semibold hover:underline">
                support@vyop.in
              </a>{" "}
              or{" "}
              <a href="mailto:vyop4shop@gmail.com" className="text-[var(--brand-primary)] font-semibold hover:underline">
                vyop4shop@gmail.com
              </a>
              .
            </p>
          </section>

          {/* Section 16 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              16. Changes to This Privacy Policy
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We may update this policy from time to time. Changes will be posted with an updated &quot;Last updated&quot; date. We will notify users of significant changes via in-app notification where possible. Continued use of the App after changes constitutes acceptance.
            </p>
          </section>

          {/* Section 17 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              17. Contact Us
            </h2>
            <div className="text-gray-700 space-y-1.5 bg-[#f3f0eb] p-4 rounded-lg">
              <p>
                <strong>Support Email:</strong>{" "}
                <a href="mailto:support@vyop.in" className="text-[var(--brand-primary)] font-medium hover:underline">
                  support@vyop.in
                </a>
              </p>
              <p>
                <strong>Alternate Email:</strong>{" "}
                <a href="mailto:vyop4shop@gmail.com" className="text-[var(--brand-primary)] font-medium hover:underline">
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
                <strong>Web App &amp; Storefronts:</strong>{" "}
                <a href="https://vyop.shop" className="text-blue-600 hover:underline" target="_blank" rel="noreferrer">
                  https://vyop.shop
                </a>
              </p>
            </div>
          </section>

          {/* Section 18 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-950 border-b border-gray-200 pb-2">
              18. Statutory Grievance Redressal Officer
            </h2>
            <p className="text-gray-700 leading-relaxed text-sm">
              In accordance with Rule 3(2) of the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, and the Consumer Protection (E-Commerce) Rules, 2020, the details of the designated Grievance Officer are:
            </p>
            <div className="text-gray-700 space-y-1.5 text-sm bg-gray-50 border border-gray-200 rounded-lg p-4">
              <p>• <strong>Designation:</strong> Grievance &amp; Nodal Officer, Vyop</p>
              <p>
                • <strong>Email:</strong>{" "}
                <a href="mailto:support@vyop.in" className="text-[var(--brand-primary)] font-medium hover:underline">
                  support@vyop.in
                </a>{" "}
                /{" "}
                <a href="mailto:vyop4shop@gmail.com" className="text-[var(--brand-primary)] font-medium hover:underline">
                  vyop4shop@gmail.com
                </a>
              </p>
              <p>• <strong>Place of Business / Address:</strong> Jaipur, Rajasthan - 302001, India (Digital Grievance Redressal via support@vyop.in / vyop4shop@gmail.com)</p>
              <p>• <strong>Turnaround Time:</strong> Grievances are acknowledged within 48 hours and resolved within 30 days from receipt.</p>
            </div>
          </section>
        </div>
      </article>

      <Footer />
    </main>
  );
}
