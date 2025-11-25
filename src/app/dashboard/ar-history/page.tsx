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
  },
  {
    name: "Marie Curie",
    title: "Física y Química",
    description: "Pionera en el campo de la radiactividad y primera mujer en ganar un Premio Nobel.",
    image: PlaceHolderImages.find(p => p.id === 'marie-curie'),
    arImage: PlaceHolderImages.find(p => p.id === 'marie-curie-ar'),
    bio: "Marie Curie fue una científica polaca y francesa que realizó investigaciones pioneras sobre la radiactividad. Fue la primera mujer en ganar un Premio Nobel, la primera persona y única mujer en ganarlo dos veces, y la única persona en ganar el Premio Nobel en dos campos científicos diferentes. Sus descubrimientos han tenido un impacto inmenso en la física y la medicina."
  },
  {
    name: "Frida Kahlo",
    title: "Pintora",
    description: "Artista mexicana icónica conocida por sus autorretratos intransigentes.",
    image: PlaceHolderImages.find(p => p.id === 'frida-kahlo'),
    arImage: PlaceHolderImages.find(p => p.id === 'frida-kahlo-ar'),
    bio: "Frida Kahlo fue una pintora mexicana que es celebrada por sus numerosos retratos, autorretratos y obras inspiradas en la naturaleza y los artefactos de México. Su arte exploró cuestiones de identidad, poscolonialismo, género, clase y raza en la sociedad mexicana. A menudo se la aclama como un ícono feminista por su representación inquebrantable de la experiencia femenina."
  },
  {
    name: "Simone de Beauvoir",
    title: "Filósofa y Escritora",
    description: "Figura clave en el feminismo existencialista y autora de 'El segundo sexo'.",
    image: PlaceHolderImages.find(p => p.id === 'simone-de-beauvoir'),
    arImage: PlaceHolderImages.find(p => p.id === 'simone-de-beauvoir-ar'),
    bio: "Simone de Beauvoir fue una escritora, intelectual, filósofa existencialista, activista política y teórica social francesa. Su obra de 1949 'El segundo sexo' es un texto fundamental del feminismo de la segunda ola, que detalla el tratamiento de la mujer a lo largo de la historia y a menudo se considera el punto de partida del feminismo contemporáneo."
  },
  {
    name: "Mary Wollstonecraft",
    title: "Escritora y Filósofa",
    description: "Considerada una de las fundadoras del pensamiento feminista.",
    image: PlaceHolderImages.find(p => p.id === 'mary-wollstonecraft'),
    arImage: PlaceHolderImages.find(p => p.id === 'mary-wollstonecraft-ar'),
    bio: "Mary Wollstonecraft fue una escritora, filósofa y defensora de los derechos de la mujer inglesa. En su libro de 1792 'Vindicación de los derechos de la mujer', argumenta que las mujeres no son naturalmente inferiores a los hombres, sino que solo parecen serlo debido a la falta de educación. Es una de las obras más tempranas de la filosofía feminista."
  },
  {
    name: "Jane Austen",
    title: "Novelista",
    description: "Aclamada novelista inglesa cuyas obras criticaban la sociedad de su tiempo.",
    image: PlaceHolderImages.find(p => p.id === 'jane-austen'),
    arImage: PlaceHolderImages.find(p => p.id === 'jane-austen-ar'),
    bio: "Jane Austen fue una novelista inglesa conocida principalmente por sus seis novelas principales, que interpretan, critican y comentan sobre la aristocracia terrateniente británica a finales del siglo XVIII. Las tramas de Austen a menudo exploran la dependencia de la mujer del matrimonio para asegurar una posición social y seguridad económica."
  },
  {
    name: "Sojourner Truth",
    title: "Abolicionista y Activista",
    description: "Escapó de la esclavitud para convertirse en una destacada defensora de la abolición y los derechos de la mujer.",
    image: PlaceHolderImages.find(p => p.id === 'sojourner-truth'),
    arImage: PlaceHolderImages.find(p => p.id === 'sojourner-truth-ar'),
    bio: "Sojourner Truth fue una abolicionista y activista por los derechos de la mujer estadounidense. Nació en la esclavitud pero escapó a la libertad en 1826. Es ampliamente conocida por su discurso sobre la igualdad racial, '¿Acaso no soy una mujer?', pronunciado en 1851 en la Convención de Mujeres de Ohio."
  },
  {
    name: "Harriet Tubman",
    title: "Abolicionista y Activista",
    description: "Conductora del Ferrocarril Subterráneo que guió a cientos a la libertad.",
    image: PlaceHolderImages.find(p => p.id === 'harriet-tubman'),
    arImage: PlaceHolderImages.find(p => p.id === 'harriet-tubman-ar'),
    bio: "Harriet Tubman fue una abolicionista y activista política estadounidense. Nacida en la esclavitud, Tubman escapó y posteriormente realizó unas trece misiones para rescatar a aproximadamente setenta personas esclavizadas, incluyendo familiares y amigos, utilizando la red de activistas antiesclavistas y casas seguras conocida como el Ferrocarril Subterráneo."
  },
  {
    name: "Katherine Johnson",
    title: "Matemática de la NASA",
    description: "Calculó trayectorias de vuelo para las primeras misiones espaciales de Estados Unidos.",
    image: PlaceHolderImages.find(p => p.id === 'katherine-johnson'),
    arImage: PlaceHolderImages.find(p => p.id === 'katherine-johnson-ar'),
    bio: "Katherine Johnson fue una matemática estadounidense cuyos cálculos de mecánica orbital como empleada de la NASA fueron fundamentales para el éxito de los primeros y posteriores vuelos espaciales tripulados de Estados Unidos. Su trabajo ayudó a enviar a los primeros astronautas a la órbita terrestre y a la Luna."
  },
  {
    name: "Grace Hopper",
    title: "Científica Informática",
    description: "Pionera en la programación de computadoras que desarrolló el primer compilador.",
    image: PlaceHolderImages.find(p => p.id === 'grace-hopper'),
    arImage: PlaceHolderImages.find(p => p.id === 'grace-hopper-ar'),
    bio: "Grace Hopper fue una científica informática estadounidense y contraalmirante de la Armada de los Estados Unidos. Fue una de las primeras programadoras de la computadora Harvard Mark I y fue pionera en la programación de computadoras que inventó uno de los primeros compiladores. Popularizó la idea de los lenguajes de programación independientes de la máquina, lo que condujo al desarrollo de COBOL."
  },
  {
    name: "Rachel Carson",
    title: "Bióloga Marina",
    description: "Su libro 'Primavera silenciosa' fue fundamental para el movimiento ecologista global.",
    image: PlaceHolderImages.find(p => p.id === 'rachel-carson'),
    arImage: PlaceHolderImages.find(p => p.id === 'rachel-carson-ar'),
    bio: "Rachel Carson fue una bióloga marina, escritora y conservacionista estadounidense. Su libro 'Primavera silenciosa' y otros escritos son acreditados con el avance del movimiento ecologista global. 'Primavera silenciosa' estimuló una inversión en la política ambiental pública, lo que llevó a la prohibición a nivel nacional de DDT y otros pesticidas."
  },
  {
    name: "Emmeline Pankhurst",
    title: "Sufragista",
    description: "Líder del movimiento sufragista británico que ayudó a las mujeres a obtener el derecho al voto.",
    image: PlaceHolderImages.find(p => p.id === 'emmeline-pankhurst'),
    arImage: PlaceHolderImages.find(p => p.id === 'emmeline-pankhurst-ar'),
    bio: "Emmeline Pankhurst fue una activista política británica y líder del movimiento sufragista británico que ayudó a las mujeres a obtener el derecho al voto. Su trabajo es reconocido como un elemento crucial para lograr el sufragio femenino en Gran Bretaña. Fundó la Unión Social y Política de las Mujeres (WSPU), conocida por su militancia."
  },
  {
    name: "Hipatia de Alejandría",
    title: "Filósofa y Matemática",
    description: "Una de las primeras mujeres matemáticas y una destacada pensadora de la antigüedad.",
    image: PlaceHolderImages.find(p => p.id === 'hypatia'),
    arImage: PlaceHolderImages.find(p => p.id === 'hypatia-ar'),
    bio: "Hipatia fue una filósofa neoplatónica, astrónoma y matemática helenística, que vivió en Alejandría, Egipto, entonces parte del Imperio Romano Oriental. Fue una pensadora destacada de su tiempo y una de las primeras mujeres matemáticas registradas. Enseñó filosofía y astronomía."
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
