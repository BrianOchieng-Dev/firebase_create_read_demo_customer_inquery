

import Nav from "../components/Nav";
import Swal from "sweetalert2";
import {useState} from 'react'
import '../styles/Customer.css'
import {FaPhone, FaUser} from 'react-icons/fa'
import { MdEmail } from "react-icons/md";
import { FaMessage } from "react-icons/fa6";
import { db } from "../firebase";
import { addDoc, collection } from "firebase/firestore";
export default function Customer(){
    const[name, setName] = useState('');
     const[email, setEmail] = useState('');
      const[phone, setPhone] = useState('');
       const[message, setMessage] = useState('');

       const handleCustomers = async(e) => {
        e.preventDefault()
try {
  await addDoc(collection(db, "customers"), {
    name,
    email,
    phone,
    message,
    origin: "Customer Page",
    createdAt: new Date()
  });

  Swal.fire({
    text: 'Your message has been sent successfully!',
    icon: 'success',
    confirmButtonText: 'OK'
  });

  // Reset form
  setEmail('');
  setName('');
  setPhone('');
  setMessage('');

} catch (error) {
  Swal.fire({
    text: 'An error occurred while sending your message. Please try again later.',
    icon: 'error',
    confirmButtonText: 'OK'
  }, error);

  // Reset form anyway (optional)
  
}

        }
    return(
        <>
        <Nav/>
        <section className="c-form"> 
        <div className="c-parent">
            <div className="customer">
               <h2>Get in Touch</h2> 
               <p>Thanks for stopping by!. Where you have a question, comment or just 
                want to say hi, dont be a stranger. We are here to help and we love connecting with 
                our community.
                <br></br>
                Drop us a line or use the form to send us a message and we will get back to you as soon as possible.
               </p>
               <div className="c-child">
                <div className="child-child">
                    <h3>Call Us</h3>
                    <h4> +254 780 000 000</h4>
                </div>
                <div className="child-child">
                    <h3>Email Us</h3>
                    <h4>Cul1234@gmail.com</h4>
                </div>
             
               </div>
            </div>
             <div className="customer">
            <form>
                <label for="name"><FaUser className="icon-c"/>Name</label>
                <input type="text" id="name" name="name" 
                value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" required/>
                <label for="email"><MdEmail className="icon-c" /> Email</label>
                <input type="email" id="email" name="email" 
                value={email} onChange={(e) => setEmail(e.target.value)} placeholder="johndoe1234@gmail.com" required/>
                <label for="phone"><FaPhone className="icon-c"/> Phone</label>
                <input type="tel" id="phone" name="phone" 
                value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="07XXXXXXXX" required/>
                <label for="message"><FaMessage className="icon-c"/> Message</label>
                <textarea id="message" name="message" rows="6" 
                value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Enter your message here..." required></textarea>
                <button type="submit" class="btn" onClick={handleCustomers}>Send Message</button>
            </form>
             </div>
        </div>
        </section>
        </>
    )
}