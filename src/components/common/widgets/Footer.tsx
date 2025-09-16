import { typography } from "../../../styles/typography";
import logoFooter from "../../../assets/logo-footer.png";

const Footer = () => {
  return (
    <footer className="flex flex-col gap-[32px] items-start text-foreground-quinary">
      {/* codecamp 로고 */}
      <div>
        <img src={logoFooter} alt="logo-footer" />
      </div>
      <div
        className={`flex flex-col gap-[8px] items-start  ${typography.footer01}`}
      >
        <div>법인 명 : 딩코 | 사업자등록번호 : 123-45-67890</div>
        <div>정보통신판매업 : 제 2024-서울강남-12345 호</div>
        <div>
          주소 : 서울특별시 강남구 테헤란로 123-1 (논현동) | 대표 : 민지
        </div>
        <div>고객센터 : 070 - 1234 -5678</div>
      </div>
      <div className={typography.footer02}>
        Copyright © 2022. Dingco Co., Ltd.
      </div>
    </footer>
  );
};

export default Footer;
