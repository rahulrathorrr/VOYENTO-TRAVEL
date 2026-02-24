import React, { useEffect } from "react";
import { motion } from "framer-motion";

const PrivacyPolicy = () => {
  // Auto-scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="bg-zinc-950 text-zinc-100 font-sans min-h-screen pt-32 pb-20 px-4 md:px-12">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="mb-16 border-b border-zinc-800 pb-8">
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 text-zinc-100">
            Privacy Policy Page
          </h1>
          <p className="text-emerald-500 font-bold tracking-widest uppercase text-sm mb-8">
            Last Updated: February 2026
          </p>
          <p className="text-zinc-300 text-lg font-light leading-relaxed">
            This Privacy Policy describes how Voyento Travel Private Limited ('Voyento', 'we', 'our', or 'us') collects, uses, and protects your personal information when you visit our website at voyentotechtravel.in or interact with our platform and services.
          </p>
        </motion.div>

        {/* Content */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="space-y-12 text-zinc-300 font-light leading-relaxed">
          
          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-zinc-100 mb-4">1. Information We Collect</h2>
            <div className="space-y-4">
              <p><span className="font-medium text-zinc-200">a) Information You Provide:</span><br/>When you sign up for early access, fill out contact forms, or otherwise interact with our website, we may collect personal information including your name, email address, and any preferences or information you voluntarily share with us.</p>
              <p><span className="font-medium text-zinc-200">b) Information Collected Automatically:</span><br/>When you visit our website, we may automatically collect technical information such as your IP address, browser type, device information, pages viewed, and the time and date of your visit. This is collected through standard web analytics tools.</p>
              <p><span className="font-medium text-zinc-200">c) Cookies:</span><br/>We use cookies and similar tracking technologies to enhance your experience on our website, understand how visitors use our site, and improve our services. You can control cookie settings through your browser preferences.</p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-zinc-100 mb-4">2. How We Use Your Information</h2>
            <p>We use the information we collect to: respond to your inquiries and communications; provide you with early access updates, newsletters, and product information (where you have opted in); improve and develop our platform and services; analyze website usage and performance; and comply with legal obligations.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-zinc-100 mb-4">3. Sharing of Information</h2>
            <p>We do not sell, rent, or trade your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website and platform, subject to strict confidentiality obligations. We may disclose your information when required by law or to protect our legal rights.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-zinc-100 mb-4">4. Data Security</h2>
            <p>We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-zinc-100 mb-4">5. Your Rights</h2>
            <p>You have the right to access, correct, or delete your personal information that we hold. You may also withdraw your consent to our use of your data at any time. To exercise these rights, please contact us at privacy@voyentotechtravel.in.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-zinc-100 mb-4">6. Data Retention</h2>
            <p>We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy, or as required by law. When your information is no longer needed, we will securely delete or anonymize it.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-zinc-100 mb-4">7. Third-Party Links</h2>
            <p>Our website may contain links to third-party websites. We are not responsible for the privacy practices of those sites and encourage you to review their privacy policies before sharing any personal information.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-zinc-100 mb-4">8. Children's Privacy</h2>
            <p>Our services are not directed at individuals under the age of 18. We do not knowingly collect personal information from minors. If you believe we have inadvertently collected information from a minor, please contact us immediately.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-zinc-100 mb-4">9. Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting the updated policy on this page with a revised 'Last Updated' date.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-zinc-100 mb-4">10. Contact</h2>
            <p>For privacy-related queries, please contact:<br/>
            <span className="text-emerald-400 font-medium">privacy@voyentotechtravel.in</span><br/><br/>
            Voyento Travel Private Limited:<br/>
            C/o Kushal Singh Rana, Upper Kotla Kalan, Kotla Kalan, Una, Una(t), Himachal Pradesh, India – 174303</p>
          </section>

        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;