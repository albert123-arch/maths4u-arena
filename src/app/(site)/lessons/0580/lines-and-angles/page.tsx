import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {anglesDeck} from "@/lib/public-angles-deck";

export const metadata:Metadata={
  title:anglesDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Measure a turn with a movable protractor, construct reflex angles and use geometric reasons to test parallel lines.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={anglesDeck}/>;
}
