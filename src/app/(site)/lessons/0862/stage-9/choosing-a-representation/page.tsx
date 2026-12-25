import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {chooseDisplay9Deck} from "@/lib/public-s9-choosing-a-representation-deck";

export const metadata:Metadata={
  title:chooseDisplay9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Compare charts and club surveys, test a prediction and choose a display that fits the statistical question.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={chooseDisplay9Deck}/>;
}
