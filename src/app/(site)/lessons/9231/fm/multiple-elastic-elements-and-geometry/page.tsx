import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmElasticSystemsDeck} from "@/lib/public-fm-multiple-elastic-elements-and-geometry-deck";

export const metadata:Metadata={
  title:fmElasticSystemsDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Compare elastic systems, resolve unequal supports and test which individual strings can carry tension.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmElasticSystemsDeck}/>;
}
