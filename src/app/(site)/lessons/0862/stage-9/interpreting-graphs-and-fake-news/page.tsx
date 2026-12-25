import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {graphNews9Deck} from "@/lib/public-s9-interpreting-graphs-and-fake-news-deck";

export const metadata:Metadata={
  title:graphNews9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Repair distorted charts, investigate two survey groups, challenge a forecast and match samples to evaluate a headline.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={graphNews9Deck}/>;
}
