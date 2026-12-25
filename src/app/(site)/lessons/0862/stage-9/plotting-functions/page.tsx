import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {plotLine9Deck} from "@/lib/public-s9-plotting-functions-deck";

export const metadata:Metadata={
  title:plotLine9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Plot implicit lines and smooth quadratic curves, compare shifts and use intercepts to match graphs with equations.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={plotLine9Deck}/>;
}
