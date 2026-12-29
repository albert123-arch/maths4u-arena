import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1EquilibriumRangesDeck} from "@/lib/public-m1-equilibrium-ranges-deck";

export const metadata:Metadata={
  title:m1EquilibriumRangesDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Find minimum friction coefficients, limiting slope angles and the full force interval for rest under parallel and oblique loading.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1EquilibriumRangesDeck}/>;
}
