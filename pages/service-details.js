import Link from "next/link";
import { useState } from "react";
import { Accordion } from "react-bootstrap";
import OxencyAccordion from "../src/components/OxencyAccordion";
import ProgressBar from "../src/components/ProgressBar";
import Layout from "../src/layout/Layout";
import PageBanner from "../src/layout/PageBanner";
const faqsData = [
  {
    title: "What is Digital Marketing Agency ?",
    dec: "Digital marketing is any kind of marketing that is geared towards smartphones, laptops, tablets and basically any other device that is capable of connecting to Wi-Fi",
  },
  {
    title: "What services do you provide ?",
    dec: "Fortunately, we aren’t just designers and developers here we are writer strategists, techs and creatives working towards the same end goal our client’s success. As a full-service digital marketing agency",
  },
  {
    title: "Do I really need a website ?",
    dec: "Yes! Word of mouth can be great, but a majority of consumers find and research companies online before making any purchases. An online presence gives your company credibility and boosts brand awareness",
  },
  {
    title: "How can Connect Media help my business?",
    dec: "Our agency can help your business increase its online presence, attract more customers, improve brand visibility, and ultimately boost sales and revenue through targeted digital marketing strategies.",
  },
];
const ServicesDetails = () => {
  const [active, setActive] = useState(`collapse0`);
  const onClick = (value) => {
    setActive(value === active ? "" : value);
  };
  return (
    <Layout>
      <PageBanner
        titleHtml={`Our Services`}
        titleText="Our Services"
      />
      <section className="what-we-offer my-130 rel z-1">
        <div className="container">
          <div className="row justify-content-between align-items-center">
            <div className="col-xl-5 col-lg-6">
              <div className="what-we-offer-left mb-30 rmb-65 wow fadeInRight delay-0-2s">
                <div className="section-title mb-25">
                  <span className="sub-title style-two mb-15">
                    What We Offer
                  </span>
                  <h2>
                  Connect Media has the experience and professionals to build a 
                  custom website and use multiple digital marketing strategy.
                  </h2>
                </div>
                <p>
                  10 Years Of Experience In Digital Marketing Solutions
                </p>
                <Link href="/about">
                  <a className="theme-btn mt-15">
                    Learn More <i className="fas fa-angle-double-right" />
                  </a>
                </Link>
              </div>
            </div>
            <div className="col-xl-5 col-lg-6">
              <div className="what-we-offer-right wow fadeInLeft delay-0-2s">
                <p>
                We believe in ideas, support people’s journeys and push them to keep on
                trying so that they do what they want to do with passion, feel happy in
                the process and fulfilled from the experience. 
                we are experts in accelerating business growth through intelligent design and marketing.
                </p>
                <ul className="list-style-four pt-5">
                  <li>Social Media Management</li>
                  <li>Web Development</li>
                  <li>Search engine optimization</li>
                  <li>Content Creation</li>
                  <li>Marketing strategies</li>
                  <li>Mobile App development</li>
                  <li>Video and Photoshooting</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* What We Offer Area end */}
      {/* Features Area start */}
      <section className="features-area-seven pb-100 rel z-1">
        <div className="container">
          <div className="row row-cols-xl-5 row-cols-md-3 row-cols-sm-2 row-cols-1 justify-content-center">
            <div className="col">
              <div className="feature-item-seven mt-30 wow fadeInUp delay-0-2s">
                <div className="icon">
                  <i className="flaticon-idea" />
                </div>
                <h5>Make Strategy</h5>
                <p>
                  Define objective brand Plans, keyword research &amp;
                  positioning strategy
                </p>
              </div>
            </div>
            <div className="col">
              <div className="feature-item-seven color-two wow fadeInUp delay-0-2s">
                <div className="icon">
                  <i className="flaticon-graphic-design" />
                </div>
                <h5>Website Design</h5>
                <p>
                  We settle on some initial design drafts for website &amp;
                  choose one concept
                </p>
              </div>
            </div>
            <div className="col">
              <div className="feature-item-seven color-three mt-40 wow fadeInUp delay-0-2s">
                <div className="icon">
                  <i className="flaticon-coding-2" />
                </div>
                <h5>Development</h5>
                <p>
                  To make the content, information architecture, visual design
                  all work
                </p>
              </div>
            </div>
            <div className="col">
              <div className="feature-item-seven color-four wow fadeInUp delay-0-2s">
                <div className="icon">
                  <i className="flaticon-checklist" />
                </div>
                <h5>Project Testing</h5>
                <p>
                  Our team of experts are always available for any updates you
                  may need
                </p>
              </div>
            </div>
            <div className="col">
              <div className="feature-item-seven color-five mt-40 wow fadeInUp delay-0-2s">
                <div className="icon">
                  <i className="flaticon-goal" />
                </div>
                <h5>Project Launch</h5>
                <p>
                We bring your vision to life with precision and enthusiasm
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* cec crm and more*/}
          <section className="what-we-offer my-130 rel z-1">
      <div className="container">
        <div className="row justify-content-between align-items-center">
          
          {/* Left Column - CEC */}
          <div className="col-xl-5 col-lg-6">
            <div className="what-we-offer-left mb-30 rmb-65 wow fadeInRight delay-0-2s">
              <div className="section-title mb-25">
                <span className="sub-title style-two mb-15">CEC</span>
                <h2>Connect E-commerce</h2>
              </div>
              <p>
                CEC is our all-in-one solution for e-commerce businesses looking
                to drive online sales. It includes a complete ecosystem with mobile apps 
                for the App Store and Play Store, along with a website, dashboard, and add-ons.
              </p>
            </div>
          </div>

          {/* Right Column - CPM */}
          <div className="col-xl-5 col-lg-6">
            <div className="what-we-offer-right mb-30 rmb-65 wow fadeInLeft delay-0-2s">
              <div className="section-title mb-25">
                <span className="sub-title style-two mb-15">CPM</span>
                <h2>Connect Property System</h2>
              </div>
              <p>
                CPM (Connect Property Management) is your all-in-one solution to streamline real estate operations.
                It offers centralized management for properties, contracts, and payments, along with automated rent tracking
                and detailed reporting to keep your business running efficiently.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
    <section className="what-we-offer my-130 rel z-1">
  <div className="container">
    <div className="row justify-content-between align-items-center">
      
      {/* Left Column - CEC */}
      <div className="col-xl-5 col-lg-6">
        <div className="what-we-offer-left mb-30 rmb-65 wow fadeInRight delay-0-2s">
          <div className="section-title mb-25">
            <span className="sub-title style-two mb-15">Menu</span>
            <h2>Restaurant Menu</h2>
          </div>
          <p>
          A modern digital menu for restaurants. 
          Not only it shows the menu, but it also lets the customers fully customise 
          their order from size to even delivery or dine in, then directly send the order on WhatsApp.
          </p>
        </div>
      </div>

      {/* Right Column - CPM */}
      <div className="col-xl-5 col-lg-6">
        <div className="what-we-offer-right mb-30 rmb-65 wow fadeInLeft delay-0-2s">
          <div className="section-title mb-25">
            <span className="sub-title style-two mb-15">POS</span>
            <h2>Point of Sale</h2>
          </div>
          <p>
          A user-friendly POS system designed to simplify your sales process, 
          offering a wide range of reports, advanced accounting features, 
          real-time inventory management, and a suite of customizable add-ons to 
          support various business operations and scale with your growth.
          </p>
        </div>
      </div>

    </div>
  </div>
