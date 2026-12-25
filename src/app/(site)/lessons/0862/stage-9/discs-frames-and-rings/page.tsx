import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {discsFrames9Deck} from "@/lib/public-s9-discs-frames-and-rings-deck";

export const metadata:Metadata={
  title:discsFrames9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Explore how disc coverage, circular rims, spiral lengths and ring areas respond to a change of design.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={discsFrames9Deck}/>;
}
