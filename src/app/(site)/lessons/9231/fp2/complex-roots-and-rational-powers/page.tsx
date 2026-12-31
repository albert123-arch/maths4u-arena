import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2ComplexRootsDeck} from "@/lib/public-fp2-complex-roots-and-rational-powers-deck";

export const metadata:Metadata={
  title:fp2ComplexRootsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Construct all complex roots, compare rational powers, explore a star polygon and test when principal values select different roots.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2ComplexRootsDeck}/>;
}
