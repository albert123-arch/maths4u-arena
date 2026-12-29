import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsChooseTestDeck} from "@/lib/public-fs-choosing-statistical-tests-deck";

export const metadata:Metadata={
  title:fsChooseTestDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Select a test from the sampling design, identify invalid assumptions and investigate pairing, unequal group sizes and post hoc tail selection.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsChooseTestDeck}/>;
}
