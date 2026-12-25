import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {interpretGraphs8Deck} from "@/lib/public-s8-interpreting-graphs-deck";

export const metadata:Metadata={
  title:interpretGraphs8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Trace a race with two changes of leader. Read stops, speed, temperature and charge graphs and evaluate crossing points in context.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={interpretGraphs8Deck}/>;
}
