// Premium data for Mafrim website

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  size: string;
  temp: string;
  image: string;
  bgColor: string;
  textColor: string;
  highlights: string[];
  toppingsSuggested: string[];
}

export interface Ingredient {
  id: string;
  name: string;
  scientificName: string;
  description: string;
  benefit: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  location: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "copo-500",
    name: "Açaí no Copo",
    tagline: "O ritual perfeito do frescor",
    description: "Cremoso na medida exata, batido fresco e servido geladíssimo. Nosso copo de 500ml é montado em camadas perfeitamente distribuídas para que cada colherada seja uma experiência completa de sabor e energia.",
    size: "500ml",
    temp: "-4°C Ideal",
    image: "/src/assets/images/mafrim_hero_acai_1782358138713.jpg",
    bgColor: "bg-mafrim-lightgreen",
    textColor: "text-mafrim-green",
    highlights: ["100% Orgânico", "Zero Cristais de Gelo", "Energia Prolongada"],
    toppingsSuggested: ["Banana fatiada", "Granola artesanal", "Leite em pó premium", "Morango fresco", "Mel silvestre"]
  },
  {
    id: "garrafa-smoothie",
    name: "Açaí na Garrafa",
    tagline: "Sua dose de energia em movimento",
    description: "Praticidade aliada à pureza. Nosso açaí líquido premium é envasado com tecnologia de ponta que preserva todo o sabor, frescor e os antioxidantes naturais da fruta amazônica. Perfeito para consumir pré ou pós-treino.",
    size: "400ml",
    temp: "2°C Gelado",
    image: "/src/assets/images/mafrim_bottle_acai_1782358153770.jpg",
    bgColor: "bg-mafrim-lightpurple",
    textColor: "text-mafrim-purple",
    highlights: ["Pronto para consumo", "Rico em Antioxidantes", "Sem adição de conservantes"],
    toppingsSuggested: ["Beba bem gelado", "Agite antes de beber", "Conserve refrigerado"]
  }
];

export const INGREDIENTS: Ingredient[] = [
  {
    id: "acai",
    name: "Açaí Nativo",
    scientificName: "Euterpe oleracea",
    description: "Colhido de forma 100% sustentável no coração da floresta amazônica. Nosso açaí é despolpado e ultracongelado em poucas horas, garantindo a retenção máxima de nutrientes, sabor terroso autêntico e aquela coloração roxa profunda inconfundível.",
    benefit: "Rico em antioxidantes, gorduras boas e ômega-9.",
    image: "/src/assets/images/mafrim_ingredients_acai_1782358167879.jpg" // Note: we have one single composite photo of ingredients, so we can use it or crop/style beautifully
  },
  {
    id: "banana",
    name: "Banana Ouro",
    scientificName: "Musa acuminata",
    description: "Selecionada a dedo em fazendas parceiras que respeitam o ciclo natural da fruta. Adicionada à nossa receita de forma milimétrica para proporcionar o dulçor natural exato e uma cremosidade incrivelmente aveludada, sem mascarar a fruta principal.",
    benefit: "Fonte rica de potássio, fibras e energia imediata.",
    image: "/src/assets/images/mafrim_ingredients_acai_1782358167879.jpg"
  },
  {
    id: "guarana",
    name: "Guaraná Natural",
    scientificName: "Paullinia cupana",
    description: "O verdadeiro extrato orgânico das sementes de guaraná brasileiro coroando nossa fórmula. Uma dose de energia limpa de liberação gradual que estimula o foco físico e mental, ideal para enfrentar a rotina moderna com vitalidade.",
    benefit: "Termogênico natural que estimula a energia e clareza mental.",
    image: "/src/assets/images/mafrim_ingredients_acai_1782358167879.jpg"
  }
];

export const LIFESTYLE_GALLERY = [
  {
    id: "l1",
    tag: "PRAIA",
    title: "Sabor solar",
    desc: "A combinação perfeita com a brisa do mar e os pés na areia.",
    image: "/src/assets/images/mafrim_lifestyle_beach_1782358181681.jpg"
  },
  {
    id: "l2",
    tag: "MOVIMENTO",
    title: "Pós-treino essencial",
    desc: "Recuperação muscular e reposição energética de forma 100% natural.",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop" // Beautiful lifestyle fitness post-workout image
  },
  {
    id: "l3",
    tag: "ROTINA",
    title: "Pausa urbana",
    desc: "Um refúgio de bem-estar em meio ao ritmo acelerado da cidade.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop" // Premium lifestyle urban moments
  }
];
