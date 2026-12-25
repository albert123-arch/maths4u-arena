import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {crossing9Deck} from "@/lib/public-s9-solving-simultaneous-equations-graphically-deck";

export const metadata:Metadata={
  title:crossing9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Graph two linear equations, check the point of intersection and recognise parallel or coincident lines.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={crossing9Deck}/>;
}
