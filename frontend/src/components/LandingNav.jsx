import './LandingNav.css'

export default function LandingNav() {
    return (
        <div className="header">
            <div className="logo-container">
                <img src="/business.png" alt="logo" />
                get social
            </div>
            <nav className="nav-container">
                <ul className="nav-links">
                    <li className="link">
                        <a href="#top">top</a>
                    </li>
                    <li className="link">
                        <a href="#forEveryone">for everyone</a>
                    </li>
                    <li className="link">
                        <a href="#features">features</a>
                    </li>
                    <li className="link">
                        <a href="#review">review</a>
                    </li>
                </ul>
            </nav>
            <div className="btn-container">
                <button className='signup-btn'>sign up</button>
            </div>
        </div>
    )
}
