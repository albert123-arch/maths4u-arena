import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {decimalProductsDeck} from "@/lib/public-s7-decimal-products-deck";

export const metadata:Metadata={
  title:decimalProductsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Estimate decimal products, split both factors in a multiplication grid and check an order with a whole number of items.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={decimalProductsDeck}/>;
}
