export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-20 shadow-md bg-sky-700">
      <div className="px-6 py-2 text-center text-sm text-gray-300"> Copyright
        © {year} <span className="font-medium text-gray-200">Muhammad Zidan Awwalu Naja</span>.  
        All rights reserved.
      </div>
    </footer>
  )
}
