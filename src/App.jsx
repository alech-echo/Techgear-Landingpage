import Header from "./components/Header";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Title from "./components/Title";
import Services from "./components/Services";
import Members from "./components/Members";
import Footer from "./components/Footer";
import Contacts from "./components/Contacts";

export default function App() {

  return (
    <>
      <Header />
      <Hero/>
      <Title title={"Products"} subTitle={"Which type of gear are you looking for?"}/>
      <Products/>
      <Title title={"Services"} subTitle={"We provide more than high-tech products!"}/>
      <Services/>
      <Title title={"Members"} subTitle={"We proudly introduce our powerful members"}/>
      <Members/>
      <Title title={"Contacts"} subTitle={"Some ways for you to contact us"}/>
      <Contacts/>
      <Footer/>
    </>
  );
}