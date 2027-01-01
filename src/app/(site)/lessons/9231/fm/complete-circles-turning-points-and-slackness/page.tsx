import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmSlackDeck} from "@/lib/public-fm-complete-circles-turning-points-and-slackness-deck";

export const metadata:Metadata={
  title:fmSlackDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Compare the first physical event for a string, inside track, rod and threaded bead using linked motion and force graphs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmSlackDeck}/>;
}
