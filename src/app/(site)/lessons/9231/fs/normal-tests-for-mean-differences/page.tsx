import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsNormalDifferenceDeck} from "@/lib/public-fs-normal-tests-for-mean-differences-deck";

export const metadata:Metadata={
  title:fsNormalDifferenceDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Compare two independent means with known or separately estimated variances. Explore sample allocation, target gaps and the significance levels supported by the data.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsNormalDifferenceDeck}/>;
}
