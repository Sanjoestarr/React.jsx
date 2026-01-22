import React from 'react'
import {
  FaFacebookSquare,
  FaTwitterSquare,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
  FaCcVisa,
  FaCcMastercard,
  FaCcAmex
} from 'react-icons/fa'
import { FaLocationDot } from 'react-icons/fa6'
import { MdCall, MdOutlineMailOutline } from 'react-icons/md'

const Footer = () => {
  return (
    <div className='bg-gray-800 text-gray-100'>
      {/* Top Section */}
      <div className='w-full md:w-4/5 p-5 m-auto grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8'>
        {/* ETEC Info */}
        <div>
          <div className='mb-3'>
            <img
              className='w-14 rounded-xl'
              src='https://etec-system.42web.io/assets/etec.png'
              alt='ETEC Logo'
            />
            <h1 className='font-bold text-2xl mt-2'>ETEC CENTER</h1>
          </div>
          <p>
            Empowering learners worldwide with high-quality online courses. Learn new skills,
            advance your career, and achieve your goals.
          </p>
          <ul className='mt-5 space-y-2'>
            <li className='flex items-center gap-2'>
              <MdOutlineMailOutline className='text-lg' />
              support@learnhub.com
            </li>
            <li className='flex items-center gap-2'>
              <MdCall className='text-lg' />
              +1 (555) 123-4567
            </li>
            <li className='flex items-center gap-2'>
              <FaLocationDot className='text-lg' />
              123 Learning St, Education City
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h1 className='font-bold text-2xl mb-3'>Quick Links</h1>
          <ul className='space-y-2'>
            <li>About Us</li>
            <li>Courses</li>
            <li>Instructors</li>
            <li>Pricing</li>
            <li>Blog</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h1 className='font-bold text-2xl mb-3'>Categories</h1>
          <ul className='space-y-2'>
            <li>Web Development</li>
            <li>Mobile Development</li>
            <li>Data Science</li>
            <li>Design</li>
            <li>Business</li>
            <li>Marketing</li>
          </ul>
        </div>

        {/* Support & Newsletter */}
        <div>
          <h1 className='font-bold text-2xl mb-3'>Support</h1>
          <ul className='space-y-2 mb-5'>
            <li>Help Center</li>
            <li>Terms of Service</li>
            <li>Privacy Policy</li>
            <li>Refund Policy</li>
            <li>FAQ</li>
            <li>Career</li>
          </ul>
          <h1 className='font-bold text-xl mb-2'>Newsletter</h1>
          <div className='flex'>
            <input
              type='email'
              placeholder='Your email'
              className='p-2 rounded-l bg-gray-700 text-white outline-none'
            />
            <button className='bg-blue-700 p-2 rounded-r hover:bg-blue-600 transition-all'>
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className='w-full h-1 bg-blue-700'></div>

      {/* Bottom Section */}
      <div className='w-full md:w-4/5 p-5 m-auto grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 items-center gap-4'>
        {/* Copyright */}
        <div>© 2024 LearnHub. All rights reserved.</div>

        {/* Social Media */}
        <div>
          <ul className='flex gap-3 items-center'>
            <li className='bg-gray-700 p-3 rounded-full hover:cursor-pointer hover:bg-blue-700 transition-all'>
              <FaFacebookSquare />
            </li>
            <li className='bg-gray-700 p-3 rounded-full hover:cursor-pointer hover:bg-blue-700 transition-all'>
              <FaTwitterSquare />
            </li>
            <li className='bg-gray-700 p-3 rounded-full hover:cursor-pointer hover:bg-blue-700 transition-all'>
              <FaInstagram />
            </li>
            <li className='bg-gray-700 p-3 rounded-full hover:cursor-pointer hover:bg-blue-700 transition-all'>
              <FaLinkedin />
            </li>
            <li className='bg-gray-700 p-3 rounded-full hover:cursor-pointer hover:bg-blue-700 transition-all'>
              <FaYoutube />
            </li>
          </ul>
        </div>

        {/* Payment Icons */}
        <div className='flex gap-4'>
          <FaCcVisa className='text-3xl' />
          <FaCcMastercard className='text-3xl' />
          <FaCcAmex className='text-3xl' />
        </div>
      </div>
    </div>
  )
}

export default Footer