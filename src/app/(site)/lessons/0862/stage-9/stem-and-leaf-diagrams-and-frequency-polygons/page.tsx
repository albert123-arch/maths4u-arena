import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {stemsPolygons9Deck} from "@/lib/public-s9-stem-and-leaf-diagrams-and-frequency-polygons-deck";

export const metadata:Metadata={
  title:stemsPolygons9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Split and order leaves on both sides of a stem, construct frequency polygons and compare the centre and spread of two groups.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={stemsPolygons9Deck}/>;
}
