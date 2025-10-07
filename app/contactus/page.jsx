'use client'
import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare, User, AtSign, FileText, AlertCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';

export default function ContactUsPage() {
  const { formState: { errors }, handleSubmit, register } = useForm();

  const [errorsmsg, setErrorsmsg] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      info: '123 Pet Street, Animal City',
      subInfo: 'CA 90210, United States',
      color: 'bg-green',
      link: 'https://maps.google.com'
    },
    {
      icon: Phone,
      title: 'Call Us',
      info: '+1 (555) 123-4567',
      subInfo: 'Mon-Fri, 9AM-6PM',
      color: 'bg-lightGreen',
      link: 'tel:+15551234567'
    },
    {
      icon: Mail,
      title: 'Email Us',
      info: 'hello@pawshub.com',
      subInfo: 'We reply within 24hrs',
      color: 'bg-green',
      link: 'mailto:hello@pawshub.com'
    },
    {
      icon: Clock,
      title: 'Working Hours',
      info: 'Mon - Fri: 9AM - 6PM',
      subInfo: 'Sat - Sun: 10AM - 4PM',
      color: 'bg-lightGreen',
      link: null
    }
  ];

  const faqs = [
    {
      question: 'What is your return policy?',
      answer: 'We offer a 30-day money-back guarantee on all products.'
    },
    {
      question: 'Do you offer free shipping?',
      answer: 'Yes! Free shipping on all orders over $50.'
    },
    {
      question: 'Are your products veterinarian approved?',
      answer: 'Absolutely! All our products are certified and vet-approved.'
    }
  ];

  const onsubmit = (e) => {
    console.log(e, "eform");
  }

  return (
    <div className="min-h-screen bg-light">
      <div className="relative bg-green py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-cream rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-lightGreen rounded-full"></div>
          <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-cream rounded-full"></div>
        </div>

        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-cream text-green px-6 py-3 rounded-full text-sm font-semibold mb-6">
            <MessageSquare size={20} />
            Get In Touch
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-light mb-6">
            We'd Love to Hear
            <span className="block mt-2">From You</span>
          </h1>
          <p className="text-xl text-light max-w-2xl mx-auto opacity-90">
            Have questions about our products? Need help with your order? Our friendly team is here to help!
          </p>
        </div>
      </div>

      <div className="relative -mt-16 px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={index}
                  className="bg-cream rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 cursor-pointer"
                  onClick={() => item.link && window.open(item.link, '_blank')}
                >
                  <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center mb-4`}>
                    <IconComponent size={28} className="text-light" />
                  </div>
                  <h3 className="text-lg font-bold text-black mb-2">{item.title}</h3>
                  <p className="text-black font-medium mb-1">{item.info}</p>
                  <p className="text-black text-sm opacity-70">{item.subInfo}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="bg-cream rounded-3xl p-8 shadow-xl">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-black mb-3">Send Us a Message</h2>
                <p className="text-black opacity-70">Fill out the form below and we'll get back to you as soon as possible</p>
              </div>

              {submitSuccess && (
                <div className="bg-green text-light rounded-2xl p-4 mb-6 flex items-center gap-3">
                  <CheckCircle2 size={24} />
                  <div>
                    <p className="font-semibold">Message sent successfully!</p>
                    <p className="text-sm opacity-90">We'll get back to you within 24 hours.</p>
                  </div>
                </div>
              )}

              {/* Send Message form */}
              <form onSubmit={handleSubmit(onsubmit)} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-black font-semibold mb-2">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-green" />
                      <input
                        type="text"
                        {...register('firstName', { required: { value: true, message: "First Name is required" } })}
                        className={`w-full pl-12 pr-4 py-3 bg-light border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-green transition-all ${errors.firstName ? 'border-red-500' : 'border-transparent'
                          }`}
                        placeholder="John"
                      />
                    </div>
                    {errors.firstName && (
                      <div className="flex items-center gap-2 mt-2 text-red-500 text-sm">
                        <AlertCircle size={16} />
                        <span>{errors.firstName.message}</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-black font-semibold mb-2">
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-green" />
                      <input
                        type="text"
                        {...register('lastName', { required: { value: true, message: "Last Name is required" } })}
                        className={`w-full pl-12 pr-4 py-3 bg-light border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-green transition-all ${errors.lastName ? 'border-red-500' : 'border-transparent'
                          }`}
                        placeholder="Doe"
                      />
                    </div>
                    {errors.lastName && (
                      <div className="flex items-center gap-2 mt-2 text-red-500 text-sm">
                        <AlertCircle size={16} />
                        <span>{errors.lastName.message}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-black font-semibold mb-2">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <AtSign size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-green" />
                      <input
                        type="email"
                        {...register('email', { required: { value: true, message: "Email is required" } })}
                        className={`w-full pl-12 pr-4 py-3 bg-light border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-green transition-all ${errors.email ? 'border-red-500' : 'border-transparent'
                          }`}
                        placeholder="john@example.com"
                      />
                    </div>
                    {errors.email && (
                      <div className="flex items-center gap-2 mt-2 text-red-500 text-sm">
                        <AlertCircle size={16} />
                        <span>{errors.email.message}</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-black font-semibold mb-2">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-green" />
                      <input
                        type="tel"
                        inputMode="tel"
                        {...register('phone', {
                          required: 'Phone no. is required',
                          pattern: {
                            value: /^[0-9+\-\s()]+$/,
                            message: 'Invalid phone number',
                          },
                          validate: value => {
                            const digits = (value || '').replace(/\D/g, '');
                            return digits.length >= 10 || 'Phone must have at least 10 digits';
                          },
                        })}
                        className={`w-full pl-12 pr-4 py-3 bg-light border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-green transition-all ${errors.phone ? 'border-red-500' : 'border-transparent'}`}
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                    {errors.phone && (
                      <div className="flex items-center gap-2 mt-2 text-red-500 text-sm">
                        <AlertCircle size={16} />
                        <span>{errors.phone.message}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-black font-semibold mb-2">
                    Pet Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="petType"
                    className={`w-full px-4 py-3 bg-light border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-green transition-all ${errors.petType ? 'border-red-500' : 'border-transparent'
                      }`}
                  >
                    <option value="">Select your pet type</option>
                    <option value="dog">Dog</option>
                    <option value="cat">Cat</option>
                    <option value="bird">Bird</option>
                    <option value="fish">Fish</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.petType && (
                    <div className="flex items-center gap-2 mt-2 text-red-500 text-sm">
                      <AlertCircle size={16} />
                      <span>{errors.petType}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-black font-semibold mb-2">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <FileText size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-green" />
                    <input
                      type="text"
                      {...register('subject', { required: { value: true, message: "Subject is required" } })}
                      className={`w-full pl-12 pr-4 py-3 bg-light border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-green transition-all ${errors.subject ? 'border-red-500' : 'border-transparent'
                        }`}
                      placeholder="How can we help you?"
                    />
                  </div>
                  {errors.subject && (
                    <div className="flex items-center gap-2 mt-2 text-red-500 text-sm">
                      <AlertCircle size={16} />
                      <span>{errors.subject.message}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-black font-semibold mb-2">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    {...register('message', { required: { message: "Message is requires" } })}
                    rows="5"
                    className={`w-full px-4 py-3 bg-light border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-green transition-all resize-none ${errors.message ? 'border-red-500' : 'border-transparent'
                      }`}
                    placeholder="Tell us more about your inquiry..."
                  ></textarea>
                  <div className="flex justify-between items-center mt-2">
                    {errors.message ? (
                      <div className="flex items-center gap-2 text-red-500 text-sm">
                        <AlertCircle size={16} />
                        <span>{errors.message.message}</span>
                      </div>
                    ) : (
                      <div></div>
                    )}
                    {/* <span className={`text-sm ${formData.message.length > 500 ? 'text-red-500' : 'text-black opacity-70'}`}>
                      {formData.message.length}/500
                    </span> */}
                  </div>
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="w-full bg-green text-light py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-3 hover:shadow-xl transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-light border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-cream rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-black mb-6">Quick Questions?</h3>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="bg-light rounded-xl p-4">
                    <h4 className="font-bold text-black mb-2">{faq.question}</h4>
                    <p className="text-black text-sm opacity-70">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-green rounded-3xl p-8 shadow-xl text-light">
              <Clock size={32} className="mb-4" />
              <h3 className="text-2xl font-bold mb-4">Support Hours</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="font-semibold">9AM - 6PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday - Sunday</span>
                  <span className="font-semibold">10AM - 4PM</span>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-light/20">
                <p className="text-sm opacity-90">
                  💬 Live chat available during business hours
                </p>
              </div>
            </div>

            <div className="bg-cream rounded-3xl overflow-hidden shadow-xl">
              <div className="aspect-square bg-lightGreen flex items-center justify-center">
                <MapPin size={48} className="text-green" />
              </div>
              <div className="p-6">
                <h4 className="font-bold text-black mb-2">Visit Our Store</h4>
                <p className="text-black text-sm opacity-70">
                  Come say hello! We'd love to meet you and your furry friends.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}