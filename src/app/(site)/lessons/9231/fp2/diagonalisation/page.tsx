import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2DiagonalisationDeck} from "@/lib/public-fp2-diagonalisation-deck";

export const metadata:Metadata={
  title:fp2DiagonalisationDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Construct Q and D from matching eigenpairs, test AQ = QD and reconstruct two-by-two and three-by-three matrices.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2DiagonalisationDeck}/>;
}
