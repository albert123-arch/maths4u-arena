import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amDiscriminantDeck} from "@/lib/public-am-discriminant-deck";

export const metadata:Metadata={
  title:amDiscriminantDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Predict how many real roots a quadratic has. Move a parabola through a double root and investigate how scaling changes the discriminant.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amDiscriminantDeck}/>;
}
