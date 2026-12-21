import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {orderDeck} from "@/lib/public-order-deck";

export const metadata:Metadata={
  title:orderDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Compare calculation routes, build expressions with four fours and test calculator entries against an estimate.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={orderDeck}/>;
}
