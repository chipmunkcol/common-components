// import { useState } from 'react'
import { useEffect, useState } from "react";
import "./App.css";
import Button from "./components/common/Button";
import Input from "./components/common/Input";
import Searchbar from "./components/common/SearchBar";
import ConfirmModal from "./components/common/widgets/ConfirmModal";
import Card from "./components/common/widgets/Card";
import Footer from "./components/common/widgets/Footer";
import Selectbox from "./components/common/Selectbox";
import Toggle from "./components/common/Toggle";
import Home from "./pages/Home";
import Detail from "./pages/Detail";
import Header from "./components/common/widgets/Header";

export type Option = {
  label: string;
  value: string;
};

const options = [
  { label: "전체", value: "all" },
  { label: "옵션 1", value: "option1" },
  { label: "옵션 2", value: "option2" },
  { label: "옵션 3", value: "option3" },
];

function App() {
  const [theme, setTheme] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme);
  }, [theme]);

  const [selectedValue, setSelectedValue] = useState(options[0]);

  const handleOptionChange = (option: Option) => {
    setSelectedValue(option);
    console.log("Selected option:", option.label);
  };

  return (
    // <div className="p-2 flex flex-col gap-2 bg-gray-200 items-center">
    //   <div>
    //     <Button border="primary" onClick={() => setTheme(!theme)}>
    //       취소
    //     </Button>
    //     <Button color="primary" onClick={() => setTheme(!theme)}>
    //       삭제
    //     </Button>
    //     <Button color="secondary" onClick={() => setTheme(!theme)}>
    //       등록하기
    //     </Button>
    //     <Button color="primary" size="sm" onClick={() => setTheme(!theme)}>
    //       입력
    //     </Button>
    //   </div>
    //   <div>
    //     <Button color="primary" size="lg" onClick={() => setTheme(!theme)}>
    //       확인
    //     </Button>
    //   </div>
    //   <div>
    //     <Button
    //       size="sm"
    //       height="sm"
    //       border="secondary"
    //       onClick={() => setTheme(!theme)}
    //     >
    //       수정
    //     </Button>
    //     <Button color="primary" size="sm" onClick={() => setTheme(!theme)}>
    //       입력
    //     </Button>
    //     <Button size="icon" color="primary">
    //       <div className="flex justify-center gap-1">
    //         <div>+</div>
    //         <div>일기쓰기</div>
    //       </div>
    //     </Button>
    //   </div>
    //   <div>
    //     <Input />
    //   </div>
    //   <div>
    //     <Searchbar />
    //   </div>
    //   <div>
    //     <Selectbox
    //       value={selectedValue}
    //       options={options}
    //       onChange={handleOptionChange}
    //     />
    //   </div>
    //   <div>
    //     <Toggle />
    //   </div>
    //   <div>
    //     <ConfirmModal
    //       type="confirm"
    //       title="일기 등록 취소"
    //       description="일기 등록을 취소 하시겠어요?"
    //       confirmText="계속 작성"
    //       cancelText="등록 취소"
    //     />
    //   </div>
    //   <div>
    //     <Card />
    //   </div>
    //   <div>
    //     <Footer />
    //   </div>
    // </div>
    <div>
      <Header />
      {/* <Home /> */}
      <Detail />

      <Footer />
    </div>
  );
}

export default App;
