
import Card from "./card"
import Footer from "./Footer"
import Header from "./Header"

function App() {


  return (
    <>
      <Header></Header>
      <section className='bg-[#251C31] '>
        <div className="grid grid-cols-2 container mx-auto px-55">
          <Card imageName="Group 2.png" h1="CIB on the Mobile" p={`Take your client onboard seamlessly by our amazing
tool of digital onboard process.
`} btn="LEARN MORE"></Card>
          <Card imageName="Group 1935.png" h1="CIB on the Mobile" p={`Take your client onboard seamlessly by our amazing
tool of digital onboard process.
`} btn="LEARN MORE"></Card>
          <Card imageName="Group 1.png" h1="CIB on the Mobile" p={`Take your client onboard seamlessly by our amazing
tool of digital onboard process.
`} btn="LEARN MORE"></Card>
          <Card imageName="Icons.png" h1="CIB on the Mobile" p={`Take your client onboard seamlessly by our amazing
tool of digital onboard process.
`} btn="LEARN MORE"></Card>

        </div>
      </section>
      <section className='bg-[#251C31] pt-20'>
        <div className="container mx-auto px-55 flex flex-col justify-center items-center">
          <div className="ml-10 text-center">
            <h2 className="text-[25px] text-[#FFFFFF] font-semibold">I'm currently looking to join a <span className="text-[#A362FF]">cross-functional</span> team</h2>
            <p className="text-[18px] text-[#FFFFFF]">that values improving people's lives through accessible design </p>
          </div>
          <div className="flex flex-col items-center pt-5 ">
            <div className="flex gap-3  p-2">
              <img src="/src/assets/Rectangle 1.png" alt="" />
              <img src="/src/assets/Rectangle 2.png" alt="" />
              <img src="/src/assets/Rectangle 3.png" alt="" />
              <img src="/src/assets/Rectangle 4.png" alt="" />
              <img src="/src/assets/Rectangle 5.png" alt="" />
              <img src="/src/assets/Rectangle 6.png" alt="" />
              <img src="/src/assets/Rectangle 7.png" alt="" />
            </div>
            <div className="flex gap-2 p-2">
              <img src="/src/assets/Rectangle 8.png" alt="" />
              <img src="/src/assets/Rectangle 9.png" alt="" />
              <img src="/src/assets/Rectangle 10.png" alt="" />
              <img src="/src/assets/Rectangle 11.png" alt="" />
              <img src="/src/assets/Rectangle 12.png" alt="" />
              <img src="/src/assets/Rectangle 13.png" alt="" />
              <div>

              </div>
            </div>
          </div>
        </div>
        
      </section>
      <Footer></Footer>




    </>
  )
}

export default App
