import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2EigenPropertiesDeck} from "@/lib/public-fp2-eigenvalue-properties-deck";

export const metadata:Metadata={
  title:fp2EigenPropertiesDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Prove how eigenvalues change under shifts, powers and inverses. Test polynomial expressions and a shared eigenvector with five interactive models.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2EigenPropertiesDeck}/>;
}
