import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {dataSampling9Deck} from "@/lib/public-s9-data-collection-and-sampling-deck";

export const metadata:Metadata={
  title:dataSampling9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Compare sampling methods, define measurable questions and improve a survey using data from a pilot.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={dataSampling9Deck}/>;
}
