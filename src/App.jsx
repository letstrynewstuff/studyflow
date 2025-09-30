import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Banner from "./components/Banner";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import NavbarBanner from "./components/NavbarBanner";
import NumberCounter from "./components/NumberCounter";
import WhyChooseUs from "./components/WhyChooseUs";
import Img1 from "./assets/banner1.png";
import Img2 from "./assets/banner2.png";
import SubjectCard from "./components/SubjectCard";
import Testimonial from "./components/Testimonial";
import Footer from "./components/Footer";
import SignIn from "./components/SignIn";
import Register from "./components/Register";

const BannerData = {
  image: Img1,
  tag: "CUSTOMIZE WITH YOUR SCHEDULE",
  title: "Personalized Professional Online Tutor on Your Schedule",
  subtitle:
    "Our talented and qualified tutors are here to support your educational journey at times that work best for you. Flexible scheduling, expert assistance, and customized sessions designed to help you succeed!",
  link: "#",
};

const BannerData2 = {
  image: Img2,
  tag: "CUSTOMIZE WITH YOUR SCHEDULE",
  title: "Talented and Qualified Tutors to Serve You for Help",
  subtitle:
    "Our experienced tutors are here to provide personalized, flexible learning support designed to fit your busy life. Whether you’re balancing school, work, or personal commitments, we adapt to your schedule to ensure you get the help you need. From mastering difficult subjects to achieving your academic and professional goals, our tutors bring expertise, passion, and dedication to every session. Learning has never been more convenient—let us guide you to success on your terms!",
  link: "#",
};

const App = () => {
  return (
    <Router>
      <main className="overflow-x-hidden">
        <NavbarBanner />
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <NumberCounter />
                <WhyChooseUs />
                <Banner {...BannerData} />
                <Banner {...BannerData2} reverse={true} />
                <SubjectCard />
                <Testimonial />
                <Footer />
              </>
            }
          />
          <Route path="/sign-in" element={<SignIn />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
    </Router>
  );
};

export default App;
