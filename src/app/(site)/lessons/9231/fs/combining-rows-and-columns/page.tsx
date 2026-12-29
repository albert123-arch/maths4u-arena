import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsChiMergingDeck} from "@/lib/public-fs-combining-rows-and-columns-deck";

export const metadata:Metadata={
  title:fsChiMergingDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Combine complete rows or columns, check the revised expected counts and use the correct dimensions for a test of independence.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsChiMergingDeck}/>;
}
