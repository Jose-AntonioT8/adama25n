"use client";

import Image from "next/image";
import type { ImagePlaceholder } from "@/lib/placeholder-images";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Camera } from "lucide-react";

type Woman = {
  name: string;
  title: string;
  description: string;
  image?: ImagePlaceholder;
  arImage?: ImagePlaceholder;
  bio: string;
};

interface ArHistoryCardProps {
  woman: Woman;
}

export function ArHistoryCard({ woman }: ArHistoryCardProps) {
  return (
    <Dialog>
      <Card className="flex flex-col overflow-hidden transition-shadow hover:shadow-xl">
        {woman.image && (
          <div className="relative h-48 w-full">
            <Image
              src={woman.image.imageUrl}
              alt={woman.name}
              fill
              className="object-cover"
              data-ai-hint={woman.image.imageHint}
            />
          </div>
        )}
        <CardHeader>
          <CardTitle className="font-headline">{woman.name}</CardTitle>
          <CardDescription>{woman.title}</CardDescription>
        </CardHeader>
        <CardFooter className="mt-auto">
          <DialogTrigger asChild>
            <Button className="group w-full" variant="secondary">
              <Camera className="mr-2 h-4 w-4" />
              Ver Contribución
            </Button>
          </DialogTrigger>
        </CardFooter>
      </Card>
      
      <DialogContent className="max-w-3xl p-0">
        <div className="relative h-[400px] w-full">
          {woman.arImage && (
            <Image
              src={woman.arImage.imageUrl}
              alt={`AR background for ${woman.name}`}
              fill
              className="object-cover"
              data-ai-hint={woman.arImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute bottom-0 left-0 p-6">
            <DialogHeader>
              <DialogTitle className="font-headline text-3xl text-white">{woman.name}</DialogTitle>
              <DialogDescription className="text-lg text-slate-300">{woman.title}</DialogDescription>
            </DialogHeader>
          </div>
        </div>
        <div className="p-6">
          <p className="text-muted-foreground">{woman.bio}</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
