import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmLaunchInverseDeck} from "@/lib/public-fm-unknown-angles-and-initial-speed-deck";

export const metadata:Metadata={
  title:fmLaunchInverseDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Recover possible launch angles and speeds from point, timing or direction data. Compare the two paths on common axes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmLaunchInverseDeck}/>;
}
