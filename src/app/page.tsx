"use client"
import { Flame } from "lucide-react"

interface LoadingStateProps {
  size?: "sm" | "md" | "lg" | "xl"
  className?: string
}

// 1. Main component with named export
export function Home({ size = "md", className = "" }: LoadingStateProps) {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-8 w-8", 
    lg: "h-12 w-12",
    xl: "h-16 w-16",
  }

  return (
    <div className={`flex items-center justify-center h-full min-h-screen ${className}`}>
      <div className="relative">
        {/* Main fire flame with flickering animation */}
        <Flame 
          className={`${sizeClasses[size]} text-green-500 animate-pulse relative z-10`}
          style={{
            animation: 'fireFlicker 0.5s ease-in-out infinite alternate, fireGlow 1s ease-in-out infinite alternate'
          }}
        />
        
        {/* Secondary flame for depth */}
        <Flame 
          className={`${sizeClasses[size]} text-emerald-400 absolute top-0 left-0 opacity-70`}
          style={{
            animation: 'fireFlicker2 0.7s ease-in-out infinite alternate-reverse, fireScale 0.8s ease-in-out infinite alternate'
          }}
        />
      </div>
      
      {/* Grilling text below the flames */}
      <div className="absolute mt-20 text-center">
        <p className="text-green-600 font-medium text-2xl">
          grilling
        </p>
      </div>
      
      <style jsx>{`
        @keyframes fireFlicker {
          0% { transform: scale(1) rotate(-1deg); filter: brightness(1); }
          100% { transform: scale(1.05) rotate(1deg); filter: brightness(1.2); }
        }
        
        @keyframes fireFlicker2 {
          0% { transform: scale(0.95) rotate(1deg); opacity: 0.7; }
          100% { transform: scale(1.1) rotate(-2deg); opacity: 0.9; }
        }
        
        @keyframes fireFlicker3 {
          0% { transform: scale(0.9) rotate(-0.5deg); opacity: 0.5; }
          100% { transform: scale(1.15) rotate(1.5deg); opacity: 0.7; }
        }
        
        @keyframes fireGlow {
          0% { filter: drop-shadow(0 0 5px rgba(34, 197, 94, 0.5)); }
          100% { filter: drop-shadow(0 0 15px rgba(34, 197, 94, 0.8)) drop-shadow(0 0 25px rgba(16, 185, 129, 0.4)); }
        }
        
        @keyframes fireScale {
          0% { transform: scale(0.98); }
          100% { transform: scale(1.08); }
        }
        
        @keyframes fireIntensity {
          0% { opacity: 0.5; transform: scale(0.9); }
          50% { opacity: 0.8; transform: scale(1.2); }
          100% { opacity: 0.4; transform: scale(0.85); }
        }
      `}</style>
    </div>
  )
}

// 3a. Since no wrapper is necessary, satisfy dual-exports by default-exporting the main component
export default Home