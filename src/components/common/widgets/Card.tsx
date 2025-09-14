import { typography } from "../../../styles/typography";
import IconClose from "../../../assets/icon-close.svg";

const Card = () => {
  return (
    <div className="flex flex-col gap-[16px] w-[274px] rounded-[16px]  bg-card-bg-default  ">
      <div className="relative h-[208px]">
        <div></div>
        <img
          src={IconClose}
          className="absolute top-[12px] right-[12px]"
          width={24}
          height={24}
          alt="icon-close"
        />
      </div>
      <div className="flex flex-col gap-[8px] px-[8px] pb-[16px]">
        <div className="flex items-center justify-between">
          <div className={`text-foreground-tertiary ${typography.subTitle011}`}>
            슬퍼요
          </div>
          <div className={`text-foreground-quaternary ${typography.body03}`}>
            2024.03.12
          </div>
        </div>
        <div className={` ${typography.title011}`}>
          타이틀 영역 입니다. 한줄까지만
        </div>
      </div>
    </div>
  );
};

export default Card;
