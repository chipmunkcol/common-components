import Button from "../components/common/Button";
import Input from "../components/common/Input";

const Detail = () => {
  return (
    <div className="w-full flex flex-col pt-[64px] pb-[40px]">
      {/* 타이틀 영역 */}
      <div className="w-full flex flex-col gap-[16px] mb-[24px] ">
        <div className="w-full">
          <h1 className="pb-[12px] text-[22px] font-bold">
            이것은 타이틀 입니다.
          </h1>
          <div className="border-b-2" />
        </div>

        {/* 감정 및 날짜 영역 */}
        <div className="w-full flex justify-between items-center">
          <div className="flex items-center gap-[8px]">
            <div className="w-[32px] h-[32px] bg-gray-200 rounded-md"></div>
            <span className="text-[20px] font-semibold text-[#ea5757]">
              행복해요
            </span>
          </div>
          <div className="flex items-center gap-[8px]">
            <span className="text-[14px] text-[#919191]">2024. 07. 12</span>
            <span className="text-[14px] text-[#919191]">작성</span>
          </div>
        </div>
      </div>

      {/* 내용 영역 */}
      <div className="w-full flex flex-col gap-[12px] mb-[20px]">
        <div className="w-full">
          <h2 className="text-[16px] font-semibold">내용</h2>
        </div>
        <div className="w-full">
          <p className="text-[16px] font-medium text-[#333333]">
            내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이
            들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이
            들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이
            들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다
          </p>
        </div>
        <div className="w-full flex justify-end items-center gap-[8px]">
          <div className="flex items-center gap-[8px]">
            <div className="w-[24px] h-[24px]"></div>
            <span className="text-[16px] text-[#1c1c1c]">내용 복사</span>
          </div>
        </div>
      </div>

      {/* 버튼 영역 */}
      <div className="w-full flex justify-end items-center gap-[16px]">
        <Button size="sm" height="sm" border="secondary">
          수정
        </Button>
        <Button size="sm" height="sm" border="secondary">
          삭제
        </Button>
      </div>

      {/* 구분선 */}
      <div className="mt-[16px] mb-[24px] border-b-2" />

      {/* 회고 영역 */}
      <div className="w-full flex flex-col gap-[13px]">
        <div>회고</div>
        <div className="w-full flex gap-[16px]">
          <Input placeholder="회고를 입력해주세요." />
          <Button size="sm" color="primary">
            입력
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Detail;
