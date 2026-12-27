import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amProductRuleDeck} from "@/lib/public-am-product-rule-deck";

export const metadata:Metadata={
  title:amProductRuleDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Grow a rectangle and track the two contributions to a product gradient. Test algebraic, trigonometric, exponential and logarithmic factors.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amProductRuleDeck}/>;
}
