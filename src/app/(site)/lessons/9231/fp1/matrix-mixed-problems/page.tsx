import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1MixedMatricesDeck} from "@/lib/public-fp1-matrix-mixed-problems-deck";

export const metadata:Metadata={
  title:fp1MixedMatricesDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Connect matrix products, identities and inverses with five interactive investigations of order, area and invariant lines.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1MixedMatricesDeck}/>;
}
