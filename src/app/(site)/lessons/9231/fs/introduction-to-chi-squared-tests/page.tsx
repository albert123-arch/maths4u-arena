import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsChiIntroductionDeck} from "@/lib/public-fs-introduction-to-chi-squared-tests-deck";

export const metadata:Metadata={
  title:fsChiIntroductionDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Fit expected counts, compare discrepancies on a common scale and use the upper tail of a chi-squared distribution in a goodness-of-fit test.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsChiIntroductionDeck}/>;
}
