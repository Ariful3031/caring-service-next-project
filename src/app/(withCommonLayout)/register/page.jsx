import React from 'react'

export default function Register() {
    return (
        <section className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
                <h1 className="text-2xl font-bold text-gray-900">Create Account</h1>
                <p className="mt-2 text-sm text-gray-600">
                    Sign up to get started with us
                </p>

                <form 
                // onSubmit={handleSubmit} 
                className="mt-6 space-y-5">
                    {/* Profile Photo URL + Preview + Random Button */}
                    {/* <div className="flex flex-col items-center gap-4">
                        <div className="relative">
                            <div className="w-32 h-32 rounded-full border-4 border-gray-200 bg-gray-100 overflow-hidden flex items-center justify-center">
                                {photoUrl ? (
                                    <img
                                        src={photoUrl}
                                        alt="Profile preview"
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            e.currentTarget.src = ""; // Clear on error
                                            e.currentTarget.style.display = "none";
                                            e.currentTarget.nextSibling.style.display = "flex";
                                        }}
                                    />
                                ) : null}
                                {!photoUrl && <span className="text-gray-400 text-5xl">+</span>}
                            </div>
                        </div>

                        <div className="w-full space-y-2">
                            <input
                                type="url"
                                name="photoUrl"
                                placeholder="Paste profile photo URL (optional)"
                                value={photoUrl}
                                onChange={(e) => setPhotoUrl(e.target.value)}
                                className="w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black text-black"
                            />
                            <button
                                type="button"
                                onClick={handleRandomPhoto}
                                className="w-full rounded-xl bg-gray-800 py-2 text-sm font-medium text-white hover:bg-gray-900 transition"
                            >
                                Choose Random Photo
                            </button>
                        </div>
                    </div> */}

                    {/* Name */}
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Full Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            placeholder="John Doe"
                            required
                            className="w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black text-black"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            placeholder="you@example.com"
                            required
                            className="w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black text-black"
                        />
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Phone Number
                        </label>
                        <input
                            type="tel"
                            name="phone"
                            placeholder="+880 123 456 7890"
                            required
                            className="w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black text-black"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Password
                        </label>
                        <input
                            type="password"
                            name="password"
                            placeholder="••••••••"
                            required
                            minLength="4"
                            className="w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black text-black"
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        // disabled={isSubmitting}
                        className="w-full rounded-xl bg-black py-3 text-sm font-semibold text-white transition hover:bg-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {/* {isSubmitting ? "Creating Account..." : "Sign Up"} */} 
                        sign up
                    </button>
                </form>

                {/* Footer */}
                <div className="mt-6 text-center text-sm text-gray-600">
                    Already have an account?{" "}
                    <a href="/login" className="font-medium text-black hover:underline">
                        Log in
                    </a>
                </div>
            </div>
        </section>
    )
}
