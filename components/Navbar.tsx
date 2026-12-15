"use client";
import Link from "next/link";
import Image from "next/image";
import CustomButton  from "./CustomButton";

export default function Navbar ()  {
  return (
     <header className='w-full  absolute z-10'>
    <nav className='max-w-[1440px] mx-auto flex justify-between items-center sm:px-16 px-6 py-2 bg-transparent'>
      <Link href='/' className='flex justify-center items-center'>
        <Image
          src='/logo.svg'
          alt='logo'
          width={38}
          height={10}
          className='object-contain'
        />
      </Link>
       <Link href="/login">
        <CustomButton
        title='Sign in'
        btnType='button'
        containerStyles="mt-3 rounded-full bg-white-100 outline outline-3 outline-black px-8 py-2 font-semibold text-black transition hover:bg-blue-700"
      />
      </Link>
    </nav>
  </header>
  )
}
