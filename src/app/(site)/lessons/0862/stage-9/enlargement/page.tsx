import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {enlargeFrom9Deck} from "@/lib/public-s9-enlargement-deck";

export const metadata:Metadata={
  title:enlargeFrom9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Draw enlargement rays from a chosen centre, recover a missing centre from paired shapes and test every vertex on a coordinate grid.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={enlargeFrom9Deck}/>;
}
