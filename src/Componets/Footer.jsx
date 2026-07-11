export default function Footer() {
  return (
    <footer className="bg-blue-950 text-white py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-3">
        
        <p className="text-sm text-gray-300 text-center md:text-left">
          © 2026 <span className="font-semibold text-pink-500">Saumya Devi</span>. All Rights Reserved.
        </p>

        <p className="text-sm text-gray-300 text-center">
          Designed & Developed by{" "}
          <span className="text-pink-500 font-semibold">
            Saumya Devi
          </span>{" "}
          ❤️
        </p>

      </div>
    </footer>
  );
}