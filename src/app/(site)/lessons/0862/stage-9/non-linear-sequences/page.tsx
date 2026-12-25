import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {patterns9Deck} from "@/lib/public-s9-non-linear-sequences-deck";

export const metadata:Metadata={
  title:patterns9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Investigate powers, first and second differences, shifted squares, growing tile designs and rotatable cuboid patterns.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={patterns9Deck}/>;
}
