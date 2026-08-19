import Dock from "#components/Dock"
import Home from "#components/Home"
import Navbar from "#components/Navbar"
import Welcome from "#components/Welcome"
import { Finder, Image, Resume, Safari, Terminal, Text, Contact } from "./windows"


import gsap from "gsap"
import { Draggable } from "gsap/Draggable"
gsap.registerPlugin(Draggable);

const App = () => {
  return (
    <main>
      <Navbar />
      <Welcome />
      <Dock />
      <Terminal />
      <Safari />
      <Resume />
      <Finder />
      <Text />
      <Image />
      <Contact />
      <Home />
    </main>
  )
}

export default App


