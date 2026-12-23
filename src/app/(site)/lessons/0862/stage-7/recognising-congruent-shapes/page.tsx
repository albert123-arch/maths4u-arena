import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {recognisingCongruentDeck} from "@/lib/public-s7-recognising-congruent-shapes-deck";

export const metadata:Metadata={
  title:recognisingCongruentDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Move and compare cut-outs, follow corresponding angles and side lengths, and test claims with counterexamples.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={recognisingCongruentDeck}/>;
}
