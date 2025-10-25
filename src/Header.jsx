import React from 'react';

const Header = () => {
    return (
        <>
            <header className='bg-[#1A0B2E]'>
                <div className='flex justify-between items-center  container mx-auto px-55 p-3 '>
                    <div>
                        <img className='w-7' src="src/assets/Logo.png" alt="" />
                    </div>
                    <div className='flex gap-30'>
                        <a href=""><p className='text-[#FFFFFF]'>Home</p></a>
                        <a href=""><p className='text-[#FFFFFF]'>About</p></a>
                        <a href=""><p className='text-[#FFFFFF]'>Lab</p></a>
                    </div>
                </div>
            </header>
            <main className='bg-[#251C31]'>
                <section className='bg-[]'>
                    <div className='flex items-center container mx-auto px-55 pt-25 gap-5 relative'>
                        <div className='w-50'>
                            <img className='bg-[url(src/assets/Gradient.png)] rounded-full' src="/src/assets/Me.png" alt="" />
                        </div>
                        <div className='aabsolute mt-[-20px] absolute ml-28 top-10'>
                            <img src="/src/assets/Arrow.png" alt="" />
                        </div>
                        <div c>
                            <div className=' absolute top-10 left-110'>
                                <p className='text-[#FFFFFF] text-[16px]'>Hello! I Am <span className='text-[#7127BA]'>Ibrahim Memon</span></p>
                            </div>
                            <p className='text-[#FFFFFF] text-[12px] '>A Designer who</p>
                            <p className='text-[#FFFFFF] font-bold text-[40px] w-70'>Judges a book
                                by its <span className='text-[#7127BA] border px-3 py-0 rounded-br-full rounded-tl-full'>cover</span>...</p>
                            <p className='text-gray-300 text-[12px]'>Because if the cover does not impress you what else can?</p>
                        </div>
                    </div>
                </section>
                <section>
                    <div className='container  mx-auto px-55'>
                        <div className=' flex flex-col justify-around  pt-15 ml-10'>
                            <p className='text-[#FFFFFF] text-[40px] font-semibold'>I'm a Software Engineer.| </p>
                            <div className='flex gap-3 items-center'>
                                <p className='text-[18px] text-[#FFFFFF]'>Currently, I'm a Software Engineer at</p>
                                <div className='flex gap-2'>
                                    <img src="src/assets/Group 1898.png" alt="" />
                                    <a className='text-[#1877F2] text-[18px]' href="">Facebook <span className='text-[#FFFFFF]'>,</span></a>
                                </div>

                            </div>
                            <p className='text-[20px] text-[#FFFFFF] w-190 pt-15'>A self-taught UI/UX designer, functioning in the industry for 3+ years now.
                                I make meaningful and delightful digital products that create an equilibrium
                                between user needs and business goals.</p>
                        </div>
                    </div>
                </section>
                <section className='pt-25 container  mx-auto px-55 '>
                    <div className='ml-10'>
                        <div>
                            <h1 className='text-[#FFFFFF] text-[40px] font-semibold'>Work Experience</h1>
                        </div>
                        <div>

                        </div>
                    </div>
                </section>
                
            </main>

        </>
    );
};

export default Header;