import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsChiMixedDeck} from "@/lib/public-fs-mixed-chi-squared-tests-deck";

export const metadata:Metadata={
  title:fsChiMixedDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Choose between goodness of fit and independence in original mixed problems. Fit models, repair sparse tables and justify conclusions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsChiMixedDeck}/>;
}
