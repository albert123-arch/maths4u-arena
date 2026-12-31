import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2UnityRootsDeck} from "@/lib/public-fp2-roots-of-unity-deck";

export const metadata:Metadata={
  title:fp2UnityRootsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Walk around a regular polygon, test a root sum and factor polynomials using conjugate pairs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2UnityRootsDeck}/>;
}
