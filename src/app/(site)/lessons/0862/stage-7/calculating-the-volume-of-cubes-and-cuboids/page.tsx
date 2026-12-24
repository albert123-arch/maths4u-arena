import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {volumeLayersDeck} from "@/lib/public-s7-calculating-the-volume-of-cubes-and-cuboids-deck";

export const metadata:Metadata={
  title:volumeLayersDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Rotate a stack of cubes, lift a layer, split a stepped solid in two ways and recast material into equal cubes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={volumeLayersDeck}/>;
}
