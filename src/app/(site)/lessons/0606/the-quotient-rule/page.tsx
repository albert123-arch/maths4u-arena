import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amQuotientRuleDeck} from "@/lib/public-am-quotient-rule-deck";

export const metadata:Metadata={
  title:amQuotientRuleDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Build the quotient rule from a product, check the order of subtraction and explore gaps in rational, trigonometric and logarithmic curves.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amQuotientRuleDeck}/>;
}
