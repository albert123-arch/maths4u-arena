import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1RoughEquilibriumDeck} from "@/lib/public-m1-rough-equilibrium-deck";

export const metadata:Metadata={
  title:m1RoughEquilibriumDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Find the friction needed for rest, test its limit, and construct the total contact force on level ground and inclined planes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1RoughEquilibriumDeck}/>;
}
