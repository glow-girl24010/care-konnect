import React from 'react'

const Page = () => {
  return (
        <section className='p-25'>
      <div className='bg-white shadow-2xl flex gap-15 min-h-screen p-5'>
        <div>
          <img className='w-130' src="/login.png" alt="" />
        </div>
        <div className='w-90 flex flex-col gap-5'>
          <h1 className='text-4xl font-bold text-center'>LOGIN</h1>
         
           <form>
            <h1 className='text-xl font-bold'>Email</h1>
            <input className='border border-gray-300 p-2 w-full' type="email" placeholder='Enter your Email' />
          </form>
           <form>
            <h1 className='text-xl font-bold'>Password</h1>
            <input className='border border-gray-300 p-2 w-full' type="pasword" placeholder='Create a password' />
          </form>
         
          <label className='flex gap-2 cursor-grab'>
          <input type="checkbox"  />
          <span>Remember Me</span>
          </label>
           <div className='flex flex-col justify-center items-center gap-2'>
          <button className='bg-green-800 text-white w-75 font-bold h-15'>Login</button>
          <p>or</p>
          <button className='border border-black w-70 h-15 p-4 flex justify-center'><img className='w-10' src="/google.jpg" alt="" />Login With Google</button>
          <p className='font-bold text-lg'>Don't have an account? <span className='text-green-800'>Sign Up </span></p>
        </div>
        </div>
       
      </div>
    </section>
  )
}

export default Page
