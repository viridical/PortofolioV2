import { ArrowUpRight } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="about section">
      <div className="about-content reveal">
        <div className="about-photo">
          <img src="/Viridical.jpeg" alt="Viridical" />
          <span>LLUXIESC</span>
        </div>

        <div className="about-details">
          <div className="about-introduction">
            <div className="about-block">
              <h3>Who am I?</h3>
              <p>
                I'm Viridical, a Fullstack Developer who enjoys turning ideas into functional digital products that solve real-world problems.
              </p>
              <p>
                I combine technology, creativity, and problem-solving to build applications that are practical and easy to use.
              </p>
              <p>
                I'm always looking to learn, improve my skills, and create better digital experiences through every project.
              </p>
                
            </div>

            <div className="about-block">
              <h3>My Approach</h3>
              <p>
                I'm detail-oriented, especially when it comes to visual design. I pay attention to every element, from spacing and alignment to colors and consistency.
              </p>
              <p>
                I believe a good interface should look polished while remaining functional, intuitive, and responsive.
              </p>
              <p>
                I continuously review and refine my work to ensure every detail contributes to a better user experience
              </p>
            </div>
          </div>

          <div className="personal-details">
            <div className="personal-heading">
              <h3>Personal Details</h3>
            </div>

            <div className="personal-grid">
              <div className="personal-column">
                <div className="personal-item">
                  <span>FULL NAME</span>
                  <p>Viridical Iveniar Savantrich Darwanto</p>
                </div>

                <div className="personal-item">
                  <span>PHONE</span>
                  <p>+62 851-7120-1182</p>
                </div>
              </div>

              <div className="personal-column">
                <div className="personal-item">
                  <span>EMAIL</span>
                  <p>viridicald@gmail.com / me@viridical.my.id</p>
                </div>

                <div className="personal-item">
                  <span>LOCATION</span>
                  <p>Kota Depok, Jawa Barat</p>
                </div>
              </div>
            </div>

            <a href="#projects" className="about-link">
              EXPLORE MY WORK
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
