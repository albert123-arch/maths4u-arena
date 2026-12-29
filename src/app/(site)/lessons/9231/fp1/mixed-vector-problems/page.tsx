import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1MixedVectorsDeck} from "@/lib/public-fp1-mixed-vector-problems-deck";

export const metadata:Metadata={
  title:fp1MixedVectorsDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Link area, projection, three-plane intersections and skew rails in multi-step problems with rotatable models and parameter checks.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1MixedVectorsDeck}/>;
}
