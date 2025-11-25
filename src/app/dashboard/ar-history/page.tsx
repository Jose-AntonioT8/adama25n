import { ArHistoryCard } from "@/components/ar-history-card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const women = [
  {
    name: "Hedy Lamarr",
    title: "Inventora y Actriz",
    description: "Pionera en la tecnología que sentó las bases para el Wi-Fi, GPS y Bluetooth.",
    image: PlaceHolderImages.find(p => p.id === 'hedy-lamarr'),
    arImage: PlaceHolderImages.find(p => p.id === 'hedy-lamarr-ar'),
    bio: "Más allá de su fama como estrella de cine de la Edad de Oro de Hollywood, Hedy Lamarr fue una inventora brillante. Durante la Segunda Guerra Mundial, desarrolló un sistema de guía por radio para torpedos que utilizaba 'salto de frecuencia', una tecnología que es la base de las comunicaciones inalámbricas modernas que usamos todos los días."
  },
  {
    name: "Rosalind Franklin",
    title: "Química y Cristalógrafa",
    description: "Su trabajo fue fundamental para comprender la estructura del ADN.",
    image: PlaceHolderImages.find(p => p.id === 'rosalind-franklin'),
    arImage: PlaceHolderImages.find(p => p.id === 'rosalind-franklin-ar'),
    bio: "Rosalind Franklin fue una científica excepcional cuyo trabajo en difracción de rayos X produjo la famosa 'Fotografía 51'. Esta imagen fue una prueba crucial que reveló la estructura de doble hélice del ADN. Aunque su contribución no fue plenamente reconocida en vida, su legado es fundamental para la genética moderna."
  },
  {
    name: "Ada Lovelace",
    title: "Matemática y Escritora",
    description: "Reconocida como la primera programadora de computadoras del mundo.",
    image: PlaceHolderImages.find(p => p.id === 'ada-lovelace'),
    arImage: PlaceHolderImages.find(p => p.id === 'ada-lovelace-ar'),
    bio: "Hija del poeta Lord Byron, Ada Lovelace fue una matemática visionaria. En el siglo XIX, trabajó en la Máquina Analítica de Charles Babbage y escribió lo que se considera el primer algoritmo destinado a ser procesado por una máquina. Previó que las computadoras podrían hacer mucho más que simples cálculos, incluyendo crear música y arte."
  }
];

export default function ArHistoryPage() {
  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {women.map((woman) => (
        <ArHistoryCard key={woman.name} woman={woman} />
      ))}
    </div>
  );
}
