import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {usingStats8Deck} from "@/lib/public-s8-using-statistics-deck";

export const metadata:Metadata={
  title:usingStats8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Compare distributions, investigate changed observations, find means from frequencies and judge predictions from samples.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={usingStats8Deck}/>;
}