</section>

      {/* Features Area end */}
      {/* digital media Area start */}
      <section className="responsive-design-area mb-130 rel z-1">
        <div className="container">
          <div className="row large-gap align-items-center">
            <div className="col-lg-6">
              <div className="responsive-design-content rmb-65 wow fadeInLeft delay-0-2s">
                <div className="section-title mb-25">
                  <span className="sub-title style-two mb-15">
                    Social Media Management
                  </span>
                  <h2>Boost Your Brand with Expert Social Media Management</h2>
                </div>
                <p>
                Elevate your brand's online presence with our comprehensive social media management services.
                From content creation to community engagement, we help you maximize your social media potential.
                </p>
                <ul className="list-style-four pt-5 pb-30">
                  <li>Strategic Planning</li>
                  <li>Engaging Content</li>
                  <li>Performance Tracking</li>
                </ul>
                <Link href="/about">
                  <a className="theme-btn style-two mt-15">
                    Learn More <i className="fas fa-angle-double-right" />
                  </a>
                </Link>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="responsive-design-image wow fadeInRight delay-0-2s">
                <img
                  src="assets/images/about/socialmedia.jpg"
                  alt="Responsive Design"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* socia media Area end */}
      {/* What We Offer Two Area start */}
      <section className="what-we-offer-two mb-130 rel z-1">
        <div className="container">
          <div className="row large-gap align-items-center">
            <div className="col-lg-6">
              <div className="what-we-offer-image rmb-65 wow fadeInRight delay-0-2s">
                <img
                  src="assets/images/about/WordPressdesign.png"
                  alt="What We Offer"
                />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="what-we-offer-content wow fadeInLeft delay-0-2s">
                <div className="section-title mb-25">
                  <span className="sub-title style-two mb-15">
                    What We Offer
                  </span>
                  <h2>We offer complete WordPress Website design</h2>
                </div>
                <p>
                  The easy-to-use, search engine friendly, flexible development
                  platform is currently used on over 50% of all websites.
                  WordPress provides a user friendly content mana gement system
                  (CMS), that allows you to easily make changes on the fly
                </p>
                <ul className="list-style-four pt-5 pb-30">
                  <li>Easy to edit &amp; Search engine friendly</li>
                  <li>Highly customizable</li>
                  <li>Most popular CMS in the world</li>
                </ul>
                <Link href="/about">
                  <a className="theme-btn mt-15">
                    Learn More <i className="fas fa-angle-double-right" />
                  </a>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* What We Offer Two Area end */}
      {/* Responsive Design Area start */}
      <section className="responsive-design-area mb-130 rel z-1">
        <div className="container">
          <div className="row large-gap align-items-center">
            <div className="col-lg-6">
              <div className="responsive-design-content rmb-65 wow fadeInLeft delay-0-2s">
                <div className="section-title mb-25">
                  <span className="sub-title style-two mb-15">
                    App development
                  </span>
                  <h2>Mobile App Solutions by Connect Media</h2>
                </div>
                <p>
                Unlock the full potential of your business with our custom mobile app development services. 
                Our team of experienced developers is dedicated to creating innovative, 
                user-friendly mobile applications that cater to your unique needs and objectives.
                </p>
                <ul className="list-style-four pt-5 pb-30">
                  <li>Tailored Solutions</li>
                  <li>Seamless User Experience</li>
                  <li>Ongoing Support</li>
                </ul>
                <Link href="/about">
                  <a className="theme-btn style-two mt-15">
                    Learn More <i className="fas fa-angle-double-right" />
                  </a>
                </Link>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="responsive-design-image wow fadeInRight delay-0-2s">
                <img
                  src="assets/images/about/web.jpg"
                  alt="Responsive Design"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Responsive Design Area end */}
      {/* CTA Two Area start */}
      <section
        className="cta-two bgc-primary bgs-cover text-white py-75 rel z-1"
        style={{ backgroundImage: "url(assets/images/background/cta-two.png)" }}
      >
        <div className="container">
          <div className="row large-gap align-items-center">
            <div className="col-lg-5">
              <div className="cta-two-image rmb-65 wow fadeInRight delay-0-2s">
                <img src="assets/images/about/cta.png" alt="CTA" />
              </div>
            </div>
            <div className="col-lg-7">
              <div className="cta-two-content-two wow fadeInLeft delay-0-2s">
                <div className="section-title mb-25">
                  <h2>Smart Growth Strategies</h2>
                </div>
                <p>
                We develop tailored plans to increase sales, attract new customers, 
                strengthen loyalty, and even capture the attention of your competitors’ audience.
                </p>
                <Link href="/contact">
                  <a className="theme-btn style-three white-btn mt-15">
                    Create Your Website{" "}
                    <i className="fas fa-angle-double-right" />
                  </a>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Two Area end */}
      {/* Support & Marketing Area start */}
      <section className="support-marketing-area py-130 rel z-1">
        <div className="container">
          <div className="row large-gap justify-content-between align-items-center">
            <div className="col-lg-6">
              <div className="support-marketing-progress rmb-65 wow fadeInUp delay-0-4s">
                <div className="section-title mb-35">
                  <span className="sub-title style-two mb-15">
                    Support &amp; Marketing
                  </span>
                  <h2>Marketing to Support Your Web Design</h2>
                </div>
                <p>
                  Fortunately, we aren’t just designers and developers here—we
                  are writers, strategists, techs and creatives, all working
                  towards the same end goal: our client’s success. As a
                  full-service digital marketing agency
                </p>
                <div className="circle-counter">
                  <div className="circle-progress-item">
                    <ProgressBar value={89} color="#3180fc" />
                    <h5>SEO Service</h5>
                  </div>
                  <div className="circle-progress-item">
                    <ProgressBar value={76} color="#f1b000" />
                    <h5>Copywriting</h5>
                  </div>
                  <div className="circle-progress-item">
                    <ProgressBar value={63} color="#16b4f2" />
                    <h5>PPC</h5>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="support-marketing-list wow fadeInUp delay-0-2s">
                <ul className="list-style-one">
                  <li>
                    <div className="content">
                      <h5>SEO Services</h5>
                      <p>
                        If {`you're`} looking to command market your online you
                        need comprehensive SEO strategy
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className="content">
                      <h5>Copywriting</h5>
                      <p>
                        Amplify your brand and control the conversation with a
                        strategic content marketing strategy
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className="content">
                      <h5>Pay per click</h5>
                      <p>
                        PPC management is all about delivering the right ad to
                        your future customers at the exact
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Support & Marketing Area start */}
      {/* FAQs Area start */}
      <section className="faqs-area pb-130 rel z-1">
        <div className="container">
          <div className="row large-gap justify-content-between align-items-center">
            <div className="col-lg-6">
              <div className="faq-images rmb-65 rel">
                <div className="row">
                  <div className="col-6 col-small">
                    <img
                      className="image-one wow fadeInUp delay-0-2s"
                      src="assets/images/faqs/Artboard1.png"
                      alt="FAQs"
                    />
                    <img
                      className="image-two wow fadeInUp delay-0-4s"
                      src="assets/images/faqs/Artboard2.png"
                      alt="FAQs"
                    />
                  </div>
                  <div className="col-6 col-small">
                    <img
                      className="image-three mt-95 wow fadeInUp delay-0-6s"
                      src="assets/images/faqs/Artboard3.png"
                      alt="FAQs"
                    />
                    <div className="year-of-experience wow zoomIn delay-0-6s">
                      <span className="number">10</span>
                      Years Of Web Experience
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="faq-content wow fadeInRight delay-0-2s">
                <div className="section-title mb-40">
                  <span className="sub-title style-two mb-15">Faqs</span>
                  <h2>Asked Questions about Our Agency</h2>
                </div>
                <Accordion
                  defaultActiveKey="collapse0"
                  className="accordion"
                  id="faq-accordion"
                >
                  {faqsData.map((faq, i) => (
                    <OxencyAccordion
                      dec={faq.dec}
                      event={`collapse${i}`}
                      key={i}
                      title={faq.title}
                      onClick={() => onClick(`collapse${i}`)}
                      active={active}
                    />
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* FAQs Area end */}
    </Layout>
  );
};
export default ServicesDetails;
