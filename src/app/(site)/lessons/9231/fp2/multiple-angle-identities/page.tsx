import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2MultipleAnglesDeck} from "@/lib/public-fp2-multiple-angle-identities-deck";

export const metadata:Metadata={
  title:fp2MultipleAnglesDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Derive multiple-angle identities with de Moivre’s theorem and the binomial expansion. Test component signs, tangent and cotangent domains on an Argand diagram.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2MultipleAnglesDeck}/>;
}
