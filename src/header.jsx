

function Header() {

  function mainLogoClickHandler(){
    window.location.href = '/';
  }

  return (
    <div className="header">
        <div className="main-logo" onClick={mainLogoClickHandler}>
        </div>
        <div className="sections">
            <nav>
                <a href="/about">About</a>
                <a href="/#projects">Projects</a>
                <a href="/src/assets/marouane_cv.pdf" target="_blank" rel="noopener noreferrer">Resume</a>
            </nav>
        </div>
    </div>
  );
}

export default Header;