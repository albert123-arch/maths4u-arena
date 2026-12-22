import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {leadingDeck} from "@/lib/public-leading-deck";

export const metadata:Metadata={
  title:leadingDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Use cross-products, split a middle term and factorise over the integers.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={leadingDeck}/>;
}
