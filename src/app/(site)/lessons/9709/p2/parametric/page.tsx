import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p2ParametricDeck as deck} from "@/lib/public-p2-parametric-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Pure Mathematics 2 | Maths4U Arena",
  description:"Trace a point through time, compare coordinate rates and find tangents and normals at each visit to a crossing.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
