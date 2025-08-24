import React from "react";

const ContactMe = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your message! *(੭*ˊᵕˋ)੭*");
  };

  return (
    <section id="contact" className="py-5 bg-white">
      <div className="container">
        <h2 className="text-center mb-4">Contact Me</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Name</label>
            <input type="text" className="form-control" id="name" required />
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input type="email" className="form-control" id="email" required />
          </div>
          <div className="mb-3">
            <label htmlFor="message" className="form-label">Message</label>
            <textarea className="form-control" id="message" rows="4" required></textarea>
          </div>
          <button type="submit" className="btn btn-success">Send Message</button>
        </form>
      </div>
    </section>
  );
};

export default ContactMe;
