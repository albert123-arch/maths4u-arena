import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2MatrixSystemsDeck} from "@/lib/public-fp2-matrix-equations-and-systems-deck";

export const metadata:Metadata={
  title:fp2MatrixSystemsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Build three equations from coefficient rows, follow elimination and check a solution against all three original totals.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2MatrixSystemsDeck}/>;
}
