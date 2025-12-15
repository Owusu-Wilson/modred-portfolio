"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Download,
  Plus,
} from "lucide-react";

export default function HomePage() {
  const [email, setEmail] = useState("");

  return (
    <div className="min-h-screen p-2 lg:p-6 ">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-[minmax(180px,1fr)] ">
          {/* About Me - Large Card */}
          <div className=" lg:row-span-2 bg-gradient-to-br from-orange-500 to-red-600 rounded-3xl relative overflow-hidden flex flex-col justify-end shadow-lg group">
            <img
              src="https://framerusercontent.com/images/9aA0fbekFGqSXCJFqlwS4GViWEw.jpg?scale-down-to=1024"
              alt="About me"
              className="absolute inset-0 w-full h-full object-cover"
              style={{ objectPosition: "top" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/60 to-transparent" />
            <div className="relative z-10 p-0 text-white">
              <div className="transition-transform duration-300 group-hover:-translate-y-3 bg-black/60 backdrop-blur-md rounded-b-3xl px-8 py-6">
                <h2 className="text-2xl font-bold mb-2">About me</h2>
                <p className="text-gray-200 text-sm leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam
                  sit amet tellus ut metus ultrices sodales eget varius orci. In
                  posuere feugiat viverra
                </p>
              </div>
            </div>
          </div>

          <div className="lg:row-span-2 lg:col-span-2 grid-rows-2 grid grid-cols-1 lg:grid-cols-3 gap-6 ">
            {/* Modred - Desert */}
            <div className=" rounded-2xl relative overflow-hidden shadow-lg bg-black">
              <img
                src="https://framerusercontent.com/images/ngvms7iRXKJzfmObG8Zv7qIM.jpg?scale-down-to=512"
                alt="Modred"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="relative z-10 flex flex-col justify-end h-full p-5">
                <div className="absolute top-3 right-3 w-7 h-7 bg-white/10 rounded-full flex items-center justify-center group hover:bg-white/20 transition-colors">
                  <ArrowUpRight
                    size={16}
                    className="text-white transition-transform duration-200 group-hover:rotate-45"
                  />
                </div>
                <h3 className="text-lg font-bold mb-1 text-white">Modred</h3>
                <p className="text-gray-200 text-xs">Saas website</p>
              </div>
            </div>

            {/* Modred - Dark/Green */}
            <div className="rounded-2xl relative overflow-hidden shadow-lg bg-black">
              <img
                src="https://framerusercontent.com/images/E1ruM2vR6OBnJpSEwgdA6kz18.jpg?scale-down-to=512"
                alt="Modred"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="relative z-10 flex flex-col justify-end h-full p-5">
                <div className="absolute top-3 right-3 w-7 h-7 bg-white/10 rounded-full flex items-center justify-center group hover:bg-white/20 transition-colors">
                  <ArrowUpRight
                    size={16}
                    className="text-white transition-transform duration-200 group-hover:rotate-45"
                  />
                </div>
                <h3 className="text-lg font-bold mb-1 text-white">Modred</h3>
                <p className="text-emerald-200 text-xs">Saas website</p>
              </div>
            </div>

            {/* My Resume */}
            <div className="rounded-2xl relative overflow-hidden shadow-lg bg-black">
              <img
                src="https://framerusercontent.com/images/s4htUZRYv3YYtOeUT7FVZBZ17Eo.jpg?scale-down-to=512"
                alt="My Resume"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="relative z-10 flex flex-col justify-end h-full p-5">
                <div className="absolute top-3 right-3 w-7 h-7 bg-white/10 rounded-full flex items-center justify-center">
                  <Download size={16} className="text-white" />
                </div>
                <h3 className="text-lg font-bold mb-1 text-white">My Resume</h3>
                <p className="text-gray-300 text-xs">Download</p>
              </div>
            </div>

            {/* Jorgemund - Large */}
         {/* Jorgemund - Large */}
<div className="lg:col-span-2 rounded-2xl relative overflow-hidden shadow-lg bg-black flex flex-col justify-end">
  <img
    src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80"
    alt="Jorgemund"
    className="absolute inset-0 w-full h-full object-cover"
  />
  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
  <div className="relative z-10 p-6">
    <div className="flex justify-between items-end">
      <div>
        <h3 className="text-xl font-bold mb-1 text-white">Jorgemund</h3>
        <p className="text-green-200 text-sm">Crypto Launchpad</p>
      </div>
      <div className="flex gap-2">
        <button className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
          <ArrowLeft size={16} />
        </button>
        <button className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  </div>
</div>

            {/* Modred - Bottom Right */}
            <div className="rounded-2xl relative overflow-hidden shadow-lg bg-black">
              <img
                src="https://framerusercontent.com/images/kTwueTOAaQjl8YWQE12vGnnP4DE.jpg?scale-down-to=512"
                alt="Modred"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="relative z-10 flex flex-col justify-end h-full p-5">
                <div className="absolute top-3 right-3 w-7 h-7 bg-white/10 rounded-full flex items-center justify-center group hover:bg-white/20 transition-colors">
                  <ArrowUpRight
                    size={16}
                    className="text-white transition-transform duration-200 group-hover:rotate-45"
                  />
                </div>
                <h3 className="text-lg font-bold mb-1 text-white">Modred</h3>
                <p className="text-orange-200 text-xs">Saas website</p>
              </div>
            </div>
          </div>

          {/* My Playlist */}
          <div className="rounded-2xl relative overflow-hidden shadow-lg bg-yellow-400 flex flex-col justify-end">
            <img
              src="https://framerusercontent.com/images/MSCMQyOWQbMvFKbwlgcAvJhuxLo.jpg?scale-down-to=512"
              alt="My Playlist"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
            <div className="relative z-10 flex flex-col justify-end h-full p-6">
              <div className="absolute top-3 right-3 w-7 h-7 bg-white/10 rounded-full flex items-center justify-center">
                <Plus size={16} className="text-white" />
              </div>
              <h3 className="text-lg font-bold mb-1 text-white">My Playlist</h3>
              <p className="text-yellow-100 text-xs">Start listening</p>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 p-8 text-white flex flex-col justify-between shadow-lg">
            <div>
              <h3 className="text-2xl font-bold mb-2">
                Get access to weekly newsletters on tricks and tips
              </h3>
              <p className="text-gray-400 mb-6">
                Get updates and tricks on design
              </p>
            </div>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-gray-700 border-0 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-medium transition-colors">
                Subscribe
              </button>
            </div>
          </div>

          {/* Tools Grid */}
          <div className="rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 p-6 flex flex-col justify-between shadow-lg">
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="aspect-square bg-white flex items-center justify-center rounded-xl">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg"
                  alt="Figma"
                  className="w-8 h-8"
                />
              </div>
              <div className="aspect-square bg-[#0057FF] flex items-center justify-center rounded-xl">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/framer/framer-original.svg"
                  alt="Framer"
                  className="w-8 h-8 bg-white rounded"
                />
              </div>
              <div className="aspect-square bg-black flex items-center justify-center rounded-xl">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/webflow/webflow-original.svg"
                  alt="Webflow"
                  className="w-8 h-8"
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="aspect-square bg-orange-500 flex items-center justify-center rounded-xl">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/blender/blender-original.svg"
                  alt="Blender"
                  className="w-8 h-8"
                />
              </div>
              <div className="aspect-square bg-purple-800 flex items-center justify-center rounded-xl">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/premierepro/premierepro-original.svg"
                  alt="Premiere Pro"
                  className="w-8 h-8"
                />
              </div>
              <div className="aspect-square bg-gray-800 flex items-center justify-center rounded-xl">
                <span className="text-white text-sm font-semibold">
                  See all
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
