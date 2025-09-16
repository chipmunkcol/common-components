import { typography } from "../../../styles/typography";
import IconClose from "../../../assets/icon-close.svg";

interface CardProps {
  emotion: string;
  date: string;
  content: string;
  image: string;
}

const Card = ({ emotion, date, content, image }: CardProps) => {
  return (
    <div className="flex flex-col gap-[16px] w-[274px] rounded-[16px]  bg-card-bg-default  ">
      <div className="relative h-[208px]">
        <div className="w-full h-full">
          <img
            src={image}
            alt="card-image"
            className="w-full h-full object-cover"
          />
        </div>
        <img
          src={IconClose}
          className="absolute top-[12px] right-[12px] cursor-pointer"
          width={24}
          height={24}
          alt="icon-close"
        />
      </div>
      <div className="flex flex-col gap-[8px] px-[8px] pb-[16px]">
        <div className="flex items-center justify-between">
          <div className={`text-foreground-tertiary ${typography.subTitle011}`}>
            {emotion}
          </div>
          <div className={`text-foreground-quaternary ${typography.body03}`}>
            {date}
          </div>
        </div>
        <div className={` ${typography.title011}`}>{content}</div>
      </div>
    </div>
  );
};

export default Card;
