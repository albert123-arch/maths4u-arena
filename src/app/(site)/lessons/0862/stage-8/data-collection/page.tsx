import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {planCollectionDeck} from "@/lib/public-s8-data-collection-deck";

export const metadata:Metadata={
  title:planCollectionDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Test a survey form, check who a sample reaches and pilot observation rules for traffic and reading data.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={planCollectionDeck}/>;
}
