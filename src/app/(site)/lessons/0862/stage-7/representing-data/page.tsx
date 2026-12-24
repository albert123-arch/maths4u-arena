import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {representDataDeck} from "@/lib/public-s7-representing-data-deck";

export const metadata:Metadata={
  title:representDataDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Choose a chart, group measurements, plot pairs and test predictions against a trend or a time record.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={representDataDeck}/>;
}
