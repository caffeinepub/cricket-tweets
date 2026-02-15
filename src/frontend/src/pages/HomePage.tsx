import { Link } from '@tanstack/react-router';
import { Trophy, Users, BookOpen, Mail, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function HomePage() {
  const features = [
    {
      icon: Users,
      title: 'Cricketers Gallery',
      description: 'Explore a curated collection of legendary international cricketers from different eras.',
      link: '/gallery',
    },
    {
      icon: BookOpen,
      title: 'Historic Records',
      description: 'Discover the most remarkable achievements and records in cricket history.',
      link: '/records',
    },
    {
      icon: Mail,
      title: 'Get in Touch',
      description: 'Have questions or suggestions? Reach out to us directly via email.',
      link: '/contact',
    },
  ];

  return (
    <div className="container py-12 md:py-20">
      <section className="text-center space-y-6 mb-16">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <Trophy className="h-20 w-20 text-primary" />
            <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />
          </div>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          Welcome to{' '}
          <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Cricket Tweets
          </span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Your ultimate destination for celebrating cricket legends and exploring the greatest records in the sport's
          rich history.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link to="/gallery">
            <Button size="lg" className="group">
              Explore Gallery
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Link to="/records">
            <Button size="lg" variant="outline">
              View Records
            </Button>
          </Link>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Link key={feature.title} to={feature.link}>
              <Card className="h-full hover:shadow-lg transition-all hover:border-primary/50 cursor-pointer group">
                <CardHeader>
                  <div className="mb-4 inline-flex p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="group-hover:text-primary transition-colors">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center text-sm font-medium text-primary group-hover:translate-x-1 transition-transform">
                    Learn more
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
