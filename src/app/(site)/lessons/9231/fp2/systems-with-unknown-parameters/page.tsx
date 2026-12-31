import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2ParameterSystemsDeck} from "@/lib/public-fp2-systems-with-unknown-parameters-deck";

export const metadata:Metadata={
  title:fp2ParameterSystemsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Vary coefficients and totals in three dimensions, preserve exceptional cases and recover every consistent solution.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2ParameterSystemsDeck}/>;
}
