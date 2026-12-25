import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {angleChain9Deck} from "@/lib/public-s9-angle-relationships-and-polygons-deck";

export const metadata:Metadata={
  title:angleChain9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Use equal sides, parallel marks and a diagonal to explain missing angles in two adjustable diagrams.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={angleChain9Deck}/>;
}
