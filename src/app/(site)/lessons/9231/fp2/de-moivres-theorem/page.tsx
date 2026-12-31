import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2DeMoivreDeck} from "@/lib/public-fp2-de-moivres-theorem-deck";

export const metadata:Metadata={
  title:fp2DeMoivreDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Use Argand diagrams to multiply and divide, prove de Moivre’s theorem by induction and evaluate positive, zero and negative integer powers.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2DeMoivreDeck}/>;
}
