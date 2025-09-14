import SearchbarIcon from "../../assets/icon-searchbar.svg";
import { typography } from "../../styles/typography";

interface SearchbarProps {
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value?: string;
  placeholder?: string;
}

const Searchbar = ({
  onChange,
  value,
  placeholder = "검색어를 입력해주세요.",
}: SearchbarProps) => {
  return (
    <div className="w-[320px] rounded-[100px] flex items-center gap-2 border border-searchbar-border-default  px-4 py-3 ">
      <img src={SearchbarIcon} alt="searchbar icon" />

      <input
        className={`w-full outline-none focus:outline-none ${typography.body02}`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default Searchbar;
