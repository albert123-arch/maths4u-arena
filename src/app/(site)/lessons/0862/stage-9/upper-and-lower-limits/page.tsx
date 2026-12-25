import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {limits9Deck} from "@/lib/public-s9-upper-and-lower-limits-deck";

export const metadata:Metadata={
  title:limits9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Reconstruct rounded counts and measurements, test a batch of pins against a gauge and vary two dimensions to find the least possible area.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={limits9Deck}/>;
}
