import type { Metadata } from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {primesDeck} from "@/lib/public-prime-deck";

export const metadata: Metadata = {
  title: primesDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description: "Test primes with a sieve, explore two squares and build a factor tree. Use prime powers to compare numbers.",
  robots: {index:false,follow:true}
};

export default function PrimesLesson(){
  return <LessonPage deck={primesDeck}/>;
}
