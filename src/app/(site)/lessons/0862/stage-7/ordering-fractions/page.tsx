import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {orderingFractionsDeck} from "@/lib/public-s7-ordering-fractions-deck";

export const metadata:Metadata={
  title:orderingFractionsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Use equal intervals and hundred grids to order fractions and mixed numbers. Reveal division digits to investigate rounded ties.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={orderingFractionsDeck}/>;
}
