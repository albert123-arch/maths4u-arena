import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {twoWayTablesDeck} from "@/lib/public-s7-two-way-tables-deck";

export const metadata:Metadata={
  title:twoWayTablesDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Read charts and overlaps, hide missing counts and swap table labels to check both directions before comparing shares.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={twoWayTablesDeck}/>;
}
