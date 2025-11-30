import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const profileImage = PlaceHolderImages.find(p => p.id === 'amit-kumar-profile');

export default function Header() {
  if (!profileImage) {
    return null;
  }
  return (
    <header className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
      <Image
        src={profileImage.imageUrl}
        alt="Amit Kumar"
        width={128}
        height={128}
        className="rounded-full border-4 border-primary shadow-lg"
        data-ai-hint={profileImage.imageHint}
        priority
      />
      <div>
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Amit Kumar</h1>
        <p className="mt-2 text-xl text-muted-foreground font-headline">Creative Web Developer & Designer</p>
      </div>
    </header>
  );
}
