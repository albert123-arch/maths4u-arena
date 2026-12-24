import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {axisMirrorDeck} from "@/lib/public-s7-reflecting-shapes-deck";

export const metadata:Metadata={
  title:axisMirrorDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Use a coordinate grid to reflect shapes in each axis, find the mirror and explain congruence.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={axisMirrorDeck}/>;
}
