import { LayoutSection } from "@/components/LayoutSection";

export default function PrivacyPolicyPage() {
    return (
        <LayoutSection className="py-24">
            <div className="max-w-3xl mx-auto space-y-8 prose dark:prose-invert">
                <h1>Privacy Policy</h1>
                <p className="lead">Last updated: {new Date().toLocaleDateString()}</p>

                <p>
                    At NewsBite, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website or use our services.
                </p>

                <h2>1. Information We Collect</h2>
                <p>
                    We may collect personal information that you voluntarily provide to us when you subscribe to our newsletter, contact us for support, or participate in surveys. This may include your name, email address, and other contact details.
                </p>

                <h2>2. How We Use Your Information</h2>
                <ul>
                    <li>To provide and maintain our Service.</li>
                    <li>To notify you about changes to our Service.</li>
                    <li>To allow you to participate in interactive features when you choose to do so.</li>
                    <li>To provide customer support.</li>
                </ul>

                <h2>3. Data Security</h2>
                <p>
                    The security of your data is important to us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
                </p>

                <h2>4. Contact Us</h2>
                <p>
                    If you have any questions about this Privacy Policy, please contact us at <a href="mailto:newsbiteteam@gmail.com">newsbiteteam@gmail.com</a>.
                </p>
            </div>
        </LayoutSection>
    );
}
