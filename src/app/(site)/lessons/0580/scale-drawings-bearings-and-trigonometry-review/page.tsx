import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {trigReviewDeck} from "@/lib/public-trigonometry-review-deck";

export const metadata:Metadata={
  title:trigReviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Review scale, bearings and trigonometry with original field problems, angle graphs, hinged triangles and rotatable 3D models.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={trigReviewDeck}/>;
}
