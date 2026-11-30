export interface Shade {
  name: string
  color: string
  image: string
  description: string
}

export interface Benefit {
  icon: string
  label: string
}

export interface Product {
  id: string
  name: string
  tagline: string
  price: number
  shades: Shade[]
  benefits: Benefit[]
}

export const products: Product[] = [
  {
    id: "frostbite",
    name: "Frostbite",
    tagline: "Clear + icy white shimmer",
    price: 250,
    shades: [
      {
        name: "Frostbite",
        color: "#F0E8F5",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/frostbite-1W7HTxndfIvlKX3mzZohzcmBiqrQ7y.png",
        description: "A crystal-clear gloss with icy white shimmer and cool frosty tones. Luminous, glassy finish with subtle sparkle.",
      },
    ],
    benefits: [
      { icon: "droplets", label: "Ultra-Hydrating" },
      { icon: "sparkles", label: "Glossy Finish" },
      { icon: "feather", label: "Weightless" },
      { icon: "heart", label: "Non-Sticky" },
    ],
  },
  {
    id: "dark-espresso",
    name: "Dark Espresso",
    tagline: "Deep moody brown",
    price: 250,
    shades: [
      {
        name: "Dark Espresso",
        color: "#4A3728",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/gianna%20bianchi%20_%20gianna%20allister%20_%20the%20maddest%20obsession%20_%20made%20series%20by%20danielle%20lori-0FbD8WKyycbVq0nZCC4png0upIyVO8.jpg",
        description: "A rich espresso brown that's moody and luxe. Perfect for an editorial, sophisticated moment.",
      },
    ],
    benefits: [
      { icon: "droplets", label: "Ultra-Hydrating" },
      { icon: "sparkles", label: "Glossy Finish" },
      { icon: "clock", label: "Long-Lasting" },
      { icon: "heart", label: "Non-Sticky" },
    ],
  },
  {
    id: "honeyed-nude",
    name: "Honeyed Nude",
    tagline: "Warm honey nude",
    price: 250,
    shades: [
      {
        name: "Honeyed Nude",
        color: "#C9A88F",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-HTs4Kwrce3qftILuoPz3OLSwWpNbg4.png",
        description: "A warm honey nude with golden undertones. Effortlessly chic and universally flattering.",
      },
    ],
    benefits: [
      { icon: "droplets", label: "Ultra-Hydrating" },
      { icon: "sparkles", label: "Glossy Finish" },
      { icon: "feather", label: "Weightless" },
      { icon: "heart", label: "Non-Sticky" },
    ],
  },
  {
    id: "red-flag",
    name: "Red Flag",
    tagline: "Deep true red",
    price: 250,
    shades: [
      {
        name: "Red Flag",
        color: "#C41E3A",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/red%20flag-wKwo7XPFuSKN8PQT5Al8FMxoBAIfyb.png",
        description: "A true red that demands attention. Classic, bold, and impossibly glossy.",
      },
    ],
    benefits: [
      { icon: "droplets", label: "Ultra-Hydrating" },
      { icon: "sparkles", label: "Glossy Finish" },
      { icon: "clock", label: "Long-Lasting" },
      { icon: "heart", label: "Non-Sticky" },
    ],
  },
  {
    id: "love-blush",
    name: "Love Blush",
    tagline: "Soft blush pink",
    price: 250,
    shades: [
      {
        name: "Love Blush",
        color: "#F4A8C1",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/love%20blush-m3YQGceEgGHitwYwcPQ9VataMbmZYs.png",
        description: "A soft blush pink that's playful and feminine. Sweet, dewy, and totally crushable.",
      },
    ],
    benefits: [
      { icon: "droplets", label: "Ultra-Hydrating" },
      { icon: "sparkles", label: "Glossy Finish" },
      { icon: "feather", label: "Weightless" },
      { icon: "heart", label: "Non-Sticky" },
    ],
  },
  {
    id: "berry-babe",
    name: "Berry Babe",
    tagline: "Clear, light burgundy",
    price: 250,
    shades: [
      {
        name: "Berry Babe",
        color: "#8B4657",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download-crG1u8aMwuTuRo7KopoaFSafYQm9Hb.jpg",
        description: "A sheer, light burgundy gloss with a cool berry tint—an easy, cozy shade made for winter.",
      },
    ],
    benefits: [
      { icon: "droplets", label: "Ultra-Hydrating" },
      { icon: "sparkles", label: "Glossy Finish" },
      { icon: "feather", label: "Weightless" },
      { icon: "heart", label: "Non-Sticky" },
    ],
  },
  {
    id: "sugar-plum",
    name: "Sugar Plum",
    tagline: "Dark burgundy with gold shimmer",
    price: 250,
    shades: [
      {
        name: "Sugar Plum",
        color: "#64132A",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%281%29-Ok7jlKk7gl4F8SUVhsoLa8KWmz0zVX.jpg",
        description: "A deep burgundy gloss dressed with beautiful gold shimmer for a rich, festive glow.",
      },
    ],
    benefits: [
      { icon: "droplets", label: "Ultra-Hydrating" },
      { icon: "sparkles", label: "Glossy Finish" },
      { icon: "feather", label: "Weightless" },
      { icon: "heart", label: "Non-Sticky" },
    ],
  },
  {
    id: "candy-apple",
    name: "Candy Apple",
    tagline: "Pink with delicate white shimmer",
    price: 250,
    shades: [
      {
        name: "Candy Apple",
        color: "#D86A88",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%282%29-rOpWGEt72KN9k8dW8obbyC2og4x4MM.jpg",
        description: "A juicy pink gloss sprinkled with delicate white shimmer for a soft, luminous finish.",
      },
    ],
    benefits: [
      { icon: "droplets", label: "Ultra-Hydrating" },
      { icon: "sparkles", label: "Glossy Finish" },
      { icon: "feather", label: "Weightless" },
      { icon: "heart", label: "Non-Sticky" },
    ],
  },
]
