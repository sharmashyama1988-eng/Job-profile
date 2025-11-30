import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ListTree, Brush, CodeXml, Briefcase } from 'lucide-react';

const skills = [
  { name: 'HTML', icon: <CodeXml className="w-5 h-5" /> },
  { name: 'CSS', icon: <CodeXml className="w-5 h-5" /> },
  { name: 'JavaScript', icon: <CodeXml className="w-5 h-5" /> },
  { name: 'Adobe Photoshop', icon: <Brush className="w-5 h-5" /> },
  { name: 'MS Office', icon: <Briefcase className="w-5 h-5" /> },
];

export default function Skills() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-4">
        <ListTree className="w-8 h-8 text-primary" />
        <CardTitle className="font-headline">Technical Skills</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <Badge key={skill.name} variant="secondary" className="text-base font-medium py-2 px-4 flex items-center gap-2 rounded-md">
              {skill.icon}
              <span>{skill.name}</span>
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
