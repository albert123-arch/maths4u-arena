import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1WorkEnergyDeck} from "@/lib/public-m1-work-energy-principle-deck";

export const metadata:Metadata={
  title:m1WorkEnergyDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Test work and energy on smooth tracks, compare reachable heights and account for resistance and driving work on a slope.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1WorkEnergyDeck}/>;
}
