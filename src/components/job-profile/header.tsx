import Image from 'next/image';

const profileImage = {
  imageUrl: "https://images.unsplash.com/photo-1594744806422-7217c2a79253?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHx5b3VuZyUyMGluZGlhbiUyMG1hbnxlbnwwfHx8fDE3MjE5MzI4MjZ8MA&ixlib=rb-4.0.3&q=80&w=1080",
  imageHint: "young man"
};

export default function Header() {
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
