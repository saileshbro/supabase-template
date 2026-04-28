import { Activity, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SITE_EMAIL } from "@/constants/site";
import { Check, Loader2, Mail, MessageSquare, User } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactForm = z.infer<typeof contactSchema>;

export default function Contact() {
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactForm) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("Contact form submitted:", data);
    setIsSuccess(true);
    reset();
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-32">
      <div className="max-w-3xl mx-auto px-8">
        <div className="text-center mb-12">
          <h1 className="font-heading text-5xl md:text-7xl text-foreground tracking-tight mb-4">
            Get in <span className="font-accent italic">Touch</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Have questions about IPO alerts? Want to report an issue? We'd love to hear from you.
          </p>
          <p className="text-muted-foreground text-sm mt-4">
            Email:{" "}
            <a
              className="text-foreground underline underline-offset-2 hover:opacity-90"
              href={`mailto:${SITE_EMAIL}`}
            >
              {SITE_EMAIL}
            </a>
          </p>
        </div>

        <Card className="border-border bg-muted/40 dark:bg-white/5">
          <CardHeader>
            <CardTitle className="font-heading text-2xl text-foreground flex items-center gap-2">
              <MessageSquare className="h-6 w-6" />
              Send us a message
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Activity mode={isSuccess ? "visible" : "hidden"} name="contact-success">
              <div className="flex flex-col items-center gap-4 py-12">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <Check className="h-8 w-8 text-emerald-400" />
                </div>
                <p className="text-foreground text-lg font-medium">Message sent successfully!</p>
                <p className="text-muted-foreground">We'll get back to you within 24 hours.</p>
                <Button
                  variant="outline"
                  onClick={() => setIsSuccess(false)}
                  className="bg-muted/50 border-border mt-4"
                >
                  Send another message
                </Button>
              </div>
            </Activity>
            <Activity mode={!isSuccess ? "visible" : "hidden"} name="contact-form">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-foreground/80">
                    Name
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                    <Input
                      id="name"
                      {...register("name")}
                      placeholder="Your name"
                      className="pl-10 bg-muted/50 dark:bg-white/5 border-border text-foreground placeholder:text-muted-foreground"
                    />
                  </div>
                  <Activity
                    mode={errors.name?.message ? "visible" : "hidden"}
                    name="contact-name-error"
                  >
                    <p className="text-red-400 text-sm">{errors.name?.message}</p>
                  </Activity>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground/80">
                    Email
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                    <Input
                      id="email"
                      type="email"
                      {...register("email")}
                      placeholder="your@email.com"
                      className="pl-10 bg-muted/50 dark:bg-white/5 border-border text-foreground placeholder:text-muted-foreground"
                    />
                  </div>
                  <Activity
                    mode={errors.email?.message ? "visible" : "hidden"}
                    name="contact-email-error"
                  >
                    <p className="text-red-400 text-sm">{errors.email?.message}</p>
                  </Activity>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-foreground/80">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    {...register("message")}
                    placeholder="Tell us how we can help..."
                    rows={5}
                    className="bg-muted/50 dark:bg-white/5 border-border text-foreground placeholder:text-muted-foreground resize-none"
                  />
                  <Activity
                    mode={errors.message?.message ? "visible" : "hidden"}
                    name="contact-message-error"
                  >
                    <p className="text-red-400 text-sm">{errors.message?.message}</p>
                  </Activity>
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground hover:opacity-90"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </Button>
              </form>
            </Activity>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
