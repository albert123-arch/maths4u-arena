import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {solidSymmetryDeck} from "@/lib/public-solid-symmetry-deck";

export const metadata:Metadata={
  title:solidSymmetryDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Investigate mirror planes and rotational symmetry with 3D prisms, pyramids, a cube, a cone and a cylinder for 0580 Extended.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={solidSymmetryDeck}/>;
}
