import { LayoutSection } from "@/components/LayoutSection";

export default function TermsOfServicePage() {
    return (
        <LayoutSection className="py-24">
            <div className="max-w-3xl mx-auto space-y-8 prose dark:prose-invert">
                <h1>Terms of Use</h1>
                <p className="lead">Last updated: {new Date().toLocaleDateString()}</p>

                <p>
                    Please read these Terms of Use ("Terms", "Terms of Use") carefully before using the NewsBite website operated by NewsBite ("us", "we", or "our").
                </p>

                <h2>1. Acceptance of Terms</h2>
                <p>
                    Your access to and use of the Service is conditioned on your acceptance of and compliance with these Terms. These Terms apply to all visitors, users, and others who access or use the Service.
                </p>

                <h2>2. Intellectual Property</h2>
                <p>
                    The Service and its original content, features, and functionality are and will remain the exclusive property of NewsBite and its licensors.
                </p>

                <h2>3. Links To Other Web Sites</h2>
                <p>
                    Our Service may contain links to third-party web sites or services that are not owned or controlled by NewsBite. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party web sites or services.
                </p>

                <h2>4. Termination</h2>
                <p>
                    We may terminate or suspend access to our Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
                </p>
            </div>
        </LayoutSection>
    );
}
