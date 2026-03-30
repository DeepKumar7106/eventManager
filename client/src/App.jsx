import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Event from "./components/Event"
import Competition from "./components/Competitions"
import Form from "./components/Form"
import PastEvents from "./components/PastEvents"

function App() {

  return (
    <>
    <Navbar></Navbar>
      <Hero></Hero>
      <Event></Event>
      <Competition></Competition>
      <Form></Form>
      <PastEvents></PastEvents>
    </>
  )
}

export default App
