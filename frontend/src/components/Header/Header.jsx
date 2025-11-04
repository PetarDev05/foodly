// components
import Logo from "./Logo.jsx";
import Nav from "./Nav.jsx";
import BottomNav from "./BottomNav.jsx";

const Header = () => {
  return (
    <header className="w-full fixed top-0 left-0 right-0 flex flex-row items-center justify-between p-4 bg-(--white) z-20">
      <Logo />
      <Nav />
      <BottomNav />
    </header>
  );
};

export default Header;
