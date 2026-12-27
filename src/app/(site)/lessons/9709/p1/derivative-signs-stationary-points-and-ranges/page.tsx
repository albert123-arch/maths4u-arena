import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1StationaryDeck} from "@/lib/public-p1-stationary-deck";

export const metadata:Metadata={
  title:p1StationaryDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Use sign charts and derivative tests to classify stationary points, sketch separate branches and check attainable ranges on restricted domains.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1StationaryDeck}/>;
}
