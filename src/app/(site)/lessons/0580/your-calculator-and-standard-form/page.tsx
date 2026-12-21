import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {calculatorDeck} from "@/lib/public-calculator-deck";

export const metadata:Metadata={
  title:calculatorDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Read both calculator display styles, enter signed powers, check brackets and round just once.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={calculatorDeck}/>;
}
