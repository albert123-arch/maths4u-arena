import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1ConstantAccelerationDeck} from "@/lib/public-m1-constant-acceleration-deck";

export const metadata:Metadata={
  title:m1ConstantAccelerationDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Choose a constant acceleration equation, compare braking distances and test which height times occur in a vertical flight.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1ConstantAccelerationDeck}/>;
}
