import Header from "./Header";
import Footer from "./Footer";

function Layout({ children, aboutRef, menuRef, shopRef, contactRef, darkNav = false }) {
  return (
    <>
      <Header
        aboutRef={aboutRef}
        menuRef={menuRef}
        shopRef={shopRef}
        contactRef={contactRef}
        darkNav={darkNav}
      />
      <div>{children}</div>
      <Footer />
    </>
  );
}

export default Layout;
