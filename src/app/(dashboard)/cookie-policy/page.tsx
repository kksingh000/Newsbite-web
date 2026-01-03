import { LayoutSection } from "@/components/LayoutSection";

export default function CookiePolicyPage() {
    return (
        <LayoutSection className="py-24">
            <div className="max-w-3xl mx-auto space-y-8 prose dark:prose-invert">
                <h1>Cookie Policy</h1>
                <p className="lead">Last updated: {new Date().toLocaleDateString()}</p>

                <p>
                    This Cookie Policy explains what cookies are and how we use them. You should read this policy so you can understand what type of cookies we use, the information we collect using cookies and how that information is used.
                </p>

                <h2>What are cookies?</h2>
                <p>
                    Cookies are files with small amount of data which may include an anonymous unique identifier. Cookies are sent to your browser from a website and stored on your device.
                </p>

                <h2>How do we use cookies?</h2>
                <p>
                    We use cookies for the following purposes:
                </p>
                <ul>
                    <li>To enable certain functions of the Service.</li>
                    <li>To provide analytics.</li>
                    <li>To store your preferences.</li>
                </ul>

                <h2>Your choices regarding cookies</h2>
                <p>
                    If you'd like to delete cookies or instruct your web browser to delete or refuse cookies, please visit the help pages of your web browser.
                </p>
            </div>
        </LayoutSection>
    );
}
