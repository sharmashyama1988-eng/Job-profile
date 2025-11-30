'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Image from 'next/image';

import { enhanceHeadshot } from '@/ai/flows/enhanced-headshot-generation';
import { useToast } from '@/hooks/use-toast';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Wand2, Image as ImageIcon, Loader2, Download } from 'lucide-react';
import { Label } from '../ui/label';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

const headshotEnhancerSchema = z.object({
  image: z
    .custom<FileList>()
    .refine((files) => !!files && files.length > 0, "An image is required.")
    .refine((files) => !!files && files[0]?.size <= MAX_FILE_SIZE, `Max file size is 5MB.`)
    .refine(
      (files) => !!files && ACCEPTED_IMAGE_TYPES.includes(files[0]?.type),
      ".jpg, .jpeg, .png and .webp files are accepted."
    ),
  prompt: z.string().min(10, { message: "Prompt must be at least 10 characters long." }),
});

type HeadshotEnhancerFormValues = z.infer<typeof headshotEnhancerSchema>;

const fileToDataUri = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export default function HeadshotEnhancer() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const form = useForm<HeadshotEnhancerFormValues>({
    resolver: zodResolver(headshotEnhancerSchema),
    defaultValues: {
      prompt: "A professional linkedin profile picture, minimalist, digital art."
    },
  });

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setGeneratedImage(null);
      };
      reader.readAsDataURL(file);
    } else {
        setImagePreview(null);
    }
  };

  const onSubmit = async (data: HeadshotEnhancerFormValues) => {
    setIsGenerating(true);
    setGeneratedImage(null);

    try {
      const photoDataUri = await fileToDataUri(data.image[0]);
      const result = await enhanceHeadshot({
        photoDataUri,
        prompt: data.prompt,
      });
      setGeneratedImage(result.enhancedHeadshotDataUri);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Enhancement Failed",
        description: "Something went wrong. Please check the console for details and try again.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = 'enhanced-headshot.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };


  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <div className="flex items-center gap-4">
          <Wand2 className="w-8 h-8 text-accent" />
          <CardTitle className="font-headline">AI Headshot Enhancer</CardTitle>
        </div>
        <CardDescription>
          Upload a photo and describe your desired style to generate a unique, AI-enhanced headshot.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-6">
            <div className="relative aspect-square w-full bg-muted/50 rounded-md flex items-center justify-center overflow-hidden border-dashed border-2 border-border">
              {imagePreview ? (
                <Image src={imagePreview} alt="Image preview" fill style={{ objectFit: 'cover' }} />
              ) : (
                <div className="text-center text-muted-foreground p-4">
                  <ImageIcon className="mx-auto h-12 w-12" />
                  <p className="mt-2 text-sm">Upload an image to get started</p>
                </div>
              )}
            </div>

            <FormField
              control={form.control}
              name="image"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Headshot</FormLabel>
                  <FormControl>
                    <Input
                      type="file"
                      accept={ACCEPTED_IMAGE_TYPES.join(',')}
                      onChange={(e) => {
                        field.onChange(e.target.files);
                        handleImageChange(e);
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="prompt"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Enhancement Prompt</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., A professional linkedin profile picture, minimalist, digital art..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {isGenerating && (
                <div className="flex items-center justify-center flex-col gap-4 text-muted-foreground p-8 rounded-md bg-muted/50">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    <p>Enhancing your headshot... this may take a moment.</p>
                </div>
            )}
            
            {generatedImage && !isGenerating && (
              <div className="space-y-2">
                <Label>Generated Headshot</Label>
                <div className="relative aspect-square w-full bg-muted rounded-md flex items-center justify-center overflow-hidden border border-border">
                  <Image src={generatedImage} alt="Generated headshot" fill style={{ objectFit: 'cover' }} />
                </div>
              </div>
            )}

          </CardContent>
          <CardFooter className="flex flex-col sm:flex-row gap-2 pt-4">
            <Button type="submit" disabled={isGenerating} className="w-full sm:w-auto">
              {isGenerating ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
              ) : (
                <><Wand2 className="mr-2 h-4 w-4" /> Enhance Headshot</>
              )}
            </Button>
            {generatedImage && (
              <Button type="button" variant="outline" onClick={handleDownload} className="w-full sm:w-auto">
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
