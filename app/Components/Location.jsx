import { Phone } from 'lucide-react'
import React from 'react'

const Location = () => {
    return (
        <div>
            <section className="bg-light">
                <div className="container mx-auto py-8 px-4 sm:px-6 lg:py-20 lg:px-8">
                    <div className="max-w-2xl lg:max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-extrabold text-gray-900" id="contactUs">Visit Our Location</h2>
                        <p className="mt-3 text-lg text-gray-500">Let us serve you the best</p>
                    </div>
                    <div className="mt-8 lg:mt-20">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <div className="max-w-full mx-auto rounded-lg overflow-hidden">
                                    <div className="border-t border-gray-200 px-6 py-4">
                                        <h3 className="text-lg font-bold text-gray-900">Contact</h3>
                                        <p className="mt-1 font-bold text-gray-600"><a href="tel:+123">Phone: +91
                                            123456789</a></p>
                                        <a className="flex m-1" href="tel:+919823331842">
                                            <div className="flex-shrink-0">
                                                <div
                                                    className="flex items-center justify-between h-10 w-30 rounded-md bg-green text-white p-2">
                                                    {/* Heroicon name: phone */}
                                                    <Phone className='mx-3' />
                                                    Call now
                                                </div>
                                            </div>

                                        </a>
                                    </div>
                                    <div className="px-6 py-4">
                                        <h3 className="text-lg font-medium text-gray-900">Our Address</h3>
                                        <p className="mt-1 text-gray-600">Sale galli, 60 foot road, Latur</p>
                                    </div>
                                    <div className="border-t border-gray-200 px-6 py-4">
                                        <h3 className="text-lg font-medium text-gray-900">Hours</h3>
                                        <p className="mt-1 text-gray-600">Monday - Sunday : 2pm - 9pm</p>
                                    </div>
                                </div>
                            </div>
                            <div className="rounded-lg overflow-hidden order-none sm:order-first">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3785.7850672491236!2d76.58802159999999!3d18.402630699999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcf83ca88e84341%3A0x841e547bf3ad066d!2zQmFwcGEgZmxvdXIgbWlsbCB8IOCkrOCkquCljeCkquCkviDgpKrgpYDgpKAg4KSX4KS_4KSw4KSj4KWALCDgpK7gpL_gpLDgpJrgpYAg4KSV4KS-4KSC4KSh4KSqIOCkhuCko-CkvyDgpLbgpYfgpLXgpL7gpK_gpL4!5e0!3m2!1sen!2sin!4v1713433597892!5m2!1sen!2sin"
                                    className="w-full" width="600" height="450" style={{ border: '0px' }} allowFullScreen="" loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"></iframe>

                            </div>

                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Location