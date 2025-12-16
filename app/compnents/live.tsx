import { LiveData } from "@/app/types";
import { getLive } from "@/app/utils/api";
import LiveCard from "@/app/compnents/live-card";
import SectionHeader from "@/app/compnents/section-header";

const Live = async () => {
  const liveData: LiveData = await getLive();
  return (
    <section className="pt-6">
      <div className="container">
        <SectionHeader title="Live" />
        <div className="flex space-x-3 overflow-x-scroll py-6 scrollbar-hide ">
          {liveData.map((item) => (
            <LiveCard key={item.img} img={item.img} title={item.title} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Live;
