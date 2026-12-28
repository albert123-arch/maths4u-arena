import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1MixedCountingDeck} from "@/lib/public-s1-mixed-counting-deck";

export const metadata:Metadata={
  title:s1MixedCountingDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Combine selection with arrangement, weigh visible patterns and count conditional events involving neighbours or complete pairs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1MixedCountingDeck}/>;
}
