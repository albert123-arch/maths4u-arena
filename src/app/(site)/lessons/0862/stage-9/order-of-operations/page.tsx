import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {order9Deck} from "@/lib/public-s9-order-of-operations-deck";

export const metadata:Metadata={
  title:order9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Trace the order of operations from arithmetic and signed powers to expressions with negative inputs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={order9Deck}/>;
}
