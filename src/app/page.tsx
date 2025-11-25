import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background"></div>
        <div className="absolute bottom-0 left-[-20%] right-0 top-[-10%] h-[500px] w-[500px] rounded-full bg-gradient-to-br from-accent/10 to-transparent opacity-50 blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-20%] top-0 h-[500px] w-[500px] rounded-full bg-gradient-to-tl from-primary/10 to-transparent opacity-50 blur-3xl"></div>
      </div>
      <main className="z-10 flex flex-col items-center justify-center space-y-8 text-center">
        <div className="flex flex-col items-center space-y-4">
          <h1 className="font-headline text-6xl font-bold tracking-tight text-foreground md:text-8xl">
            ADAMA
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground md:text-xl">
            Un espacio seguro para la información, el aprendizaje y el empoderamiento femenino.
          </p>
        </div>
        <Button asChild size="lg" className="group animate-pulse">
          <Link href="/dashboard">
            Entrar
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
        <p className="text-xs text-muted-foreground">
          Información anónima, segura y verificada.
        </p>
      </main>
    </div>
  );
}
