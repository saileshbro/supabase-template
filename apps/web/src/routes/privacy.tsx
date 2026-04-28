import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SITE_EMAIL } from "@/constants/site";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background text-foreground py-32">
      <div className="max-w-3xl mx-auto px-8">
        <h1 className="font-heading text-5xl md:text-7xl text-foreground tracking-tight mb-8">
          Privacy <span className="font-accent italic">Policy</span>
        </h1>

        <div className="space-y-8 text-muted-foreground">
          <Card className="border-border bg-muted/40 dark:bg-white/5">
            <CardHeader>
              <CardTitle className="font-heading text-xl text-foreground">
                Information We Collect
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                We collect information you provide directly to us, including your email address,
                when you subscribe to our IPO notification service.
              </p>
              <p>
                We also collect certain technical information automatically when you use our
                service, including your IP address, browser type, and usage data.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border bg-muted/40 dark:bg-white/5">
            <CardHeader>
              <CardTitle className="font-heading text-xl text-foreground">
                How We Use Your Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>We use the information we collect to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Send you IPO alerts and notifications</li>
                <li>Improve our service and user experience</li>
                <li>Respond to your questions and requests</li>
                <li>Send you service-related communications</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-border bg-muted/40 dark:bg-white/5">
            <CardHeader>
              <CardTitle className="font-heading text-xl text-foreground">Data Sharing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                We never sell your personal information. We may share your information with service
                providers who assist us in operating our service, such as email delivery services.
              </p>
              <p>
                We may also disclose your information if required by law or to protect our rights.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border bg-muted/40 dark:bg-white/5">
            <CardHeader>
              <CardTitle className="font-heading text-xl text-foreground">Data Security</CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                We implement appropriate technical and organizational measures to protect your
                personal information against unauthorized access, alteration, disclosure, or
                destruction.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border bg-muted/40 dark:bg-white/5">
            <CardHeader>
              <CardTitle className="font-heading text-xl text-foreground">Your Rights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>You have the right to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Access your personal information</li>
                <li>Correct inaccurate information</li>
                <li>Request deletion of your information</li>
                <li>Unsubscribe from our service at any time</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-border bg-muted/40 dark:bg-white/5">
            <CardHeader>
              <CardTitle className="font-heading text-xl text-foreground">Contact Us</CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                If you have any questions about this Privacy Policy, please contact us at{" "}
                <a
                  className="text-foreground underline underline-offset-2"
                  href={`mailto:${SITE_EMAIL}`}
                >
                  {SITE_EMAIL}
                </a>
                .
              </p>
            </CardContent>
          </Card>

          <p className="text-sm text-muted-foreground">Last updated: March 2026</p>
        </div>
      </div>
    </div>
  );
}
