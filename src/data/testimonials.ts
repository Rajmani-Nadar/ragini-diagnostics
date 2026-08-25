export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
  rating: number;
  location: string;
  date: string;
  image: string;
};
export const testimonials: Testimonial[] = [
  {
    quote:
      "The whole experience felt considered, from the gentle home collection to the report that was easy to understand.",
    name: "Ananya Mehta",
    role: "Annual health screening",
    initials: "AM",
    rating: 5,
    location: "Indiranagar",
    date: "August 2026",
    image: "/icons/ragini-mark.svg",
  },
  {
    quote:
      "I booked my tests in under two minutes and had my results the same evening. That kind of reliability matters.",
    name: "Rohan Kulkarni",
    role: "Thyroid profile",
    initials: "RK",
    rating: 5,
    location: "Koramangala",
    date: "July 2026",
    image: "/icons/ragini-mark.svg",
  },
  {
    quote:
      "Ragini has become our family's go-to lab. The team is warm, punctual, and genuinely careful with every detail.",
    name: "Meera Shah",
    role: "Family wellness plan",
    initials: "MS",
    rating: 5,
    location: "Whitefield",
    date: "June 2026",
    image: "/icons/ragini-mark.svg",
  },
];
