import home from './assets/icons8-home.svg'
import work from './assets/icons8-work-50.png'
import message from './assets/message-svgrepo-com.svg'
import person from './assets/Person.svg'


function NavigationBar({handleClick, isActive}) {

    const items = [
        {img : home, name : "Home"},
        {img : work, name : "Work"},
        {img : person, name : "About"},
        {img : message, name : "Message"},
    ]
  return (
    <div className='bg-brown w-full bg-green-700'>
      <ul className='flex rounded-b-2xl  left-1/2 bottom-2 z-10
       md:-bottom-4 h-12 border 
       shadow-[0_1px_0_0_rgba(255,255,255,0.18)_inset,0_-1px_0_0_rgba(255,255,255,0.05)_inset,0_0_0_0.5px_rgba(0,0,0,0.25),0_24px_60px_rgba(0,0,0,0.22),0_6px_16px_rgba(0,0,0,0.12)] border-white/15 items-center -translate-x-1/2 bg-gradient-to-b from-[rgba(0,0,0,0.8)] to-[rgba(4,4,4,0.25)]  absolute w-[85%] md:w-[27%] gap-1  p-1'>
        {
            items.map(item => {
                return <li  key={item.name} className='flex-grow flex  item-center w-fit  hover:cursor-pointer  hover:flex-2 hover:pointer'>
                    <NavigationItems 
                        onClick={() => handleClick(item.name)} 
                        img={item.img} 
                        name={item.name}
                        isOpened={isActive === item.name}
                    />
                    </li>
            })
        }
      </ul>
    </div>
  )
}

export default NavigationBar



const NavigationItems = ({img, name, onClick, isOpened}) =>{
    return(
        <button onClick={onClick} 
        className={`group  flex flex-grow justify-center items-center rounded-md text-white gap-1 ${isOpened ? 'bg-gray-700 py-2 px-1 translate-x-[-0.0161px] translate-y-[-1.5789px] transition-all duration-800' : ''} `}>
            <img className={`md:h-5 h-5 ${isOpened ? 'grayscale-0' : 'grayscale opacity-60'}`} src={img} alt="" />
            <span className={`text-xs md:text-sm font-normal  ${isOpened ? 'block' : 'hidden'}`}>{name}</span>
        </button>
    )
}