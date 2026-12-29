import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1KineticPotentialDeck} from "@/lib/public-m1-kinetic-and-potential-energy-deck";

export const metadata:Metadata={
  title:m1KineticPotentialDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Compare kinetic energy at different speeds, recover speed from energy and move the zero of gravitational potential energy.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1KineticPotentialDeck}/>;
}
