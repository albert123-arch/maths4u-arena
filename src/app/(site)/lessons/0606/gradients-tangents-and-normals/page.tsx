import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amTangentNormalsDeck} from "@/lib/public-am-tangent-normals-deck";

export const metadata:Metadata={
  title:amTangentNormalsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Construct tangents and perpendicular normals on equal scales. Find unknown points of contact, test parallel lines and handle vertical normals.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amTangentNormalsDeck}/>;
}
