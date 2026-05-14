export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  initials: string;
  gradient: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "pulse",
    quote:
      "A Flow Solutions shipped our iOS MVP in 7 weeks. The team operated like a startup co-founder, not a vendor.",
    author: "Sarah Chen",
    role: "CEO",
    company: "Pulse",
    initials: "SC",
    gradient: "from-[#1D63ED] to-[#0DB7ED]",
  },
  {
    id: "ledger",
    quote:
      "Our Android app's crash rate went from 4% to 0.2% in a month. Real senior engineers, real results.",
    author: "Marcus Thorne",
    role: "CTO",
    company: "Ledger",
    initials: "MT",
    gradient: "from-[#10B981] to-[#0DB7ED]",
  },
  {
    id: "wayfinder",
    quote:
      "They rebuilt our backend during a 10x traffic spike without a single minute of downtime. Genuinely heroic engineering.",
    author: "Aisha Patel",
    role: "Head of Product",
    company: "Wayfinder",
    initials: "AP",
    gradient: "from-[#F59E0B] to-[#EF4444]",
  },
  {
    id: "meditrack",
    quote:
      "We replaced an entire offshore team with A Flow and shipped more in 60 days than we had in 6 months.",
    author: "David Okafor",
    role: "Founder",
    company: "MediTrack",
    initials: "DO",
    gradient: "from-[#8B5CF6] to-[#1D63ED]",
  },
  {
    id: "brightlab",
    quote:
      "Best partner we've worked with. Tight communication, clean code, and they actually care about the product, not just the spec.",
    author: "Lina Rossi",
    role: "VP Engineering",
    company: "BrightLab",
    initials: "LR",
    gradient: "from-[#EC4899] to-[#F59E0B]",
  },
];
