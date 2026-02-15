import { Mail, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ContactPage() {
  const email = 'trnahuja@gmail.com';

  return (
    <div className="container py-12">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8 space-y-2 text-center">
          <div className="flex justify-center mb-4">
            <div className="p-4 rounded-full bg-primary/10">
              <Mail className="h-10 w-10 text-primary" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold">Get in Touch</h1>
          <p className="text-muted-foreground text-lg">
            Have questions, suggestions, or feedback? We'd love to hear from you!
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Contact Us via Email</CardTitle>
            <CardDescription>
              Click the button below to open your email client and send us a message directly.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-4 rounded-lg bg-muted">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-muted-foreground" />
                <span className="font-medium">{email}</span>
              </div>
            </div>

            <a href={`mailto:${email}`} className="block">
              <Button size="lg" className="w-full group">
                <Send className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                Write to Us
              </Button>
            </a>

            <div className="text-sm text-muted-foreground text-center">
              <p>This will open your default email application.</p>
              <p className="mt-1">You can also copy the email address above to use in your preferred email client.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
