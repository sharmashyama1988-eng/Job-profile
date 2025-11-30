import Bio from "@/components/job-profile/bio";
import ContactForm from "@/components/job-profile/contact-form";
import Header from "@/components/job-profile/header";
import Services from "@/components/job-profile/services";
import Skills from "@/components/job-profile/skills";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <Header />
        <Separator className="my-8 bg-border/50" />
        <main className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <Bio />
            <Skills />
          </div>
          <div className="space-y-8">
            <Services />
            <ContactForm />
          </div>
        </main>
      </div>
    </div>
  );
}