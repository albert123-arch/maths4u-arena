import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {settingUpDeck} from "@/lib/public-setting-up-equations-deck";

export const metadata:Metadata={
  title:settingUpDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Translate words into equations. Explore lengths, signed integer pairs, diagonals, similarity, a rotating open cylinder and time intervals.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={settingUpDeck}/>;
}
