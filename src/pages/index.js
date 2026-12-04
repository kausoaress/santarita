import NavBar from "../Components/NavBar";
import Header from "../Components/Header";
import Cards from "../Components/Cards";
import About from "@/Components/About";
import Opening from "@/Components/Opening";
import Social from "@/Components/Social";
import NavFoot from "@/Components/NavFoot";
import InstaFotos from "@/Components/InstaFotos";

export default function Home() {
  return (
    <>
      <main>
        <div>
          <NavBar />
          <Header />
          <Cards />
          <About  />
          <Opening />
          <Social />
          <InstaFotos />
          <NavFoot />
        </div>
      </main>
    </>
  );
}
