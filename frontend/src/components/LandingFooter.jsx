import './LandingFooter.css'

export default function LandingFooter() {
    const year = new Date().getFullYear()
    return (
        <footer className='footer'>
            <div className="footer-background"></div>
            <div className="footer-container">
                <div className="footer-top">
                    <div className="company-details">
                        <img src="/business.png" alt="logo" />
                        <h4>get social</h4>
                        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vel quae cumque totam similique recusandae iste dolor, earum commodi, ducimus quam, deleniti optio molestias.</p>
                    </div>
                    <div className="footer-links-container">
                        <div className="links-column">
                            <h5>company</h5>
                            <ul>
                                <li className="link">
                                    <a href="#">about</a>
                                </li>
                                <li className="link">
                                    <a href="#">contact</a>
                                </li>
                                <li className="link">
                                    <a href="#">privacy policy</a>
                                </li>
                                <li className="link">
                                    <a href="#">terms & conditions</a>
                                </li>
                                <li className="link">
                                    <a href="#">help</a>
                                </li>
                            </ul>
                        </div>
                        <div className="links-column">
                            <h5>get in touch</h5>
                            <ul>
                                <li className="link">
                                    <a href="#">twitter</a>
                                </li><li className="link">
                                    <a href="#">facebook</a>
                                </li><li className="link">
                                    <a href="#">instagram</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <p className="copyright">copyright © {year} — connect limitlessly</p>
            </div>
        </footer>
    )
}