'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { Facebook, InstagramIcon, PawPrint, Twitter } from 'lucide-react'

export default function Footer() {
    const [email, setEmail] = useState('')
    const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'success' | 'error'

    function isValidEmail(e) {
        return /^\S+@\S+\.\S+$/.test(e)
    }

    async function handleSubscribe(e) {
        e.preventDefault()
        if (!isValidEmail(email)) {
            setStatus('error')
            return
        }
        setStatus('sending')
        // simulate API call — replace with your real subscribe endpoint
        try {
            await new Promise((res) => setTimeout(res, 700))
            setStatus('success')
            setEmail('')
        } catch {
            setStatus('error')
        }
    }

    return (
        <footer className="bg-cream text-black border-t" aria-labelledby="footer-heading">
            <h2 id="footer-heading" className="sr-only">Footer</h2>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

                    {/* Brand / About */}
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 rounded-full flex items-center justify-center bg-green">
                                {/* simple paw icon */}
                                <PawPrint color='white' />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold" style={{ color: '#074C2E' }}>PawsHub</h3>
                                <p className="text-sm text-gray-600">Healthy food, fun toys & trusted accessories for your pet.</p>
                            </div>
                        </div>

                        <p className="text-sm text-gray-700">
                            Fast delivery • Easy returns • Vet-approved selections
                        </p>

                        <div className="mt-4 flex items-center space-x-3">
                            {/* Social links - replace href with your profiles */}
                            <Link href="#" className="p-2 rounded-md hover:bg-lightGreen" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                                <InstagramIcon color='pink' />
                            </Link>
                            <Link href="#" className="p-2 rounded-md hover:bg-lightGreen" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                                <Facebook color='blue' />
                            </Link>
                            <Link href="#" className="p-2 rounded-md hover:bg-lightGreen" aria-label="Twitter" target="_blank" rel="noopener noreferrer">
                                <Twitter />
                            </Link>
                        </div>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className="text-sm font-semibold mb-3">Company</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/about" className="text-gray-700 hover:text-green">About us</Link></li>
                            <li><Link href="/blog" className="text-gray-700 hover:text-green">Blog</Link></li>
                        </ul>
                    </div>

                    {/* Shop Links */}
                    <div>
                        <h4 className="text-sm font-semibold mb-3">Shop</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/products#dog" className="text-gray-700 hover:text-green">Dog Food</Link></li>
                            <li><Link href="/products#cat" className="text-gray-700 hover:text-green">Cat Food</Link></li>
                            <li><Link href="/products#bird" className="text-gray-700 hover:text-green">Bird Food</Link></li>
                            <li><Link href="/products#fish" className="text-gray-700 hover:text-green">Fish Food</Link></li>
                            {/* <li><Link href="/products#bird" className="text-gray-700 hover:text-green">Toys</Link></li>
                            <li><Link href="/products#fish" className="text-gray-700 hover:text-green">Accessories</Link></li> */}
                        </ul>
                    </div>

                    {/* Contact & Newsletter */}
                    <div>
                        <h4 className="text-sm font-semibold mb-3">Get in touch</h4>
                        <address className="not-italic text-sm text-gray-700">
                            <div>123 Pet Lane, Green City</div>
                            <div>Mon - Fri: 9:00 AM - 6:00 PM</div>
                            <div className="mt-2">Email: <a href="mailto:hello@pawshub.com" className="hover:text-green">demo@pawshub.com</a></div>
                        </address>

                        <form onSubmit={handleSubscribe} className="mt-4">
                            <label htmlFor="footer-email" className="sr-only">Email address</label>
                            <div className="flex gap-2">
                                <input
                                    id="footer-email"
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => { setEmail(e.target.value); setStatus('idle') }}
                                    placeholder="Your email"
                                    className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-green"
                                />
                                <button
                                    type="submit"
                                    className="inline-flex items-center px-4 py-2 rounded-md bg-green text-white text-sm font-medium hover:brightness-95 transition"
                                    aria-label="Subscribe"
                                    disabled={status === 'sending'}
                                >
                                    {status === 'sending' ? 'Sending...' : 'Subscribe'}
                                </button>
                            </div>

                            {status === 'error' && (
                                <p className="text-sm text-red-600 mt-2">Please enter a valid email address.</p>
                            )}
                            {status === 'success' && (
                                <p className="text-sm text-green-700 mt-2">Thanks! You’re subscribed.</p>
                            )}
                        </form>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-8 border-t pt-6 flex flex-col sm:flex-row items-center justify-between text-sm text-gray-600">
                    <p>© {new Date().getFullYear()} PawsHub. All rights reserved.</p>
                    <div className="mt-3 sm:mt-0 flex items-center gap-4">
                        <Link href="#" className="hover:text-green">Terms</Link>
                        <Link href="#" className="hover:text-green">Privacy</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
