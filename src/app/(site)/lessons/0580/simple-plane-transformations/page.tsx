import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {planeMovesDeck} from "@/lib/public-simple-plane-transformations-deck";

export const metadata:Metadata={
  title:planeMovesDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Construct and describe transformations on a square grid. Test a rotating room layout and compare photo dimensions with area factors.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={planeMovesDeck}/>;
}
