
const Card = ({imageName,h1,p,btn}) => {
    return (
        <section>
            <div className='pt-10'>
                <div className='flex items-center gap-7 p-4  ml-10  border border-none w-120 rounded-xl bg-gradient-to-r from-[#130428] via-[#38126D] to-[#190634]'>
                    <div>
                        <img src={`/src/assets/${imageName}`} alt="Dynamic" />
                    </div>
                    <div>
                        <h2 className='text-[#FFFFFF] text-[26px] font-semibold'>{h1}</h2>
                        <p className='text-[#FFFFFF] text-[9px] w-55'>{p}</p>
                        <div className='border border-[#693B93] rounded-xl text-center p-1 w-32  mt-3'>
                            <button className='text-[#FFFFFF] text-[12px]'>{btn}</button>
                        </div>
                    </div>
                </div> 
            </div>
        </section>
    );
};

export default Card;