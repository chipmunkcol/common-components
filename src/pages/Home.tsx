import { Header } from "antd/es/layout/layout";
import Button from "../components/common/Button";
import Searchbar from "../components/common/SearchBar";
import Selectbox from "../components/common/Selectbox";
import Toggle from "../components/common/Toggle";
import Card from "../components/common/widgets/Card";
import Footer from "../components/common/widgets/Footer";
import { typography } from "../styles/typography";

const data = {
  emotion: "슬퍼요",
  date: "2024.03.12",
  content: "타이틀 영역 입니다. 한줄까지만",
  image: "https://picsum.photos/200/300",
};

const cardList = Array.from({ length: 12 }, () => data);

const Home = () => {
  return (
    <div className="">
      {/* <Header /> */}

      <div className="flex flex-col gap-[42px]">
        <div className="pt-[24px] flex flex-col gap-[32px]">
          <div className="flex flex-col gap-[32px]">
            <div className="w-full h-[240px] bg-gray-10">배너</div>
            <nav className="flex gap-[16px]">
              <div>일기보관함</div>
              <div>사진보관함</div>
            </nav>
            <div className="flex justify-between">
              <div className="flex gap-[16px]">
                <Selectbox options={[{ label: "전체", value: "all" }]} />
                <Searchbar />
              </div>
              <Button size="icon" color="primary">
                일기쓰기
              </Button>
            </div>
          </div>
        </div>
        <div className="w-full h-[936px]">
          <div className="w-full h-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[24px]">
            {cardList.map((card, index) => (
              <Card key={`card-${index}`} {...card} />
            ))}
          </div>
        </div>
      </div>
      <div className="flex justify-center py-[40px]">
        <div>페이지네이션</div>
      </div>
      {/* <Footer /> */}
    </div>
  );
};

export default Home;
