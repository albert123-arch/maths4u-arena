import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {removingCubesDeck} from "@/lib/public-s7-removing-cubes-deck";

export const metadata:Metadata={
  title:removingCubesDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Turn a block of unit cubes, remove a corner, dig a tunnel and justify the changes in volume, surface and views.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={removingCubesDeck}/>;
}
