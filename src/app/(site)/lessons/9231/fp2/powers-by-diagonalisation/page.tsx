import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2DiagonalPowersDeck} from "@/lib/public-fp2-powers-by-diagonalisation-deck";

export const metadata:Metadata={
  title:fp2DiagonalPowersDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Use diagonalisation for exact powers, shifted matrices, inverses and repeated updates, with five interactive product comparisons.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2DiagonalPowersDeck}/>;
}
