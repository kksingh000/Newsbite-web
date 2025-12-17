"use client"

import { useState } from "react"
import type React from "react"

export const NewsletterForm = () => {
    const [email, setEmail] = useState("")
    const [isSubmitted, setIsSubmitted] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (email) {
            console.log("Subscribing email:", email)
            setIsSubmitted(true)
            setTimeout(() => setIsSubmitted(false), 3000)
            setEmail("")
        }
    }

    return (
        <div className="mb-16 max-w-2xl mx-auto text-center">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Stay Updated</h3>
            <p className="text-gray-700 mb-8 text-lg">
                Get the latest trending stories, news, and cultural moments delivered straight to your inbox every week.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 bg-gray-100 border border-gray-300 rounded-lg px-5 py-3 text-black placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                    required
                />
                <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors whitespace-nowrap"
                >
                    Subscribe
                </button>
            </form>

            {isSubmitted && <p className="text-green-600 mt-3 font-medium">✓ Thanks for subscribing!</p>}
        </div>
    )
}
