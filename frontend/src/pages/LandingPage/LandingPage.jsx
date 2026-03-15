import './shared/HeroSection.css'
import './shared/ForEveryone.css'
import './shared/Features.css'
import LandingNav from '../../components/LandingNav'
import { IoPerson } from "react-icons/io5";
import { FaPenNib } from "react-icons/fa";
import { MdBusinessCenter } from "react-icons/md";
import { FaSquare } from "react-icons/fa";
import bulletContent from '../../utils/featureBullets';
import LandingFooter from '../../components/LandingFooter'

export default function LandingPage() {
    return (
        <div className='landing-page'>
            <div className="blue-box"></div>
            <div className="container">
                <LandingNav />
                <div className="main">
                    <div id="top">
                        <div className="hero-description">
                            <div className="heading">
                                <h1>Where every post tells a story.</h1>
                                <p>This is the platform for creating, marketing, socializing, and more. Free for all social media content createors to use!</p>
                            </div>
                            <div className="hero-buttons">
                                <button id='heroBtn'>start you journey</button>
                                <button id='showFeaturesBtn'>see features</button>
                            </div>
                        </div>
                        <div className='image-container'>
                            <img src="/image1.jpg" alt="person1" />
                            <img src="/image2.jpg" alt="person2" />
                            <div className="group one">
                                <img src="/group.png" alt="group" />
                            </div>
                            <div className="group two">
                                <img src="/group.png" alt="group" />
                            </div>
                        </div>
                    </div>
                    <div id="forEveryone">
                        <div className="heading">
                            Whether you're scrolling, sharing, or building a brand — this feed tool works for everyone, at every level.
                        </div>
                        <div className="cards">
                            <div id="individuals">
                                <div className="logo">
                                    <IoPerson size={30} />
                                </div>
                                <div className="content">
                                    <h4>for individuals</h4>
                                    <p>Stay connected with the people who matter. Manage your personal social feeds in one place — no clutter, no noise, just the content you care about.</p>
                                </div>
                            </div>
                            <div id="creators">
                                <div className="logo">
                                    <FaPenNib size={30} />
                                </div>
                                <div className="content">
                                    <h4>for creators</h4>
                                    <p>Grow your audience with confidence. Schedule posts, track engagement, and keep your content consistent across every platform — all from a single dashboard.</p>
                                </div>
                            </div>
                            <div id="professionals">
                                <div className="logo">
                                    <MdBusinessCenter size={30} />
                                </div>
                                <div className="content">
                                    <h4>for professionals</h4>
                                    <p>Build your personal brand and stay ahead in your industry. Share insights, engage with your network, and position yourself as the expert you already are.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div id="features">
                        <div className="feature-content">
                            <h4>There are 80+ Pre-Designed Templates Ready to Use</h4>
                            <p>Many design choices make it free for you to make a different design every time you post. There are 80+ designs with 10+ different layouts. Each layout has several designs with the same theme, just need to focus on the content!</p>
                            <div className="bullet-content">
                                {
                                    bulletContent.map(bullets => (
                                        <div className="bullet" key={bullets.title}>
                                            <FaSquare className='square-icon' />
                                            <p className="content">
                                                <span>{bullets.title}:</span>
                                                {` ${bullets.content}`}
                                            </p>
                                        </div>
                                    ))
                                }
                            </div>
                        </div>
                        <div className="feature-images">
                            <img src="/feature-images/feature-image.jpg" id='img1' />
                            <img src="/feature-images/feature-image2.jpg" id='img2' />
                            <img src="/feature-images/feature-image3.jpg" id='img3' />
                        </div>
                    </div>
                </div>
            </div>
            <LandingFooter />
        </div>
    )
}