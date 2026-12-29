import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsOneSampleDeck} from "@/lib/public-fs-one-sample-t-tests-deck";

export const metadata:Metadata={
  title:fsOneSampleDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Explore the t reference distribution, cumulative table entries and signed one-sample tests with unknown population variance.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsOneSampleDeck}/>;
}
