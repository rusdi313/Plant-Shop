"use client"

import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('isLoggedIn', 'true');
    router.push('/profile');
  };

  const handleGoogleLogin = () => {
    localStorage.setItem('isLoggedIn', 'true');
    router.push('/profile');
  };

  return (
    <div className="flex flex-1 w-full flex-col md:flex-row min-h-[calc(100vh-80px)] mt-20">
      {/* Left Side: Image Canvas (Hidden on small screens) */}
      <div className="hidden md:flex md:w-1/2 relative bg-surface-container-lowest">
        <img alt="Indoor garden" className="absolute inset-0 w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcQo1X3gXBOdnr9wyuhGZBE3cz0JJlmel72CM2rbjbbr3x79I0omukqMKvfaTUvq9D6ZS36ko9R-tm9X-Rvk7to4yKSzx7oA4HDg0_E4ibQou9H9PIpJ46p8dPsuMDRZKVopxRSb9BJuMPcNxktCZuiB9i9UK6LvgPqwUW1Lm3JGKHA27w__v9d6pBnz-qkIbDWLXUEfNOKCD6QBjzihppxmqNFW31LWA5-JOoE9MmwtztnVrPx3ZmcEHTGospIw4ErsGSsSe1IQI"/>
        <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/40 to-transparent flex items-end p-margin-desktop pb-section-gap">
          <div className="max-w-md">
            <h2 className="font-headline-lg text-headline-lg text-surface-white mb-stack-sm drop-shadow-md">Curate Your Calm</h2>
            <p className="font-body-lg text-body-lg text-surface-white/90 drop-shadow-sm">Welcome back to your personal botanical sanctuary.</p>
          </div>
        </div>
      </div>
      
      {/* Right Side: Login Form Canvas */}
      <div className="flex-1 flex items-center justify-center p-margin-mobile md:p-margin-desktop bg-surface-white relative z-10">
        <div className="w-full max-w-[420px] space-y-stack-lg">
          <div className="text-center md:text-left space-y-stack-sm">
            <h1 className="font-headline-xl-mobile md:font-headline-xl text-headline-xl-mobile md:text-headline-xl text-deep-forest">Welcome Back</h1>
            <p className="font-body-md text-body-md text-sage-text">Sign in to continue your plant care journey.</p>
          </div>
          
          <form className="space-y-stack-md mt-stack-lg" onSubmit={handleLogin}>
            <div className="space-y-1">
              <label className="block font-label-md text-label-md text-on-surface-variant" htmlFor="email">Email Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-outline">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>mail</span>
                </span>
                <input className="w-full pl-10 pr-4 py-3 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 transition-colors text-on-surface font-body-md" id="email" name="email" placeholder="you@example.com" required type="email"/>
              </div>
            </div>
            
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="block font-label-md text-label-md text-on-surface-variant" htmlFor="password">Password</label>
                <a className="font-label-md text-label-md text-primary hover:text-leafy-green transition-colors" href="#">Forgot Password?</a>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-outline">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>lock</span>
                </span>
                <input className="w-full pl-10 pr-10 py-3 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 transition-colors text-on-surface font-body-md" id="password" name="password" placeholder="••••••••" required type="password"/>
                <button aria-label="Toggle password visibility" className="absolute inset-y-0 right-0 flex items-center pr-3 text-outline hover:text-on-surface-variant transition-colors" type="button">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>visibility_off</span>
                </button>
              </div>
            </div>
            
            <button className="w-full py-3 px-4 bg-deep-forest text-surface-white font-label-md text-label-md rounded hover:bg-leafy-green hover:-translate-y-0.5 transition-all duration-300 shadow-[0_8px_16px_rgba(27,67,50,0.1)] flex justify-center items-center gap-2" type="submit">
              Sign In
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 0" }}>arrow_forward</span>
            </button>
          </form>
          
          <div className="relative flex items-center py-stack-sm">
            <div className="flex-grow border-t border-surface-variant"></div>
            <span className="flex-shrink-0 mx-4 text-outline font-label-md text-label-md">OR</span>
            <div className="flex-grow border-t border-surface-variant"></div>
          </div>
          
          <button onClick={handleGoogleLogin} className="w-full py-3 px-4 bg-surface-white border border-outline-variant text-on-surface font-label-md text-label-md rounded hover:bg-surface hover:border-outline transition-colors flex justify-center items-center gap-3" type="button">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25C22.56 11.47 22.49 10.72 22.36 10H12V14.26H17.92C17.67 15.63 16.89 16.79 15.72 17.57V20.34H19.28C21.36 18.43 22.56 15.6 22.56 12.25Z" fill="#4285F4"></path>
              <path d="M12 23C14.97 23 17.46 22.02 19.28 20.34L15.72 17.57C14.73 18.23 13.48 18.63 12 18.63C9.14 18.63 6.72 16.7 5.84 14.12H2.17V16.97C3.98 20.57 7.7 23 12 23Z" fill="#34A853"></path>
              <path d="M5.84 14.12C5.61 13.46 5.48 12.75 5.48 12C5.48 11.25 5.61 10.54 5.84 9.88V7.03H2.17C1.42 8.52 1 10.21 1 12C1 13.79 1.42 15.48 2.17 16.97L5.84 14.12Z" fill="#FBBC05"></path>
              <path d="M12 5.38C13.62 5.38 15.07 5.93 16.21 7.02L19.36 3.87C17.46 2.1 14.97 1 12 1C7.7 1 3.98 3.43 2.17 7.03L5.84 9.88C6.72 7.3 9.14 5.38 12 5.38Z" fill="#EA4335"></path>
            </svg>
            Continue with Google
          </button>
          
          <p className="text-center font-body-md text-body-md text-on-surface-variant mt-stack-lg">
            New to GreenSpace? 
            <a className="text-primary font-semibold hover:text-leafy-green transition-colors underline decoration-primary/30 underline-offset-4 hover:decoration-leafy-green ml-1" href="#">Create an account</a>
          </p>
        </div>
      </div>
    </div>
  )
}
