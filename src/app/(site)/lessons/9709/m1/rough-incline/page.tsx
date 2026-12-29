import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1RoughInclineDeck} from "@/lib/public-m1-rough-incline-deck";

export const metadata:Metadata={
  title:m1RoughInclineDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Resolve forces along and across an incline, compare opposite directions of sliding and decide whether a block returns or remains at rest.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1RoughInclineDeck}/>;
}
