import type { Metadata } from "next";
import Hero from "@/components/Hero";

export const metadata: Metadata = {
  title: "Terms & Conditions — MIRAI CLOUD IT SERVICES",
  description: "Terms and conditions for using the services provided by MIRAI CLOUD IT SERVICES.",
};

export default function TermsPage() {
  return (
    <>
      <Hero 
        eyebrow="Legal" 
        title="Terms &" 
        highlight="Conditions" 
        description="Last updated: April 26, 2026" 
        compact 
      />
      <section className="mirai-section">
        <div className="container">
          <div className="mx-auto" style={{ maxWidth: 860 }}>
            <div className="terms-content text-muted-mirai">
              <p>Welcome to MIRAI CLOUD IT SERVICES. These Terms and Conditions outline the rules and regulations for the use of MIRAI CLOUD IT SERVICES&apos;s Website, located at <a href="https://www.miraiclouditservices.com" className="text-primary">www.miraiclouditservices.com</a>.</p>
              
              <p>By accessing this website, we assume you accept these terms and conditions. Do not continue to use MIRAI CLOUD IT SERVICES if you do not agree to take all of the terms and conditions stated on this page.</p>

              <h2 className="text-white mt-5 mb-3 h4">1. Definitions</h2>
              <p>The following terminology applies to these Terms and Conditions, Privacy Statement and Disclaimer Notice and all Agreements: &quot;Client&quot;, &quot;You&quot; and &quot;Your&quot; refers to you, the person log on this website and compliant to the Company&apos;s terms and conditions. &quot;The Company&quot;, &quot;Ourselves&quot;, &quot;We&quot;, &quot;Our&quot; and &quot;Us&quot;, refers to our Company.</p>

              <h2 className="text-white mt-5 mb-3 h4">2. Cookies</h2>
              <p>We employ the use of cookies. By accessing MIRAI CLOUD IT SERVICES, you agreed to use cookies in agreement with the MIRAI CLOUD IT SERVICES&apos;s Privacy Policy.</p>

              <h2 className="text-white mt-5 mb-3 h4">3. License</h2>
              <p>Unless otherwise stated, MIRAI CLOUD IT SERVICES and/or its licensors own the intellectual property rights for all material on MIRAI CLOUD IT SERVICES. All intellectual property rights are reserved. You may access this from MIRAI CLOUD IT SERVICES for your own personal use subjected to restrictions set in these terms and conditions.</p>
              <p>You must not:</p>
              <ul className="ps-3 mb-4">
                <li>Republish material from MIRAI CLOUD IT SERVICES</li>
                <li>Sell, rent or sub-license material from MIRAI CLOUD IT SERVICES</li>
                <li>Reproduce, duplicate or copy material from MIRAI CLOUD IT SERVICES</li>
                <li>Redistribute content from MIRAI CLOUD IT SERVICES</li>
              </ul>

              <h2 className="text-white mt-5 mb-3 h4">4. User Comments</h2>
              <p>Parts of this website offer an opportunity for users to post and exchange opinions and information in certain areas of the website. MIRAI CLOUD IT SERVICES does not filter, edit, publish or review Comments prior to their presence on the website. Comments do not reflect the views and opinions of MIRAI CLOUD IT SERVICES, its agents and/or affiliates.</p>

              <h2 className="text-white mt-5 mb-3 h4">5. Hyperlinking to our Content</h2>
              <p>The following organizations may link to our Website without prior written approval:</p>
              <ul className="ps-3 mb-4">
                <li>Government agencies;</li>
                <li>Search engines;</li>
                <li>News organizations;</li>
                <li>Online directory distributors may link to our Website in the same manner as they hyperlink to the Websites of other listed businesses.</li>
              </ul>

              <h2 className="text-white mt-5 mb-3 h4">6. iFrames</h2>
              <p>Without prior approval and written permission, you may not create frames around our Webpages that alter in any way the visual presentation or appearance of our Website.</p>

              <h2 className="text-white mt-5 mb-3 h4">7. Content Liability</h2>
              <p>We shall not be hold responsible for any content that appears on your Website. You agree to protect and defend us against all claims that is rising on your Website.</p>

              <h2 className="text-white mt-5 mb-3 h4">8. Your Privacy</h2>
              <p>Please read our <a href="/privacy" className="text-primary">Privacy Policy</a>.</p>

              <h2 className="text-white mt-5 mb-3 h4">9. Reservation of Rights</h2>
              <p>We reserve the right to request that you remove all links or any particular link to our Website. You approve to immediately remove all links to our Website upon request.</p>

              <h2 className="text-white mt-5 mb-3 h4">10. Removal of links from our website</h2>
              <p>If you find any link on our Website that is offensive for any reason, you are free to contact and inform us any moment. We will consider requests to remove links but we are not obligated to or so or to respond to you directly.</p>

              <h2 className="text-white mt-5 mb-3 h4">11. Disclaimer</h2>
              <p>To the maximum extent permitted by applicable law, we exclude all representations, warranties and conditions relating to our website and the use of this website.</p>

              <h2 className="text-white mt-5 mb-3 h4">12. Contact Information</h2>
              <p>If you have any queries regarding any of our terms, please contact us:</p>
              <ul className="ps-3">
                <li>By email: <a href="mailto:info@miraiclouditservices.com" className="text-primary">info@miraiclouditservices.com</a></li>
                <li>By phone: <a href="tel:+919100218218" className="text-primary">+91 91002 18218</a></li>
                <li>Address: 08, NH 65, Widia Colony, Miyapur, Hyderabad, Telangana 500049</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
