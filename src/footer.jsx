import { Mail, Github, Linkedin, Twitter } from 'lucide-react';


function Footer() {

  function linkedinClickHandle() {
    window.location.href = "https://linkedin.com/in/marouane-fatih-b86952192";
  }

  function xClickHandle() {
    window.location.href = "https://x.com/mar1fatih";
  }

  function githubClickHandle() {
    window.location.href = "https://github.com/mar1fatih";
  }

  function emailClickHandle() {
    window.location.href = "mailto:marouanefatih631@gmail.com";
  }
  return (
    <footer className="footer">
      <div className="linked-in" onClick={linkedinClickHandle}><Linkedin size={24} /></div>
      <div className="x" onClick={xClickHandle}><Twitter size={24} /></div>
      <div className="github" onClick={githubClickHandle}><Github size={24} /></div>
      <div style={{marginRight: "150px"}} className="email" onClick={emailClickHandle}><Mail size={24} /></div>
    </footer>
  );
}

export default Footer;