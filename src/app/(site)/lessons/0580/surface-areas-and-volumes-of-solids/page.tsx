import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {solidsDeck} from "@/lib/public-solids-deck";

export const metadata:Metadata={
  title:solidsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Turn prisms and round solids, unfold the surfaces and use cross-sections to check capacity and exposed area.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={solidsDeck}/>;
}
