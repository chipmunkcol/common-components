import { typography } from "../../../styles/typography";
import Toggle from "../Toggle";

const Header = () => {
  return (
    <header className="w-full h-[60px] flex justify-between items-center">
      <div className={`${typography.title012}`}>민지의 다이어리</div>
      <div className="flex items-center gap-[8px]">
        <div>다크모드</div>
        <Toggle />
      </div>
    </header>
  );
};

export default Header;
