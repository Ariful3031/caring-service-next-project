import React from 'react'
import { useState } from 'react'

const ContactForm = () => {
    const [formData, setFormData] = useState({
            first: "",
            number: "",
            email: "",
            service: "",
            message: "",
        });
    
        const [loading, setLoading] = useState(false);
        const [status, setStatus] = useState(null);
    
        const handleChange = (e) => {
            setFormData({
                ...formData,
                [e.target.name]: e.target.value,
            });
        };
    
        const handleSubmit = async (e) => {
            e.preventDefault();
            setLoading(true);
            setStatus(null);
    
            // try {
            //   const res = await fetch("/api/contact", {
            //     method: "POST",
            //     body: JSON.stringify(formData),
            //   });
    
            //   const data = await res.json();
    
            //   if (res.ok) {
            //     setStatus("success");
            //     setFormData({
            //       first: "",
            //       last: "",
            //       email: "",
            //       message: "",
            //     });
            //   } else {
            //     setStatus("error");
            //   }
            // } catch (error) {
            //   setStatus("error");
            // }
            console.log(formData)
            alert('succesful send message')
            setFormData({
                first: "",
                number: "",
                email: "",
                service: "",
                message: "",
            });
            setLoading(false);
          
        };
    return (
        <div>
            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">

                {/* Name */}
                <div>
                    <label className="font-medium">
                        Name <span className="text-red-500">*</span>
                    </label>
                    <div className="">
                        <input
                            type="text"
                            name="first"
                            placeholder="First"
                            value={formData.first}
                            onChange={handleChange}
                            required
                            className="w-full mt-2 border rounded-md p-3 focus:ring-2 focus:ring-teal-500 outline-none"
                        />
                     
                    </div>
                </div>

                {/* Email */}
                <div>
                    <label className="font-medium">
                        Email <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full mt-2 border rounded-md p-3 focus:ring-2 focus:ring-teal-500 outline-none"
                    />
                </div>
                {/* Number */}
                <div>
                    <label className="font-medium">
                        Number <span className="text-red-500">*</span>
                    </label>
                    <div className="">
                          <input
                            type="number"
                            name="number"
                            placeholder="Phone Number"
                            value={formData.number}
                            onChange={handleChange}
                            required
                            className="w-full mt-2 border rounded-md p-3 focus:ring-2 focus:ring-teal-500 outline-none"
                        />
                     
                    </div>
                </div>

                

                {/* Service Select */}
                <div>
                    <label className="font-medium">
                        Select Service <span className="text-red-500">*</span>
                    </label>
                    <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="w-full mt-2 border rounded-md p-3 focus:ring-2 focus:ring-teal-500 outline-none"
                    >
                        <option value="">Select Service</option>
                        <option value="child-care">Child Care</option>
                        <option value="old-care">Old Age Care</option>
                        <option value="nursing">Nursing Service</option>
                        <option value="home-care">Home Care</option>
                    </select>
                </div>

                {/* Message */}
                <div>
                    <label className="font-medium">
                        Your Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        name="message"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className="w-full mt-2 border rounded-md p-3 focus:ring-2 focus:ring-teal-500 outline-none"
                    />
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    className="btn-gradient"
                >
                    Send Message
                </button>

            </form>
        </div>
    )
}

export default ContactForm