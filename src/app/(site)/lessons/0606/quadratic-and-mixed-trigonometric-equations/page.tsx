import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amMixedTrigDeck} from "@/lib/public-am-mixed-trig-deck";

export const metadata:Metadata={
  title:amMixedTrigDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Test ratio roots against their range, remove forbidden angles and solve mixed equations with a transformed input.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amMixedTrigDeck}/>;
}
