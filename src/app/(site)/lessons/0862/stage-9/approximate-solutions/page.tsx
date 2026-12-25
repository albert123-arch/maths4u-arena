import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {lens9Deck} from "@/lib/public-s9-approximate-solutions-deck";

export const metadata:Metadata={
  title:lens9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Zoom in on an intersection and compare signed errors in two linear equations.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={lens9Deck}/>;
}
