import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, Camera, ClipboardCheck } from "lucide-react";

const features = [
  {
    title: "Punto Violeta",
    description: "Chatbot de IA para obtener información segura y anónima sobre cómo actuar ante la violencia.",
    href: "/dashboard/chatbot",
    icon: <Bot className="h-8 w-8 text-primary" />,
  },
  {
    title: "Historia en Femenino",
    description: "Descubre las contribuciones de mujeres silenciadas en la historia a través de realidad aumentada.",
    href: "/dashboard/ar-history",
    icon: <Camera className="h-8 w-8 text-primary" />,
  },
  {
    title: "Test de Micromachismos",
    description: "Evalúa tu capacidad para identificar micromachismos en situaciones cotidianas y aprende sobre su impacto.",
    href: "/dashboard/quiz",
    icon: <ClipboardCheck className="h-8 w-8 text-primary" />,
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Bienvenida a ADAMA
        </h1>
        <p className="text-muted-foreground">
          Tu centro de recursos para el empoderamiento y la educación.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Card key={feature.href} className="flex flex-col justify-between transition-transform hover:scale-[1.02] hover:shadow-lg dark:hover:shadow-primary/10">
            <CardHeader className="flex flex-row items-start gap-4">
              {feature.icon}
              <div className="space-y-1">
                <CardTitle className="font-headline">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </div>
            </CardHeader>
            <CardFooter>
              <Button asChild variant="outline" className="group w-full">
                <Link href={feature.href}>
                  Iniciar
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
