export default function Contact() {
  return (
    <div className="component-container">
      <div className="secondary-content-container">
        <h1>CONTACT</h1>
      </div>
      <div className="main-content-container gap">
        <div>
          <h1 className="bold-header">Calendly</h1>
          <a
            href="https://calendly.com/josephflec/30min"
            target="_blank"
            id="calendly-link"
          >
            Let's meet!
          </a>
        </div>
        <div>
          <h1 className="bold-header">Email</h1>
          <p>josephflec@gmail.com</p>
        </div>
      </div>
    </div>
  );
}
