import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {investigation9Deck} from "@/lib/public-s9-choose-one-investigation-deck";

export const metadata:Metadata={
  title:investigation9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Choose a statistical investigation, improve a pilot and compare samples from five simulated data sets.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={investigation9Deck}/>;
}
