import React from 'react'
import './Contact.css'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_arrow from '../../assets/white-arrow.png'
const Contact = () => {
    const [result, setResult] = React.useState("");
    const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "04a532ec-c521-494a-8a10-64f20ad463b2");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

    return (
        <div className='contact'>
            <div className="contact-col">
                <h3>Send us a message <img src={msg_icon} alt="" /></h3>
                <p>We’d love to hear from you!
                    Whether you have a question, feedback, or just want to say hello, feel free to reach out.
                    Our team is here to help and will get back to you as soon as possible.

                    <ul>
                        <li> <img src={mail_icon} alt="" />Email: support@example.com
                        </li>
                        <li> <img src={phone_icon} alt="" />Phone: +91-12345-67890</li>
                        <li><img src={location_icon} alt="" /> Address: 123 Tech Street, Bhopal, Madhya Pradesh, India</li>
                    </ul>
                    Working Hours: Monday to Friday, 9:00 AM – 6:00 PM IST
                    Or simply fill out the form below and we’ll get in touch:</p>
            </div>
          
            <div className="contact-col">
                <form onSubmit={onSubmit}>
                    <label htmlFor="">Your name</label>
                    <input type="text" name='name' placeholder='Enter your name' required />
                    <label htmlFor="">Phone Number</label>
                    <input type="tel" name="phone" placeholder='Enter your mobile nubmer' required id="" />
                    <label htmlFor="">Write your message here</label>
                    <textarea name="message" rows={6} placeholder='Enter your message' required></textarea>
                    <button type='Submit'
                        className='btn dark-btn' >Submit now</button>
                </form>
               <span>{result}</span>
            </div>
            <hr />
        </div>
    )
}

export default Contact
