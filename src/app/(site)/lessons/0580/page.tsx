import type { Metadata } from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {typesDeck} from "@/lib/public-number-deck";

export const metadata: Metadata = {
  title: typesDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description: "Explore number families with interactive models, compare exact values and work with place value.",
  robots: {index:false,follow:true}
};

export default function NumberLibrary(){
  return <LessonPage deck={typesDeck}/>;
}
