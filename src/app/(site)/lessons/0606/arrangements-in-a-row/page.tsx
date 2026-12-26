import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amArrangementsDeck} from "@/lib/public-am-arrangements-deck";

export const metadata:Metadata={
  title:amArrangementsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Arrange distinct objects in a row, fix positions, form blocks and count separated pairs with gaps or complementary cases.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amArrangementsDeck}/>;
}
