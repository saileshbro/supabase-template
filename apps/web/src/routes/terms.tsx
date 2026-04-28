import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SITE_EMAIL } from "@/constants/site";

export default function Terms() {
  return (
    <div className="min-h-screen bg-background text-foreground py-32">
      <div className="max-w-3xl mx-auto px-8">
        <h1 className="font-heading text-5xl md:text-7xl text-foreground tracking-tight mb-8">
          Terms of <span className="font-accent italic">Service</span>
        </h1>

        <div className="space-y-8 text-muted-foreground">
          <Card className="border-border bg-muted/40 dark:bg-white/5">
            <CardHeader>
              <CardTitle className="font-heading text-xl text-foreground">
                Acceptance of Terms
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                By accessing or using My App, you agree to be bound by these Terms of Service.
                If you do not agree to these terms, please do not use our service.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border bg-muted/40 dark:bg-white/5">
            <CardHeader>
              <CardTitle className="font-heading text-xl text-foreground">
                Description of Service
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                My App provides free email notifications for this service. Our
                service aggregates publicly available information and delivers it to subscribers.
              </p>
              <p>
                We make reasonable efforts to ensure the accuracy of information provided, but we
                cannot guarantee that all data is current or error-free.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border bg-muted/40 dark:bg-white/5">
            <CardHeader>
              <CardTitle className="font-heading text-xl text-foreground">
                User Responsibilities
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>By using our service, you agree to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Provide accurate information when subscribing</li>
                <li>Use the service for personal, non-commercial purposes</li>
                <li>Not misuse or attempt to exploit our service</li>
                <li>Comply with all applicable laws and regulations</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-border bg-muted/40 dark:bg-white/5">
            <CardHeader>
              <CardTitle className="font-heading text-xl text-foreground">Disclaimer</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                My App is provided "as is" without warranties of any kind. We do not guarantee
                that the service will be uninterrupted or error-free.
              </p>
              <p>
                The information provided through our service is for informational purposes only and
                should not be considered as financial advice. Always do your own research before
                making investment decisions.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border bg-muted/40 dark:bg-white/5">
            <CardHeader>
              <CardTitle className="font-heading text-xl text-foreground">
                Limitation of Liability
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                To the fullest extent permitted by law, My App shall not be liable for any
                indirect, incidental, special, consequential, or punitive damages resulting from
                your use of or inability to use the service.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border bg-muted/40 dark:bg-white/5">
            <CardHeader>
              <CardTitle className="font-heading text-xl text-foreground">
                Changes to Terms
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                We reserve the right to modify these terms at any time. Changes will be effective
                upon posting on this page. Your continued use of the service after changes
                constitutes acceptance of the modified terms.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border bg-muted/40 dark:bg-white/5">
            <CardHeader>
              <CardTitle className="font-heading text-xl text-foreground">Contact</CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                Questions about these Terms? Contact us at{" "}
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
