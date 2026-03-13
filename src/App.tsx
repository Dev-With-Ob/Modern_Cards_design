
import Cards from "./components/Cards"
import Mycards from "./components/Mycards"
function App() {


  return (
    <>
    <section className="w-full h-screen flex flex-col justify-start items-center  gap-10">
      <h1
      className="text-6xl font-bold bg-gradient-to-r from-amber-800 via-amber-500 to-amber-600 bg-clip-text text-transparent mt-10"
      >Modern Card Design</h1>
    {/* <Cards/> */}
    <Mycards/>
    </section>
    </>
  )
}

export default App

