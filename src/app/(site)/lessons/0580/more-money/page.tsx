import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {moneyDeck} from "@/lib/public-money-deck";

export const metadata:Metadata={
  title:moneyDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Build a receipt, reverse an exchange, test competing offers and control rounding.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={moneyDeck}/>;
}
