const Header = () => {
    return (
        <header className="header">
            <div className="logo-container">
                <img
                    src="https://img.magnific.com/premium-vector/food-ordering-app-logo-with-points-fork-shapes-center_666184-195.jpg?semt=ais_hybrid&w=740&q=80"
                    alt="Food Villa Logo"
                />
            </div>

            <nav className="nav-items" aria-label="Main navigation">
                <ul>
                    <li><a href="#home">Home</a></li>
                    <li><a href="#about">About Usss</a></li>
                    <li><a href="#contact">Contact Us</a></li>
                    <li><a href="#cart">Cart</a></li>
                </ul>
            </nav>
        </header>
    );
};

export default Header