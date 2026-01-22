import React from 'react'
import { FaStar } from 'react-icons/fa'

const Home = () => {
  return (
    <div className='w-full md:w-4/5 shadow m-autop-5 mx-auto my-4 md:p-5 '>
      <div className='bg-blue-600 flex md:px-6 md:py-7 rounded-3xl roun'>
        <div className='w-full md:w-full lg:w-3/5'>
          <h1 className='text-7xl font-bold text-gray-50'>Learn Without Limits</h1>
          <p className='text-2xl text-gray-100 mt-3.5'>Start, switch, or advance your career with thousands of courses, Professional Certificates, and degrees from world-class universities and companies.</p>
          <div className='flex gap-7 mt-9'>
            <button className='bg-gray-200 py-4 px-9 text-medium text-blue-500 rounded-2xl'>Get Start  </button>
            <button className='bg=transparent border border-gray-200 py-4 px-9 rounded-xl text-gray-50 font-medium hover:bg-gray-200 hover:text-blue-700'>Watch Demo</button>
          </div>
        </div>

        <div className='w-full md:h-full lg:w-2/5 md:p-7 mt-3.5'>
          <ul className='bg-gray-100 p-5 rounded-xl flex flex-col gap-15 '>
            <li className='flex gap-2.5 '>
              <div className='w-12 h-12 bg-blue-200 rounded-2xl p-2'>
                <img
                className=''
                src="https://img.icons8.com/?size=100&id=D45ofLrj1Mp5&format=png&color=000000" alt="" />
              </div>
              <span>
                <h3 className='font-bold text-xl'>500+ Course</h3>
                <p className='text-blue-500'>Available Now</p>
              </span>
            </li>

            <li className='flex gap-2.5 '>
              <div className='w-12 h-12 bg-blue-200 rounded-2xl p-2'>
                <img
                className=''
                src="https://img.icons8.com/?size=100&id=ZeGTFcwk7a2A&format=png&color=000000" alt="" />
              </div>
              <span>
                <h3 className='font-bold text-xl'>50K+ Students</h3>
                <p className='text-blue-500'>Join our community</p>
              </span>
            </li>

            <li className='flex gap-2.5 '>
              <div className='w-12 h-12 bg-blue-200 rounded-2xl p-2'>
                <img
                className=''
                src="https://img.icons8.com/?size=100&id=XE152RjyKPsE&format=png&color=000000" alt="" />
              </div>
              <span>
                <h3 className='font-bold text-xl'>4.8 Rating</h3>
                <p className='text-blue-500'>From 10K+ reviews</p>
              </span>
            </li>
          </ul>

        </div>
      
      </div>

      <div className='grid grid-cols-2 md:grid-cols-2 xl:grid-cols-4 bg-gray-100 shadow mt-5 rounded-3xl'>
        <div className='flex flex-col justify-center items-center py-15'>
          <h1 className='text-4xl font-bold text-blue-600'>50K</h1>
          <p className='text-md mt-1'>Active Students</p>
        </div>

        <div className='flex flex-col justify-center items-center py-15'>
          <h1 className='text-4xl font-bold text-blue-600'>500+</h1>
          <p className='text-md mt-1'>Online Courses</p>
        </div>

        <div className='flex flex-col justify-center items-center py-15'>
          <h1 className='text-4xl font-bold text-blue-600'>100+</h1>
          <p className='text-md mt-1'>Expert Intructors</p>
        </div>

        <div className='flex flex-col justify-center items-center py-15'>
          <h1 className='text-4xl font-bold text-blue-600'>98%</h1>
          <p className='text-md mt-1'>Success Rate</p>
        </div>
      </div>
      
    
    <div className='mt-15'>
      <h1 className='text-center text-3xl font-bold'>Explore Top Categories</h1>
      <p className='text-center mt-5 text-xl'>Choose from hundreds of courses across different categories</p>

      <div className='grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6'>
        <div className='p-5 rounded-lg border border-gray-400 flex flex-col justify-center items-center m-3 hover:shadow-lg hover:cursor-pointer transition-all duration-200 hover:border-blue-400'>
          <img className=''
          src="https://img.icons8.com/?size=100&id=102552&format=png&color=000000" alt="" />
          <h2 className='mt-2.5 font-bold text-lg'>Development</h2>
          <p>120 Courses</p>
        </div>

        <div className='p-5 rounded-lg border border-gray-400 flex flex-col justify-center items-center m-3 hover:shadow-lg hover:cursor-pointer transition-all duration-200 hover:border-blue-400'>
          <img className=''
          src="https://img.icons8.com/?size=100&id=0IhjybxAKt14&format=png&color=000000" alt="" />
          <h2 className='mt-2.5 font-bold text-lg'>Business</h2>
          <p>85 Courses</p>
        </div>

        <div className='p-5 rounded-lg border border-gray-400 flex flex-col justify-center items-center m-3 hover:shadow-lg hover:cursor-pointer transition-all duration-200 hover:border-blue-400'>
          <img className=''
          src="https://img.icons8.com/?size=100&id=E5yOhEe4Yepf&format=png&color=000000" alt="" />
          <h2 className='mt-2.5 font-bold text-lg'>Design</h2>
          <p>95 Courses</p>
        </div>

        <div className='p-5 rounded-lg border border-gray-400 flex flex-col justify-center items-center m-3 hover:shadow-lg hover:cursor-pointer transition-all duration-200 hover:border-blue-400'>
          <img className=''
          src="https://img.icons8.com/?size=100&id=8322&format=png&color=000000" alt="" />
          <h2 className='mt-2.5 font-bold text-lg'>Marketing</h2>
          <p>70 Courses</p>
        </div>

        <div className='p-5 rounded-lg border border-gray-400 flex flex-col justify-center items-center m-3 hover:shadow-lg hover:cursor-pointer transition-all duration-200 hover:border-blue-400'>
          <img className=''
          src="https://img.icons8.com/?size=100&id=xZiTPdO57ltQ&format=png&color=000000" alt="" />
          <h2 className='mt-2.5 font-bold text-lg'>Photography</h2>
          <p>45 Courses</p>
        </div>

        <div className='p-5 rounded-lg border border-gray-400 flex flex-col justify-center items-center m-3 hover:shadow-lg hover:cursor-pointer transition-all duration-200 hover:border-blue-400'>
          <img className=''
          src="https://img.icons8.com/?size=100&id=74354&format=png&color=000000" alt="" />
          <h2 className='mt-2.5 font-bold text-lg'>Music</h2>
          <p>60 Courses</p>
        </div>
      </div>
    </div>

    <div className='flex flex-col justify-center items-center py-15'>
      <h1 className='text-center text-3xl font-bold'>Featured Courses</h1>
      <p className='text-center mt-5 text-xl'>Most popular courses chosen by our students</p>
      
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 mt-7'>
        <div className="bg-gray-100 h-[450px] rounded-xl overflow-hidden shadow-lg ">
            <div className="w-fu h-2/4">
              <img
                className="w-full h-full object-cover"
                src="https://img-c.udemycdn.com/course/480x270/6035102_7d1a.jpg"
                alt=""
              />
            </div>

            <div className="px-4 py-1">
              <span className="text-blue-600 text-sm">Development</span>
              <h2 className="text-xl font-bold mt-1 line-clamp-1">
                Web Development Bootcamp
              </h2>

              <h4 className="my-3.5">John Deo</h4>

              <div className="flex justify-between">
                <span className="flex items-center gap-2.5">
                  <span>
                    <FaStar className="text-amber-500" />
                  </span>
                  <span className="text-lg">
                    <span className=" font-bold">4.1</span>(1200)
                  </span>
                </span>
                <span className="text-2xl font-bold text-blue-600">100$</span>
              </div>

              <button className="text-gray-50 px-5 bg-blue-700 py-4 rounded-xl w-full mt-2.5">
                Add to Cart
              </button>
            </div>
        </div>

        <div className="bg-gray-100 h-[450px] rounded-xl overflow-hidden shadow-lg ">
            <div className="w-fu h-2/4">
              <img
                className="w-full h-full object-cover"
                src="https://img-c.udemycdn.com/course/480x270/6035102_7d1a.jpg"
                alt=""
              />
            </div>

            <div className="px-4 py-1">
              <span className="text-blue-600 text-sm">Development</span>
              <h2 className="text-xl font-bold mt-1 line-clamp-1">
                Web Development Bootcamp
              </h2>

              <h4 className="my-3.5">John Deo</h4>

              <div className="flex justify-between">
                <span className="flex items-center gap-2.5">
                  <span>
                    <FaStar className="text-amber-500" />
                  </span>
                  <span className="text-lg">
                    <span className=" font-bold">4.1</span>(1200)
                  </span>
                </span>
                <span className="text-2xl font-bold text-blue-600">100$</span>
              </div>

              <button className="text-gray-50 px-5 bg-blue-700 py-4 rounded-xl w-full mt-2.5">
                Add to Cart
              </button>
            </div>
        </div>

        <div className="bg-gray-100 h-[450px] rounded-xl overflow-hidden shadow-lg ">
            <div className="w-fu h-2/4">
              <img
                className="w-full h-full object-cover"
                src="https://img-c.udemycdn.com/course/480x270/6035102_7d1a.jpg"
                alt=""
              />
            </div>

            <div className="px-4 py-1">
              <span className="text-blue-600 text-sm">Development</span>
              <h2 className="text-xl font-bold mt-1 line-clamp-1">
                Web Development Bootcamp
              </h2>

              <h4 className="my-3.5">John Deo</h4>

              <div className="flex justify-between">
                <span className="flex items-center gap-2.5">
                  <span>
                    <FaStar className="text-amber-500" />
                  </span>
                  <span className="text-lg">
                    <span className=" font-bold">4.1</span>(1200)
                  </span>
                </span>
                <span className="text-2xl font-bold text-blue-600">100$</span>
              </div>

              <button className="text-gray-50 px-5 bg-blue-700 py-4 rounded-xl w-full mt-2.5">
                Add to Cart
              </button>
            </div>
        </div>

        <div className="bg-gray-100 h-[450px] rounded-xl overflow-hidden shadow-lg ">
            <div className="w-fu h-2/4">
              <img
                className="w-full h-full object-cover"
                src="https://img-c.udemycdn.com/course/480x270/6035102_7d1a.jpg"
                alt=""
              />
            </div>

            <div className="px-4 py-1">
              <span className="text-blue-600 text-sm">Development</span>
              <h2 className="text-xl font-bold mt-1 line-clamp-1">
                Web Development Bootcamp
              </h2>

              <h4 className="my-3.5">John Deo</h4>

              <div className="flex justify-between">
                <span className="flex items-center gap-2.5">
                  <span>
                    <FaStar className="text-amber-500" />
                  </span>
                  <span className="text-lg">
                    <span className=" font-bold">4.1</span>(1200)
                  </span>
                </span>
                <span className="text-2xl font-bold text-blue-600">100$</span>
              </div>

              <button className="text-gray-50 px-5 bg-blue-700 py-4 rounded-xl w-full mt-2.5">
                Add to Cart
              </button>
            </div>
        </div>

        <div className="bg-gray-100 h-[450px] rounded-xl overflow-hidden shadow-lg ">
            <div className="w-fu h-2/4">
              <img
                className="w-full h-full object-cover"
                src="https://img-c.udemycdn.com/course/480x270/6035102_7d1a.jpg"
                alt=""
              />
            </div>

            <div className="px-4 py-1">
              <span className="text-blue-600 text-sm">Development</span>
              <h2 className="text-xl font-bold mt-1 line-clamp-1">
                Web Development Bootcamp
              </h2>

              <h4 className="my-3.5">John Deo</h4>

              <div className="flex justify-between">
                <span className="flex items-center gap-2.5">
                  <span>
                    <FaStar className="text-amber-500" />
                  </span>
                  <span className="text-lg">
                    <span className=" font-bold">4.1</span>(1200)
                  </span>
                </span>
                <span className="text-2xl font-bold text-blue-600">100$</span>
              </div>

              <button className="text-gray-50 px-5 bg-blue-700 py-4 rounded-xl w-full mt-2.5">
                Add to Cart
              </button>
            </div>
        </div>

        <div className="bg-gray-100 h-[450px] rounded-xl overflow-hidden shadow-lg ">
            <div className="w-fu h-2/4">
              <img
                className="w-full h-full object-cover"
                src="https://img-c.udemycdn.com/course/480x270/6035102_7d1a.jpg"
                alt=""
              />
            </div>

            <div className="px-4 py-1">
              <span className="text-blue-600 text-sm">Development</span>
              <h2 className="text-xl font-bold mt-1 line-clamp-1">
                Web Development Bootcamp
              </h2>

              <h4 className="my-3.5">John Deo</h4>

              <div className="flex justify-between">
                <span className="flex items-center gap-2.5">
                  <span>
                    <FaStar className="text-amber-500" />
                  </span>
                  <span className="text-lg">
                    <span className=" font-bold">4.1</span>(1200)
                  </span>
                </span>
                <span className="text-2xl font-bold text-blue-600">100$</span>
              </div>

              <button className="text-gray-50 px-5 bg-blue-700 py-4 rounded-xl w-full mt-2.5">
                Add to Cart
              </button>
            </div>
        </div>

        <div className="bg-gray-100 h-[450px] rounded-xl overflow-hidden shadow-lg ">
            <div className="w-fu h-2/4">
              <img
                className="w-full h-full object-cover"
                src="https://img-c.udemycdn.com/course/480x270/6035102_7d1a.jpg"
                alt=""
              />
            </div>

            <div className="px-4 py-1">
              <span className="text-blue-600 text-sm">Development</span>
              <h2 className="text-xl font-bold mt-1 line-clamp-1">
                Web Development Bootcamp
              </h2>

              <h4 className="my-3.5">John Deo</h4>

              <div className="flex justify-between">
                <span className="flex items-center gap-2.5">
                  <span>
                    <FaStar className="text-amber-500" />
                  </span>
                  <span className="text-lg">
                    <span className=" font-bold">4.1</span>(1200)
                  </span>
                </span>
                <span className="text-2xl font-bold text-blue-600">100$</span>
              </div>

              <button className="text-gray-50 px-5 bg-blue-700 py-4 rounded-xl w-full mt-2.5">
                Add to Cart
              </button>
            </div>
        </div>

        <div className="bg-gray-100 h-[450px] rounded-xl overflow-hidden shadow-lg ">
            <div className="w-fu h-2/4">
              <img
                className="w-full h-full object-cover"
                src="https://img-c.udemycdn.com/course/480x270/6035102_7d1a.jpg"
                alt=""
              />
            </div>

            <div className="px-4 py-1">
              <span className="text-blue-600 text-sm">Development</span>
              <h2 className="text-xl font-bold mt-1 line-clamp-1">
                Web Development Bootcamp
              </h2>

              <h4 className="my-3.5">John Deo</h4>

              <div className="flex justify-between">
                <span className="flex items-center gap-2.5">
                  <span>
                    <FaStar className="text-amber-500" />
                  </span>
                  <span className="text-lg">
                    <span className=" font-bold">4.1</span>(1200)
                  </span>
                </span>
                <span className="text-2xl font-bold text-blue-600">100$</span>
              </div>

              <button className="text-gray-50 px-5 bg-blue-700 py-4 rounded-xl w-full mt-2.5">
                Add to Cart
              </button>
            </div>
        </div>

        <div className="bg-gray-100 h-[450px] rounded-xl overflow-hidden shadow-lg ">
            <div className="w-fu h-2/4">
              <img
                className="w-full h-full object-cover"
                src="https://img-c.udemycdn.com/course/480x270/6035102_7d1a.jpg"
                alt=""
              />
            </div>

            <div className="px-4 py-1">
              <span className="text-blue-600 text-sm">Development</span>
              <h2 className="text-xl font-bold mt-1 line-clamp-1">
                Web Development Bootcamp
              </h2>

              <h4 className="my-3.5">John Deo</h4>

              <div className="flex justify-between">
                <span className="flex items-center gap-2.5">
                  <span>
                    <FaStar className="text-amber-500" />
                  </span>
                  <span className="text-lg">
                    <span className=" font-bold">4.1</span>(1200)
                  </span>
                </span>
                <span className="text-2xl font-bold text-blue-600">100$</span>
              </div>

              <button className="text-gray-50 px-5 bg-blue-700 py-4 rounded-xl w-full mt-2.5">
                Add to Cart
              </button>
            </div>
        </div>
      </div>
    </div>

    <div className='flex flex-col justify-center items-center py-15'>
        <h1 className='text-center text-3xl font-bold'>Why Choose ETEC?</h1>
        <p className='text-center mt-5 text-xl'>We provide the best learning experience for students worldwide</p>

        <div className='flex flex-4 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6'>
          <div className=' rounded-lg  flex flex-col justify-center items-center m-3 hover:shadow-lg hover:cursor-pointer transition-all duration-200 hover:border-blue-400 rouneded-b-full'>
            <img className='w-15 h-15' 
            src="https://img.icons8.com/?size=100&id=85057&format=png&color=000000" alt="" />
            <h2 className='text-center font-bold'>Expert Instructors</h2>
            <p className='text-center'>Learn from industry professionals with years of experience</p>
          </div>

          <div className=' rounded-lg  flex flex-col justify-center items-center m-3 hover:shadow-lg hover:cursor-pointer transition-all duration-200 hover:border-blue-400 rouneded-b-full'>
            <img className='w-15 h-15' 
            src="https://img.icons8.com/?size=100&id=85057&format=png&color=000000" alt="" />
            <h2 className='text-center font-bold'>Expert Instructors</h2>
            <p className='text-center'>Learn from industry professionals with years of experience</p>
          </div>

          <div className=' rounded-lg  flex flex-col justify-center items-center m-3 hover:shadow-lg hover:cursor-pointer transition-all duration-200 hover:border-blue-400 rouneded-b-full'>
            <img className='w-15 h-15' 
            src="https://img.icons8.com/?size=100&id=85057&format=png&color=000000" alt="" />
            <h2 className='text-center font-bold'>Expert Instructors</h2>
            <p className='text-center'>Learn from industry professionals with years of experience</p>
          </div>

          <div className=' rounded-lg  flex flex-col justify-center items-center m-3 hover:shadow-lg hover:cursor-pointer transition-all duration-200 hover:border-blue-400 rouneded-b-full'>
            <img className='w-15 h-15' 
            src="https://img.icons8.com/?size=100&id=85057&format=png&color=000000" alt="" />
            <h2 className='text-center font-bold'>Expert Instructors</h2>
            <p className='text-center'>Learn from industry professionals with years of experience</p>
          </div>

          
        </div>


    </div>


    <div className='w-full h-full bg-amber-400'>
      <div>
        <h1>Ready to Start Learning?</h1>
        <p>Join thousands of students already learning on LearnHub</p>
        <button className=' bg-gray-100 text-2xl text-blue-500'>
          Get Started for Free
        </button>
      </div>
    </div>
          
    


    </div>
  )
}

export default Home