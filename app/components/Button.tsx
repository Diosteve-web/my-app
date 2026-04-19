"use client"
import { ArrowDown } from "lucide-react"

const Button = () => {
  return (
    <button
      type="button"
      id="button-btn"
      onClick={() => console.log("clicked")}
      className="mt-7 mx-auto flex items-center justify-between gap-4 w-64 cursor-pointer bg-dark-100 border border-dark-200 px-6 py-3 rounded-lg hover:bg-dark-200 transition-all duration-200"
    >
      <a href="#events" className="flex items-center justify-between w-full">
        Connect with more Events
        <ArrowDown size={18} />
      </a>
    </button>
  )
}

export default Button