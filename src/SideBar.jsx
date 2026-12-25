import home from './assets/icons8-home.svg'
import work from './assets/icons8-work-50.png'
import message from './assets/message-svgrepo-com.svg'
import person from './assets/Person.svg'

const SideBar = () => {
    const items = [
        {img : home, name : "Certificates"},
        {img : work, name : "Articles"},
        {img : person, name : "Feedback"},
        {img : message, name : "School"},
    ]
  return (
    <section className="w-10 bg-teal-900 flex flex-col justify-between py-5 text-wrap text-teal-900 absolute top-20 left-3 border-2 border-white/50 rounded-2xl h-1/2">
        {
            items.map((item,index) => <div className='flex justify-center  items-center'>
                <img 
                    className='h-5 grayscale hover:grayscale-0 opacity-50 w-auto'
                    key={index} src={item.img}
                />
                <p className='absolute text-yellow-500 left-12 bg-black py-1 px-4 rounded-2xl'>{item.name}</p>
            </div>
            )
        }
    </section>
  )
}

export default SideBar
