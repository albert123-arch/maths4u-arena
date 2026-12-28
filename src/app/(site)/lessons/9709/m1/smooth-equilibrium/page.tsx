import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1SmoothEquilibriumDeck} from "@/lib/public-m1-smooth-equilibrium-deck";

export const metadata:Metadata={
  title:m1SmoothEquilibriumDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Resolve forces on smooth ramps and tables, test for loss of contact and balance a load suspended by two strings.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1SmoothEquilibriumDeck}/>;
}
