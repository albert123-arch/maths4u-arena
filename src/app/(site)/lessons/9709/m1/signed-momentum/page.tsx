import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1SignedMomentumDeck} from "@/lib/public-m1-signed-momentum-deck";

export const metadata:Metadata={
  title:m1SignedMomentumDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Change the positive axis, convert masses and combine signed momentum arrows on one line. Find a missing velocity or balance two moving bodies.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1SignedMomentumDeck}/>;
}
