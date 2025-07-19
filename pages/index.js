import Head from "next/head";
import Link from "next/link";
import { Fragment } from "react";
import dynamic from "next/dynamic";

const Counter = dynamic(() => import("../src/components/Counter"), {
  ssr: false,
});
import ClientsFeedback from "../src/components/home1/ClientsFeedback";
import Hero1 from "../src/components/home1/Hero1";
import RecentProjects from "../src/components/home1/RecentProjects";
import Layout from "../src/layout/Layout";

const Index = () => {
  return (
    <Fragment>
      <Head>
        {" "}
        <link
          rel="shortcut icon"
          href="assets/images/cropped-logoo.png"
          type="image/x-icon"
        />
      </Head>
      <Layout header={1} className="home-one" footer={1}>
        {/*End Hidden Sidebar */}
        {/* Slider Section Start */}
        <Hero1 />
        {/* Slider Section End */}
        {/* Core Feature start */}
        <section className="feature-area-five bgc-lighter pt-100 pb-70">
          <div className="container">
            <div className="section-title text-center mb-60 wow fadeInUp delay-0-2s">
              <span className="sub-title mb-10">Core Features</span>
              <h2>Comprehensive Digital Marketing Solutions</h2>
            </div>
            <div className="row row-cols-xl-6 row-cols-lg-4 row-cols-md-3 row-cols-sm-2 row-cols-1 justify-content-center">
              <div className="col wow fadeInUp delay-0-2s">
                <div className="feature-item-five">
                  <i className="flaticon-responsive" />
                  <h5>
                    <Link href="/web-app">
                      <a>Website & App Development</a>
                    </Link>
                  </h5>
                </div>
              </div>
              <div className="col wow fadeInUp delay-0-3s">
                <div className="feature-item-five">
                  <i className="flaticon-feature" />
                  <h5>
                    <Link href="/content">
                      <a>Content Marketing</a>
                    </Link>
                  </h5>
                </div>
              </div>
              <div className="col wow fadeInUp delay-0-4s">
                <div className="feature-item-five">
                  <i className="flaticon-aim" />
                  <h5>
                    <Link href="/social-media">
                      <a>Social Media Management</a>
                    </Link>
                  </h5>
                </div>
              </div>
              <div className="col wow fadeInUp delay-0-5s">
                <div className="feature-item-five">
                  <i className="flaticon-seo" />
                  <h5>
                    <Link href="/seo">
                      <a>Search Engine Optimization</a>
                    </Link>
                  </h5>
                </div>
              </div>
              <div className="col wow fadeInUp delay-0-6s">
                <div className="feature-item-five">
                  <i className="flaticon-search-location" />
                  <h5>
                    <Link href="/video">
                      <a>Video and Photoshoot</a>
                    </Link>
                  </h5>
                </div>
              </div>
              <div className="col wow fadeInUp delay-0-7s">
                <div className="feature-item-five">
                  <i className="flaticon-settings" />
                  <h5>
                    <Link href="/analytics">
                      <a>Analytics and Reporting</a>
                    </Link>
                  </h5>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Core Feature end */}
        {/* About Us Area start */}
        <section className="about-area-one pt-130 pb-125 rel z-1">
          <div className="container">
            <div className="row justify-content-between align-items-center">
              <div className="col-lg-5">
                <div className="about-image-one bg-squire-shape rmb-85 wow fadeInUp delay-0-2s">
                  <img src="assets/images/about/aboutcompany.jpg" alt="About us" />
                  <img
                    className="image-left"
                    src="assets/images/shapes/image-left.png"
                    alt="shape"
                  />
                </div>
              </div>
              <div className="col-xl-6 col-lg-7">
                <div className="about-content-one wow fadeInUp delay-0-4s">
                  <div className="section-title mb-45">
                    <span className="sub-title mb-15">
                      About Connect Media
                    </span>
                    <h2>Empowering Your Digital Success</h2>
                  </div>
                  <ul className="list-style-one">
                    <li>
                      <div className="content">
                        <h4>Company Mission</h4>
                        <p>
                        Our Mission is to empower businesses to succeed in the digital realm 
                        by delivering innovative, results-driven marketing solutions that fuel 
                        growth, enhance engagement, and increase profitability.    
                        </p>
                      </div>
                    </li>
                    <li>
                      <div className="content">
                        <h4>Company Vision</h4>
                        <p>
                        Our Vision is to become a global leader in digital marketing—recognized 
                        for our commitment to excellence, innovation, and outstanding customer 
                        satisfaction.
                        </p>
                      </div>
                    </li>
                    <li>
                      <div className="content">
                        <h4>Company Goal</h4>
                        <p>
                        Our Goal to exceed our client's expectations by delivering results-driven 
                        digital marketing strategies and campaigns that generate measurable, lasting success. 
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* About Us Area end */}
        {/* Statistics Three Area start */}
        <section className="statistics-area-three bgs-cover pb-100 rel z-1">
          <div className="container">
            <div className="row justify-content-between align-items-center">
              <div className="col-lg-7">
                <div className="statistics-three-content rmb-65 wow fadeInRight delay-0-2s">
                  <div className="row justify-content-center justify-content-xl-start">
                    <div className="col-xl-9">
                      <div className="section-title mb-60">
                        <span className="sub-title mb-15">
                          Company Statistics
                        </span>
                        <h2>We’ve achieved success with global partners</h2>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                      <div className="counter-item style-two counter-text-wrap wow fadeInRight delay-0-3s">
                        <i className="flaticon-startup" />
                        <Counter end={75} />
                        <span className="counter-title">Projects completed</span>
                        <p>Successfully executed to date</p>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                      <div className="counter-item style-two counter-text-wrap wow fadeInRight delay-0-5s">
                        <i className="flaticon-global" />
                        <Counter end={88} />
                        <span className="counter-title">Global Clients</span>
                        <p>Serving a diverse clients across countries</p>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                      <div className="counter-item style-two counter-text-wrap wow fadeInRight delay-0-7s">
                        <i className="flaticon-rating" />
                        <Counter end={100} />
                        <span className="counter-title">Happy Customer</span>
                        <p>We take pride in our client satisfaction rate</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-5">
                <div className="statistics-three-image bg-squire-shape mb-30 wow fadeInLeft delay-0-3s">
                  <img
                    src="assets/images/about/STATISTICS.jpg"
                    alt="Statictics"
                  />
                  <img
                    className="image-right"
                    src="assets/images/shapes/image-right.png"
                    alt="shape"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Statistics Three Area end */}
        {/* Design Featured Start */}
        <section className="design-feature-area overflow-hidden pt-130 pb-100 text-white bgc-black-with-lighting rel z-1">
          <div className="container">
            <div className="section-title text-center mb-60 wow fadeInUp delay-0-2s">
              <span className="sub-title mb-10">Core Design Featured</span>
              <h2>What we provide for website</h2>
            </div>
            <div className="row no-gap align-items-center">
              <div className="col-lg-3">
                <div className="feature-left">
                  <div className="row">
                    <div className="col-lg-12 col-sm-6">
                      <div className="service-item style-three wow fadeInRight delay-0-2s">
                        <div className="icon">
                          <i className="flaticon-design" />
                        </div>
                        <div className="content">
                          <h4>
                            <Link href="/service-details">
                              <a>Website Creation from Scratch</a>
                            </Link>
                          </h4>
                          <Link href="/service-details">
                            <a className="more-btn">
                              <i className="fal fa-long-arrow-right" />
                            </a>
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-12 col-sm-6">
                      <div className="service-item style-three wow fadeInRight delay-0-3s">
                        <div className="icon">
                          <i className="flaticon-web-page" />
                        </div>
                        <div className="content">
                          <h4>
                            <Link href="/service-details">
                              <a>Website maintenance Services</a>
                            </Link>
                          </h4>
                          <Link href="/service-details">
                            <a className="more-btn">
                              <i className="fal fa-long-arrow-right" />
                            </a>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="feature-middle rmt-30">
                  <div className="image wow fadeInUp delay-0-2s">
                    <img
                      className="circle-text"
                      src="assets/images/shapes/TEXET.png"
                      alt="Text"
                    />
                    <img
                      className="round"
                      src="assets/images/features/WEBDESIGN.png"
                      alt="Feature Middle"
                    />
                  </div>
                  <div className="row">
                    <div className="col-sm-6">
                      <div className="service-item style-three wow fadeInUp delay-0-3s">
                        <div className="icon">
                          <i className="flaticon-online" />
                        </div>
                        <div className="content">
                          <h4>
                            <Link href="/service-details">
                              <a>eCommerce and product selling</a>
                            </Link>
                          </h4>
                          <Link href="/service-details">
                            <a className="more-btn">
                              <i className="fal fa-long-arrow-right" />
                            </a>
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="service-item style-three mt-30 wow fadeInUp delay-0-4s">
                        <div className="icon">
                          <i className="flaticon-web-programming" />
                        </div>
                        <div className="content">
                          <h4>
                            <Link href="/service-details">
                              <a>Responsive websites (UI/UX) design</a>
                            </Link>
                          </h4>
                          <Link href="/service-details">
                            <a className="more-btn">
                              <i className="fal fa-long-arrow-right" />
                            </a>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-3">
                <div className="feature-right">
                  <div className="row">
                    <div className="col-lg-12 col-sm-6">
                      <div className="service-item style-three mt-100 wow fadeInLeft delay-0-2s">
                        <div className="icon">
                          <i className="flaticon-graphic-design" />
                        </div>
                        <div className="content">
                          <h4>
                            <Link href="/service-details">
                              <a>Search Engine Optimization</a>
                            </Link>
                          </h4>
                          <Link href="/service-details">
                            <a className="more-btn">
                              <i className="fal fa-long-arrow-right" />
                            </a>
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-12 col-sm-6">
                      <div className="service-item style-three wow fadeInLeft delay-0-3s">
                        <div className="icon">
                          <i className="flaticon-user-experience" />
                        </div>
                        <div className="content">
                          <h4>
                            <Link href="/service-details">
                              <a>User Experience and Design</a>
                            </Link>
                          </h4>
                          <Link href="/service-details">
                            <a className="more-btn">
                              <i className="fal fa-long-arrow-right" />
                            </a>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="design-feature-shapes">
            <img
              className="shape dots"
              src="assets/images/shapes/slider-dots.png"
              alt="Shape"
            />
            <img
              className="shape wave-line"
              src="assets/images/shapes/feature-wave-line.png"
              alt="Shape"
            />
          </div>
        </section>
        {/* Design Featured End */}
        {/* Project Area start */}
        <RecentProjects />
        {/* Project Area end */}
        
        {/* digital media starts*/}
        <section className="design-feature-area overflow-hidden pt-130 pb-100 text-white bgc-black-with-lighting rel z-1">
          <div className="container">
            <div className="section-title text-center mb-60 wow fadeInUp delay-0-2s">
              <span className="sub-title mb-10">Core Design Featured</span>
              <h2>What we provide for Digital Media</h2>
            </div>
            <div className="row no-gap align-items-center">
              <div className="col-lg-3">
                <div className="feature-left">
                  <div className="row">
                    <div className="col-lg-12 col-sm-6">
                      <div className="service-item style-three wow fadeInRight delay-0-2s">
                        <div className="icon">
                          <i className="flaticon-design" />
                        </div>
                        <div className="content">
                          <h4>
                            <Link href="/service-details">
                              <a>Social Media Management</a>
                            </Link>
                          </h4>
                          <Link href="/service-details">
                            <a className="more-btn">
                              <i className="fal fa-long-arrow-right" />
                            </a>
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-12 col-sm-6">
                      <div className="service-item style-three wow fadeInRight delay-0-3s">
                        <div className="icon">
                          <i className="flaticon-web-page" />
                        </div>
                        <div className="content">
                          <h4>
                            <Link href="/service-details">
                              <a>Content Creation</a>
                            </Link>
                          </h4>
                          <Link href="/service-details">
                            <a className="more-btn">
                              <i className="fal fa-long-arrow-right" />
                            </a>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="feature-middle rmt-30">
                  <div className="image wow fadeInUp delay-0-2s">
                    <img
                      className="circle-text"
                      src="assets/images/shapes/text3.png"
                      alt="Text"
                    />
                    <img
                      className="round"
                      src="assets/images/features/Digital Media.png"
                      alt="Feature Middle"
                    />
                  </div>
                  <div className="row">
                    <div className="col-sm-6">
                      <div className="service-item style-three wow fadeInUp delay-0-3s">
                        <div className="icon">
                          <i className="flaticon-online" />
                        </div>
                        <div className="content">
                          <h4>
                            <Link href="/service-details">
                              <a>Search Engine Optimization</a>
                            </Link>
                          </h4>
                          <Link href="/service-details">
                            <a className="more-btn">
                              <i className="fal fa-long-arrow-right" />
                            </a>
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="service-item style-three mt-30 wow fadeInUp delay-0-4s">
                        <div className="icon">
                          <i className="flaticon-web-programming" />
                        </div>
                        <div className="content">
                          <h4>
                            <Link href="/service-details">
                              <a>Paid Advertising</a>
                            </Link>
                          </h4>
                          <Link href="/service-details">
                            <a className="more-btn">
                              <i className="fal fa-long-arrow-right" />
                            </a>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-3">
                <div className="feature-right">
                  <div className="row">
                    <div className="col-lg-12 col-sm-6">
                      <div className="service-item style-three mt-100 wow fadeInLeft delay-0-2s">
                        <div className="icon">
                          <i className="flaticon-graphic-design" />
                        </div>
                        <div className="content">
                          <h4>
                            <Link href="/service-details">
                              <a>Email Marketing</a>
                            </Link>
                          </h4>
                          <Link href="/service-details">
                            <a className="more-btn">
                              <i className="fal fa-long-arrow-right" />
                            </a>
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-12 col-sm-6">
                      <div className="service-item style-three wow fadeInLeft delay-0-3s">
                        <div className="icon">
                          <i className="flaticon-user-experience" />
                        </div>
                        <div className="content">
                          <h4>
                            <Link href="/service-details">
                              <a>Analytics and Reporting</a>
                            </Link>
                          </h4>
                          <Link href="/service-details">
                            <a className="more-btn">
                              <i className="fal fa-long-arrow-right" />
                            </a>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="design-feature-shapes">
            <img
              className="shape dots"
              src="assets/images/shapes/slider-dots.png"
              alt="Shape"
            />
            <img
              className="shape wave-line"
              src="assets/images/shapes/feature-wave-line.png"
              alt="Shape"
            />
          </div>
        </section>
        {/* digital media ends */}
        <br></br>
        <br></br>
        {/* Working Process Area start */}
        <section className="work-process-area pb-95 rel z-1">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-10">
                <div className="section-title text-center mb-55 wow fadeInUp delay-0-2s">
                  <span className="sub-title mb-15">Working Process</span>
                  <h2>How do we work ?</h2>
                </div>
              </div>
            </div>
            <div className="work-process-wrap rel z-1">
              <div className="row justify-content-between">
                <div className="col-xl-3 col-lg-5 col-sm-6">
                  <div className="work-process-item mt-30 wow fadeInUp delay-0-2s">
                    <div className="icon">
                      <span className="number">01</span>
                      <i className="flaticon-optimization" />
                    </div>
                    <h4>Info Gathering</h4>
                    <p>
                    We collect essential data and insights about your project
                    </p>
                  </div>
                </div>
                <div className="col-xl-3 col-lg-5 col-sm-6">
                  <div className="work-process-item wow fadeInUp delay-0-4s">
                    <div className="icon">
                      <span className="number">02</span>
                      <i className="flaticon-link" />
                    </div>
                    <h4>Idea Planning</h4>
                    <p>
                    Our team engages in creative brainstorming sessions to generate innovative ideas
                    </p>
                  </div>
                </div>
                <div className="col-xl-3 col-lg-5 col-sm-6">
                  <div className="work-process-item mt-55 wow fadeInUp delay-0-6s">
                    <div className="icon">
                      <span className="number">03</span>
                      <i className="flaticon-data" />
                    </div>
                    <h4>Project Analysis</h4>
                    <p>
                    We conduct a comprehensive analysis of your project, examining factors such as feasibility, scope
                    </p>
                  </div>
                </div>
                <div className="col-xl-3 col-lg-5 col-sm-6">
                  <div className="work-process-item mt-45 wow fadeInUp delay-0-8s">
                    <div className="icon">
                      <span className="number">04</span>
                      <i className="flaticon-star" />
                    </div>
                    <h4>Testing &amp; Launch</h4>
                    <p>
                    Ensuring that all aspects are executed according to plan and delivering a final product that meets your expectations.
                    </p>
                  </div>
                </div>
              </div>
              <div className="work-process-shape">
                <img
                  src="assets/images/shapes/worp-process-step.png"
                  alt="Shape"
                />
              </div>
            </div>
          </div>
        </section>
        {/* Working Process Area end */}
        {/* CTA Area start */}
        <section className="call-to-action-area rel z-2">
          <div className="container">
            <div
              className="cta-inner bgs-cover"
              style={{
                backgroundImage: "url(assets/images/background/cta-bg.jpg)",
              }}
            >
              <div className="row">
                <div className="col-xl-6">
                  <div className="cta-item wow fadeInLeft delay-0-2s">
                    <div className="icon">
                      <i className="flaticon-target" />
                    </div>
                    <h4>Have any Project On Mind ?</h4>
                    <Link href="/contact">
                      <a className="details-btn">
                        <i className="far fa-arrow-right" />
                      </a>
                    </Link>
                  </div>
                </div>
                <div className="col-xl-6">
                  <div className="cta-item wow fadeInRight delay-0-2s">
                    <div className="icon">
                      <i className="flaticon-target" />
                    </div>
                    <h4>We are here to achieve your goal</h4>
                    <Link href="/contact">
                      <a className="details-btn">
                        <i className="far fa-arrow-right" />
                      </a>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* CTA Area end */}
        {/* Pricing Two Area start */}
        {/* <section className="pricing-area-two bgc-lighter pt-240 pb-100 rel z-1">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-10">
                <div className="section-title text-center mb-55 wow fadeInUp delay-0-2s">
                  <span className="sub-title mb-15">Our Pricing Package</span>
                  <h2>Website Design Packages</h2>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-6">
                <div className="pricing-item-two wow fadeInUp delay-0-2s">
                  <h4 className="title">Basic Plan</h4>
                  <span className="badge">popular package</span>
                  <div className="pricing-inner">
                    <ul className="list-style-two">
                      <li>Landing page design (10 pages)</li>
                      <li>HTML+CSS design (12 pages)</li>
                      <li>Social Media Marketing</li>
                      <li>Domain hosting provider</li>
                      <li>Online support (24/7)</li>
                    </ul>
                    <div className="price-and-btn">
                      <div className="content">
                        <span className="price">248</span>
                        <span className="save">
                          Save<span> 25%</span>
                        </span>
                        <Link href="/pricing">
                          <a className="theme-btn style-three">
                            Choose Package{" "}
                            <i className="fas fa-angle-double-right" />
                          </a>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="pricing-item-two wow fadeInUp delay-0-4s">
                  <h4 className="title">Standard plan</h4>
                  <span className="badge">popular package</span>
                  <div className="pricing-inner">
                    <ul className="list-style-two">
                      <li>Landing page design (10 pages)</li>
                      <li>HTML+CSS design (12 pages)</li>
                      <li>Social Media Marketing</li>
                      <li>Domain hosting provider</li>
                      <li>Online support (24/7)</li>
                    </ul>
                    <div className="price-and-btn">
                      <div className="content">
                        <span className="price">352</span>
                        <span className="save">
                          Save<span> 25%</span>
                        </span>
                        <Link href="/pricing">
                          <a className="theme-btn style-three">
                            Choose Package{" "}
                            <i className="fas fa-angle-double-right" />
                          </a>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="pricing-item-two wow fadeInUp delay-0-2s">
                  <h4 className="title">golder Plan</h4>
                  <span className="badge">popular package</span>
                  <div className="pricing-inner">
                    <ul className="list-style-two">
                      <li>Landing page design (10 pages)</li>
                      <li>HTML+CSS design (12 pages)</li>
                      <li>Social Media Marketing</li>
                      <li>Domain hosting provider</li>
                      <li>Online support (24/7)</li>
                    </ul>
                    <div className="price-and-btn">
                      <div className="content">
                        <span className="price">583</span>
                        <span className="save">
                          Save<span> 25%</span>
                        </span>
                        <Link href="/pricing">
                          <a className="theme-btn style-three">
                            Choose Package{" "}
                            <i className="fas fa-angle-double-right" />
                          </a>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="pricing-item-two wow fadeInUp delay-0-4s">
                  <h4 className="title">platinum Plan</h4>
                  <span className="badge">popular package</span>
                  <div className="pricing-inner">
                    <ul className="list-style-two">
                      <li>Landing page design (10 pages)</li>
                      <li>HTML+CSS design (12 pages)</li>
                      <li>Social Media Marketing</li>
                      <li>Domain hosting provider</li>
                      <li>Online support (24/7)</li>
                    </ul>
                    <div className="price-and-btn">
                      <div className="content">
                        <span className="price">834</span>
                        <span className="save">
                          Save<span> 25%</span>
                        </span>
                        <Link href="/pricing">
                          <a className="theme-btn style-three">
                            Choose Package{" "}
                            <i className="fas fa-angle-double-right" />
                          </a>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="pricing-shapes">
            <img
              className="shape dots"
              src="assets/images/shapes/pricing-bg-dots.png"
              alt="Shape"
            />
            <img
              className="shape wave"
              src="assets/images/shapes/pricing-wave-line.png"
              alt="Shape"
            />
          </div>
        </section> */}
        {/* Pricing Two Area end */}
        {/* Testimonial Area Start */}
        <br></br>
        {/* <ClientsFeedback /> */}
        <br>
        </br>
        <br>
        </br>
        <br>
        </br>
        <br>
        </br>
        <br>
        </br>
        {/* Testimonial Area End */}
        {/* Contact Area Start */}
        <section className="contact-area overflow-hidden py-130 bgc-black-with-lighting rel z-1">
          <div className="container">
            <div className="row justify-content-between">
              <div className="col-xl-5 col-lg-6">
                <div className="contact-info-area text-white rmb-75 wow fadeInLeft delay-0-2s">
                  <div className="section-title mb-55">
                    <h2>
                      Have any project on mind! feel free contact with us or{" "}
                      <span>say hello</span>
                    </h2>
                  </div>
                  <div className="contact-info-wrap">
                    <div className="contact-info-item">
                      <div className="icon">
                        <i className="fal fa-map-marker-alt" />
                      </div>
                      <div className="content">
                        <span className="title">Location</span>
                        <b className="text">Lebanon, UAE</b>
                      </div>
                    </div>
                    <div className="contact-info-item">
                      <div className="icon">
                        <i className="far fa-envelope-open-text" />
                      </div>
                      <div className="content">
                        <span className="title">Email Address</span>
                        <b className="text">
                          <a href="mailto:info@connect-globale.com">
                            info@connect-globale.com
                          </a>
                        </b>
                      </div>
                    </div>
                    <div className="contact-info-item">
                      <div className="icon">
                        <i className="far fa-phone" />
                      </div>
                      <div className="content">
                        <span className="title">Phone Number</span>
                        <b className="text">
                          <a href="callto:+000(123)45699">(+961) 79 139 952</a>
                        </b>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-5 col-lg-6">
                <form
                  onSubmit={(e) => e.preventDefault()}
                  id="contact-area-form"
                  className="contact-area-form text-center wow fadeInRight delay-0-2s"
                  name="contact-area-form"
                  action="#"
                  method="post"
                >
                  <h4>Send us Message</h4>
                  <input
                    type="text"
                    id="full-name"
                    name="full-name"
                    className="form-control"
                    defaultValue=""
                    placeholder="Full Name"
                    required=""
                  />
                  <input
                    type="email"
                    id="blog-email"
                    name="blog-email"
                    className="form-control"
                    defaultValue=""
                    placeholder="Email Address"
                    required=""
                  />
                  <input
                    type="text"
                    id="website"
                    name="website"
                    className="form-control"
                    defaultValue=""
                    placeholder="Website"
                    required=""
                  />
                  <textarea
                    name="message"
                    id="message"
                    className="form-control"
                    rows={5}
                    placeholder="Write Message"
                    required=""
                    defaultValue={""}
                  />
                  <button type="submit" className="theme-btn">
                    Send messages <i className="fas fa-angle-double-right" />
                  </button>
                </form>
              </div>
            </div>
          </div>
          <div className="contact-shapes">
            <img
              className="shape circle"
              src="assets/images/shapes/slider-dots.png"
              alt="Shape"
            />
            <img
              className="shape dots"
              src="assets/images/shapes/contact-dots.png"
              alt="Shape"
            />
            <img
              className="shape wave-line"
              src="assets/images/shapes/contact-wave-line.png"
              alt="Shape"
            />
          </div>
        </section>
        {/* Contact Area End */}
        {/* Blog Area start */}
      </Layout>
    </Fragment>
  );
};
export default Index;
