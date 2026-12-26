import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amRecoveryDeck} from "@/lib/public-am-recovery-deck";

export const metadata:Metadata={
  title:amRecoveryDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Use two plotted points to recover the original equation. Explore logarithmic axes, inverse operations and the restrictions on real inputs and outputs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amRecoveryDeck}/>;
}
