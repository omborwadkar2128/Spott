import Link from 'next/link'
import Image from 'next/image'
import React from 'react'

const Header = () => {
  return (
    <>
        <nav className='fixed left-0 top-0 right-0 bg-background/80 backdrop-blur-xl z-20 border-b'>
            <div className='max-w-7xl mx-auto flex px-6 py-4 items-center justify-between'>
                {/* Logo */}
                <Link href={"/"} className='flex items-center'>
                    <Image src='/spott.png' alt='Spott logo' width={500} height={500} className='w-full h-11' priority/>
                {/* Pro badge */}
                </Link>
                {/* Search & Location -Desktop Only */}

                {/* Right Side Actions */}
            </div>
            {/* Mobile Search & Location -Below Header */}
        </nav>
        {/* Modals */}
    </>
  )
}

export default Header