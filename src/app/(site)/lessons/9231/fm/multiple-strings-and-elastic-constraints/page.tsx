import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmConstraintsDeck} from "@/lib/public-fm-multiple-strings-and-elastic-constraints-deck";

export const metadata:Metadata={
  title:fmConstraintsDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Test two string tensions, find a slackening threshold and recover the true orbit radius for a stretched elastic string.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmConstraintsDeck}/>;
}
