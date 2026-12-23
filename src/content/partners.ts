import elkadyPhoto from "../assets/elkady.webp";
import tarekPhoto from "../assets/tarek.webp";

export interface Partner {
  name: string;
  role: string;
  bio: string;
  photo: string;
  linkedIn?: string;
}

export const partners: Partner[] = [
  {
    name: "Mohammed Tarek",
    role: "Co-founder and Managing Partner",
    bio: "Engineer and product builder. Leads architecture, engineering and delivery on every venture.",
    photo: tarekPhoto,
  },
  {
    name: "Mohamed Elkady",
    role: "Co-founder and Managing Partner",
    bio: "12+ years leading marketing and growth across the US, the UK, the Gulf and Turkey. MBA, AMA certified. Leads positioning, go-to-market and the first customers.",
    photo: elkadyPhoto,
    linkedIn: "https://www.linkedin.com/in/mohamed-alaa-elkady-5b49b212b/",
  },
];
