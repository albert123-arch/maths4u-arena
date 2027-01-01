import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmSlackStagesDeck} from "@/lib/public-fm-slack-strings-and-multistage-motion-deck";

export const metadata:Metadata={
  title:fmSlackStagesDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Follow velocity through slack and taut stages, cross an unobstructed anchor and identify the first physical turn.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmSlackStagesDeck}/>;
}
