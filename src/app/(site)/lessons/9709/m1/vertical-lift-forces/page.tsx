import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1VerticalLiftDeck} from "@/lib/public-m1-vertical-lift-forces-deck";

export const metadata:Metadata={
  title:m1VerticalLiftDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Explore lift reactions, distinguish velocity from acceleration and model the loss of contact when the floor falls faster than a free load.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1VerticalLiftDeck}/>;
}
