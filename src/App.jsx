
import React from "react";
import Weather from "./components/Weather";


export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center p-5 bg-sky-400">
      <div className="w-full max-w-2xl">
        <header className="mb-6 text-center">
          <h1 className="text-3xl font-bold">Weather Report</h1>
          <p className="text-sm text-slate-600 font-bold">Search any city to get current weather</p>
        </header>
        <main className="bg-white shadow-lg rounded-2xl p-6">
          <Weather />
        </main>
        <footer className="mt-4 text-center text-1xl text-slate-500 font-bold">
          Built with React · Vite · Tailwind · Axios
        </footer>
      </div>
    </div>
  );
}
