import { Hero } from "@/components/sections/Hero";
import { Experience } from "@/components/sections/Experience";
import { SelectedWork, MoreProjects } from "@/components/sections/Projects";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return <main id="main"><Hero /><SelectedWork /><Experience /><MoreProjects /><About /><Contact /></main>;
}
