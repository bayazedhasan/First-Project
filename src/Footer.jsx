import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-[#251C31] pt-20">
        <div className="container mx-auto px-55 h-screen">
          <div className="ml-10 ">
            <div className='border border-[#FFFFFF]'></div>
            <h3 className="text-[25px] text-[#FFFFFF] font-semibold pt-3">Contact</h3>
          <p className="text-[14px] text-[#FFFFFF] w-130 pt-15 pb-5">I'm currently looking to join a cross-functional team that values improving people's lives
            through accessible design. or have a project in mind? Let's connect.</p>
            <p className="text-[16px] text-[#FFFFFF] pb-4">bayazedhasan321@gmail.com</p>
            <div className="flex gap-5">
              <img className="w-3" src="/src/assets/Vector.png" alt="" />
              <img className="w-3" src="/src/assets/Vector (1).png" alt="" />
              <img className="w-3" src="/src/assets/Vector (2).png" alt="" />
            </div>
          </div>
        </div>
      </footer>
    );
};

export default Footer;