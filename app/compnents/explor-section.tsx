import SmallCard from "@/app/compnents/small-card";
import { getExplore } from "@/app/utils/api";
import { ExploreData } from "@/app/types";
import SectionHeader from "@/app/compnents/section-header";

const ExplorSection = async () => {
  const exploreData: ExploreData = await getExplore();
  
  return (
    <section className="pt-6">
      <div className="container">
        <SectionHeader title="Explore Nearby"/>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-6">
        {exploreData?.map((item) => (
          <SmallCard key={item?.img} img={item?.img} location={item?.location} distance={item?.distance} />
        ))}
        </div>
      </div>
    </section>
  );
};

export default ExplorSection;
