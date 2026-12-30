import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2FurtherReductionsDeck} from "@/lib/public-fp2-further-reductions-deck";

export const metadata:Metadata={
  title:fp2FurtherReductionsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Use a differentiated product, repeated parts and reverse indexing to build and check reductions for unfamiliar integrals.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2FurtherReductionsDeck}/>;
}
