import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3ComplexAnglesDeck} from "@/lib/public-p3-modulus-and-argument-deck";

export const metadata:Metadata={
  title:p3ComplexAnglesDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Measure distances, choose the correct argument interval and reconstruct Cartesian coordinates with an interactive Argand diagram.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3ComplexAnglesDeck}/>;
}
