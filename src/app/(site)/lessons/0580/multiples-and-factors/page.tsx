import type { Metadata } from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {factorsDeck} from "@/lib/public-factor-deck";

export const metadata: Metadata = {
  title: factorsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description: "Explore multiples and factors with repeating signals, tile rectangles and equal groups. Decide when to use the HCF or LCM.",
  robots: {index:false,follow:true}
};

export default function FactorsLesson(){
  return <LessonPage deck={factorsDeck}/>;
}
