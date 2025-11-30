import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User } from 'lucide-react';

export default function Bio() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-4">
        <User className="w-8 h-8 text-primary" />
        <CardTitle className="font-headline">About Me</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-base text-card-foreground/90 leading-relaxed">
          I am a passionate and results-driven web developer with a strong foundation in front-end technologies. My expertise lies in crafting responsive, user-friendly, and visually appealing websites using <strong className="font-semibold text-primary">HTML</strong>, <strong className="font-semibold text-primary">CSS</strong>, and <strong className="font-semibold text-primary">JavaScript</strong>. I thrive on solving complex problems and continuously learning new technologies to deliver high-quality digital experiences.
        </p>
      </CardContent>
    </Card>
  );
}
