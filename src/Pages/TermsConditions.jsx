import React, { useEffect } from "react";
import { motion } from "framer-motion";

const TermsConditions = () => {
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
            Terms & Conditions Page
          </h1>
          <p className="text-emerald-500 font-bold tracking-widest uppercase text-sm mb-8">
            Last Updated: February 2026
          </p>
          <p className="text-zinc-300 text-lg font-light leading-relaxed">
            Please read these Terms and Conditions carefully before using the Voyento Travel Private Limited website at voyentotechtravel.in. By accessing or using our website, you agree to be bound by these Terms.
          </p>
        </motion.div>

        {/* Content */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="space-y-12 text-zinc-300 font-light leading-relaxed">
          
          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-zinc-100 mb-4">1. Acceptance of Terms</h2>
            <p>By accessing and using this website, you accept and agree to be bound by these Terms and Conditions and our Privacy Policy. If you do not agree to these terms, please do not use our website.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-zinc-100 mb-4">2. About Voyento</h2>
            <p>Voyento Travel Private Limited is a travel technology company incorporated in India on 19th February 2026, with its registered office at C/o Kushal Singh Rana, Upper Kotla Kalan, Kotla Kalan, Una, Una(t), Himachal Pradesh, India – 174303. Our website is currently informational in nature, showcasing our products and services in development.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-zinc-100 mb-4">3. Use of Website</h2>
            <p>You agree to use this website only for lawful purposes and in a manner that does not infringe the rights of others or restrict their use of the website. You must not misuse our website by introducing viruses, trojans, or other malicious material. You must not attempt to gain unauthorized access to any part of our website or its underlying systems.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-zinc-100 mb-4">4. Intellectual Property</h2>
            <p>All content on this website - including text, graphics, logos, images, and software - is the property of Voyento Travel Private Limited and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works from any content on this site without our explicit written permission.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-zinc-100 mb-4">5. Early Access & Waitlist</h2>
            <p>If you register for early access or join our waitlist, you agree to receive relevant communications from us about our product developments, updates, and launch information. You may unsubscribe from these communications at any time.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-zinc-100 mb-4">6. Disclaimer of Warranties</h2>
            <p>This website is provided 'as is' without any warranties of any kind, either express or implied. We do not warrant that the website will be uninterrupted, error-free, or free of viruses or other harmful components. The information on this website is provided for general informational purposes only and may be subject to change without notice.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-zinc-100 mb-4">7. Limitation of Liability</h2>
            <p>To the maximum extent permitted by law, Voyento Travel Private Limited shall not be liable for any direct, indirect, incidental, special, or consequential damages arising from your use of, or inability to use, this website or its content.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-zinc-100 mb-4">8. Third-Party Content</h2>
            <p>Our website may contain links to third-party websites. These links are provided for convenience only. We do not endorse or take responsibility for the content or practices of any third-party websites.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-zinc-100 mb-4">9. Governing Law</h2>
            <p>These Terms and Conditions are governed by the laws of India. Any disputes arising from these terms or your use of this website shall be subject to the exclusive jurisdiction of the courts in Himachal Pradesh, India.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-zinc-100 mb-4">10. Changes to Terms</h2>
            <p>We reserve the right to update these Terms and Conditions at any time. Changes will be effective immediately upon posting to the website. Continued use of the website after any changes constitutes your acceptance of the new terms.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-zinc-100 mb-4">11. Contact</h2>
            <p>For any questions regarding these Terms and Conditions, please contact us at:<br/>
            <span className="text-emerald-400 font-medium">legal@voyentotechtravel.in</span></p>
          </section>

        </motion.div>
      </div>
    </div>
  );
};

export default TermsConditions;