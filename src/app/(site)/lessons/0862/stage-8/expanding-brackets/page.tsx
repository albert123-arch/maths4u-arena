import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {expandTermsDeck} from "@/lib/public-s8-expanding-brackets-deck";

export const metadata:Metadata={
  title:expandTermsDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Track each term through a signed multiplication and repair errors with missing variables and signs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={expandTermsDeck}/>;
}
