import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amTrigProofsDeck} from "@/lib/public-am-trig-proofs-deck";

export const metadata:Metadata={
  title:amTrigProofsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Build a proof from the left side, give reasons, combine fractions and preserve the original domain.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amTrigProofsDeck}/>;
}
