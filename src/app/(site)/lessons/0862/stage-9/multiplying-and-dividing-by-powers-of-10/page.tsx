import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {powerScale9Deck} from "@/lib/public-s9-multiplying-and-dividing-by-powers-of-10-deck";

export const metadata:Metadata={
  title:powerScale9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Move digits on a place-value chart, compare inverse powers and discover how one scale factor affects lengths, areas and volumes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={powerScale9Deck}/>;
}
