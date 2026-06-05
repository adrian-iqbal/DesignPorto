export type ProjectSize = "large" | "medium" | "small";

export interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  color: string;
  accent: string;
  tags: string[];
  size: ProjectSize;
  image?: string;
  description?: string;
  tools?: string[];
}

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "PRODUCT POSTER",
    category: "Product Advertising",
    year: "2026",
    color: "#4ADE80",   // hijau segar — cocok jus sehat
    accent: "#16A34A",
    tags: ["Poster Design", "Food & Beverage", "Marketing"],
    size: "large",
    image: "/images/jussehat.png",
    description:
      "Poster iklan produk minuman dengan pendekatan visual yang bold dan energik. Komposisi dirancang untuk menarik perhatian dalam hitungan detik, menggunakan kontras warna yang kuat dan tipografi ekspresif untuk menyampaikan pesan brand secara langsung.",
    tools: ["Canva"],
  },
  {
    id: 2,
    title: "PRODUCT POSTER",
    category: "Product Advertising",
    year: "2026",
    color: "#C8860A",   // coklat amber — nuansa kopi
    accent: "#78350F",
    tags: ["Coffee", "Product Poster", "Brand Design"],
    size: "medium",
    image: "/images/kopi.png",
    description:
      "Poster produk kopi dengan estetika hangat dan elegan. Memadukan warna-warna earth tone yang kaya dengan komposisi visual yang menonjolkan aroma dan kenikmatan kopi premium.",
    tools: ["Canva"],
  },
  {
    id: 3,
    title: "PRODUCT POSTER",
    category: "Product Advertising",
    year: "2026",
    color: "#EF4444",   // merah bold — rendang identik merah
    accent: "#7C2D12",
    tags: ["Food Poster", "Culinary", "Marketing Design"],
    size: "medium",
    image: "/images/rendang.png",
    description:
      "Poster kuliner rendang dengan visual yang menggugah selera. Menggunakan palet warna hangat dan komposisi yang kuat untuk menonjolkan cita rasa otentik masakan khas Minang.",
    tools: ["Canva"],
  },
  {
    id: 4,
    title: "CHAMPIONSHIP NIGHT",
    category: "Sports Advertising",
    year: "2026",
    color: "#FB923C",   // oranye api — energi olahraga
    accent: "#1D4ED8",
    tags: ["Sports Poster", "Event Promotion", "Marketing Design"],
    size: "medium",
    image: "/images/Sport.png",
    description:
      "Poster promosi olahraga dengan visual dinamis dan tipografi tegas untuk meningkatkan antusiasme penonton. Menggabungkan elemen atlet, pencahayaan dramatis, dan hierarki informasi yang kuat untuk menciptakan desain yang energik dan menarik perhatian.",
    tools: ["Canva"],
  },
  {
    id: 5,
    title: "CRUNCHY DELIGHT",
    category: "Food & Beverage Advertising",
    year: "2026",
    color: "#FBBF24",   // kuning keripik / snack
    accent: "#EA580C",
    tags: ["Snack Poster", "Product Advertising", "Marketing Design"],
    size: "medium",
    image: "/images/kripik.png",
    description:
      "Poster promosi keripik dengan konsep modern dan menarik yang menonjolkan tekstur renyah serta cita rasa khas produk. Menggunakan kombinasi warna hangat, visual produk yang menggugah selera, dan tipografi yang kuat untuk meningkatkan daya tarik serta mendorong minat pembelian.",
    tools: ["Canva"],
  },
  {
    id: 6,
    title: "MEROKOK MEMBUNUH",
    category: "Public Awareness Campaign",
    year: "2026",
    color: "#F87171",   // merah peringatan — health campaign
    accent: "#6B7280",
    tags: ["Social Campaign", "Health Awareness", "Poster Design"],
    size: "medium",
    image: "/images/merokok.png",
    description:
      "Poster kampanye kesehatan yang mengangkat bahaya merokok melalui visual paru-paru yang rusak dan tipografi yang kuat. Desain dibuat untuk meningkatkan kesadaran masyarakat terhadap dampak serius rokok terhadap kesehatan dengan pendekatan visual yang emosional dan mudah dipahami.",
    tools: ["Canva"],
  },
];