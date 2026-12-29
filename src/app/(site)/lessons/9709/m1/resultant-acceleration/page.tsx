import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1ResultantAccelerationDeck} from "@/lib/public-m1-resultant-acceleration-deck";

export const metadata:Metadata={
  title:m1ResultantAccelerationDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Combine forces along one axis, distinguish mass from weight, test a resistance and predict motion from the resultant.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1ResultantAccelerationDeck}/>;
}
