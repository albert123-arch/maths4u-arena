import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsChiNormalDeck} from "@/lib/public-fs-normal-goodness-of-fit-deck";

export const metadata:Metadata={
  title:fsChiNormalDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Find normal class probabilities using exact or rounded readings, estimate the correct parameters and retain the full area of each open tail.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsChiNormalDeck}/>;
}
