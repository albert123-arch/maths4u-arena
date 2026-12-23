import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {ratioChangeDeck} from "@/lib/public-changing-amounts-by-ratio-deck";

export const metadata:Metadata={
  title:ratioChangeDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Identify the original amount, draw ratio strips and test successive changes and similar shapes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={ratioChangeDeck}/>;
}
