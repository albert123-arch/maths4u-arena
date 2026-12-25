import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {massCapacity9Deck} from "@/lib/public-s9-units-for-mass-and-capacity-deck";

export const metadata:Metadata={
  title:massCapacity9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Compare small masses and large capacities, fill a rotating tank and investigate the time needed to dispense a liquid.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={massCapacity9Deck}/>;
}
