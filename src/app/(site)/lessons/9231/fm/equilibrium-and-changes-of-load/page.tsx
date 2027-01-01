import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmLoadBalanceDeck} from "@/lib/public-fm-equilibrium-and-changes-of-load-deck";

export const metadata:Metadata={
  title:fmLoadBalanceDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Measure settled lengths, resolve inclined forces and compare equilibrium with the instant of a sudden load change.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmLoadBalanceDeck}/>;
}
