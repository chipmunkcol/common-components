// import { useState } from 'react'
import { useEffect, useState } from "react";
import "./App.css";
import Button from "./components/common/Button";
import Input from "./components/common/Input";
import Searchbar from "./components/common/SearchBar";
import ConfirmModal from "./components/common/widgets/ConfirmModal";
import Card from "./components/common/widgets/Card";

function App() {
  const [theme, setTheme] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme);
  }, [theme]);

  return (
    <div className="p-2 flex flex-col gap-2 bg-gray-200 items-center">
      <div>
        <Button border="primary" onClick={() => setTheme(!theme)}>
          취소
        </Button>
        <Button color="primary" onClick={() => setTheme(!theme)}>
          삭제
        </Button>
        <Button color="secondary" onClick={() => setTheme(!theme)}>
          등록하기
        </Button>
        <Button color="primary" size="sm" onClick={() => setTheme(!theme)}>
          입력
        </Button>
      </div>
      <div>
        <Button color="primary" size="lg" onClick={() => setTheme(!theme)}>
          확인
        </Button>
      </div>
      <div>
        <Button
          size="sm"
          height="sm"
          border="secondary"
          onClick={() => setTheme(!theme)}
        >
          수정
        </Button>
        <Button color="primary" size="sm" onClick={() => setTheme(!theme)}>
          입력
        </Button>
        <Button size="icon" color="primary">
          <div className="flex justify-center gap-1">
            <div>+</div>
            <div>일기쓰기</div>
          </div>
        </Button>
      </div>
      <div>
        <Input />
      </div>
      <div>
        <Searchbar />
      </div>
      <div>
        <ConfirmModal
          type="confirm"
          title="일기 등록 취소"
          description="일기 등록을 취소 하시겠어요?"
          confirmText="계속 작성"
          cancelText="등록 취소"
        />
      </div>
      <div>
        <Card />
      </div>
    </div>
  );
}

export default App;
