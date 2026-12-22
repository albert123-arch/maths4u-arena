import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {buyingDeck} from "@/lib/public-buying-selling-deck";

export const metadata:Metadata={
  title:buyingDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Investigate percentage profit and loss, reverse prices, and compare discounts and the final amount charged.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={buyingDeck}/>;
}
