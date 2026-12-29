import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1CoalescenceDeck} from "@/lib/public-m1-coalescence-deck";

export const metadata:Metadata={
  title:m1CoalescenceDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Join two carts, predict their direction after a direct impact and use a velocity scale to explore how their masses set the common velocity.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1CoalescenceDeck}/>;
}
