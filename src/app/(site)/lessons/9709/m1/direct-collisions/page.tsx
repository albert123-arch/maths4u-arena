import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1DirectCollisionsDeck} from "@/lib/public-m1-direct-collisions-deck";

export const metadata:Metadata={
  title:m1DirectCollisionsDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Replay direct impacts, distinguish velocity from speed and reconstruct an unknown mass or velocity using signed momentum.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1DirectCollisionsDeck}/>;
}
