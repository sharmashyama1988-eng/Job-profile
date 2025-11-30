import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';

export default function Services() {
  return (
    <Card className="bg-gradient-to-br from-primary via-primary to-accent text-primary-foreground shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-4">
            <Globe className="w-8 h-8" />
            <CardTitle className="font-headline text-2xl">Custom Domain Services</CardTitle>
        </div>
        <CardDescription className="text-primary-foreground/80 pt-2">
          Need a professional online presence? I can help you set up a custom domain and build a stunning website that reflects your brand.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>From domain registration to website deployment, I offer end-to-end solutions to get you online quickly and efficiently.</p>
      </CardContent>
      <CardFooter>
        <Button variant="secondary" className="w-full font-bold">Get a Free Quote</Button>
      </CardFooter>
    </Card>
  );
}
