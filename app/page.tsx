import Banner from "@/app/compnents/banner";
import ExplorSection from "@/app/compnents/explor-section";
import Live from "@/app/compnents/live";
import GreatestOutdoors from "@/app/compnents/greatest-out-door";
import Header from "@/app/compnents/header/header";
import Footer from "@/app/compnents/footer";

export default function Home() {
  return (
    <>
    <Header/>
    <main>
      <Banner />
      <ExplorSection />
      <Live />
      <GreatestOutdoors
        img="https://images.unsplash.com/photo-1609688669309-fc15db557633?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
        title="The Greatest Outdoors"
        desc="Wishlists curated by Airbnb"
        linkText="Get Inspired"
      />
    </main>
    <Footer/>
    </>
  );
}
