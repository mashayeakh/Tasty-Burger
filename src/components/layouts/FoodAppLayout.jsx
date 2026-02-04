import Navbar from "../components/layouts/Navbar";
import Footer from "../components/layouts/Footer";

export default function FoodAppLayout({ children }) {
  return (
    <>
      <Navbar />
      <div>{children}</div>
      <Footer />
    </>
  );
}
