import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2TrigReductionsDeck} from "@/lib/public-fp2-trigonometric-reductions-deck";

export const metadata:Metadata={
  title:fp2TrigReductionsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Derive reductions for trigonometric and hyperbolic powers. Compare signs, boundary terms and parity with interactive areas.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2TrigReductionsDeck}/>;
}
