import React from 'react'
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import icon from '../Icon/github.png'
import icon1 from '../Icon/gmail.png'
import icon2 from '../Icon/telegram.png'

const Home = () => {
  const { t } = useTranslation();
  return (
    <div className="w-full  min-h-screen mx-auto px-4  bg-gradient-to-tl from-blue-800 to-purple-800 overflow-hidden ">

 {/* {4-sahifa} */}
    <div className="w-full min-h-screen px-4 py-4  bg-gradient-to-tl from-blue-800 to-purple-800 text-white">
      <div className="max-w-4xl mx-auto text-center mt-25">
        <h1 className="text-4xl sm:text-5xl font-bold text-orange-400">  {t('key40')}</h1>
        <p className="text-gray-300 mt-4 text-base sm:text-lg">{t('key41')}</p>
        <p className="text-gray-400 mt-4 text-sm sm:text-base max-w-3xl mx-auto">
        {t('key42')}
        </p>

        {/* Contact Options */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Email */}
          <div className="bg-blue-900/30 p-6 rounded-xl shadow-md hover:scale-115 duration-300  group">
            <div className="flex items-center justify-center mb-3">
              <div className="bg-purple-200/20 w-20 h-20 p-3 group-hover:shadow-xl  gropup-hover:scale-110 rounded-full group "   style={{ boxShadow: "0 4px 20px rgba(128, 90, 213, 0.5)" }}>
              <img className='w-10 mx-auto mt-2 group-hover:animate-bounce duration-300 group-hover:rotate-20' src={icon1} alt="" />
              </div>
            </div>
            <h2 className="text-lg font-semibold mb-1">Email</h2>
            <p className="text-sm group-hover:underline"> <a href="mailto:xamidovamohinur3@gmail.com">xamidovamohinur3@gmail.com
            </a></p>
          </div>

          {/* GitHub */}
          <div className="bg-blue-900/30 p-6 rounded-xl shadow-md hover:scale-115 duration-300  group">
            <div className="flex items-center justify-center mb-3">
              <div className="bg-purple-200/20 w-20 h-20 p-3 group-hover:shadow-xl  gropup-hover:scale-110 rounded-full group "   style={{ boxShadow: "0 4px 20px rgba(128, 90, 213, 0.5)" }}>
              <img className='w-10 mx-auto mt-2 my-auto group-hover:animate-bounce duration-300 group-hover:rotate-20' src={icon} alt="" />
              </div>
            </div>
            <h2 className="text-lg font-semibold mb-1">GitHub</h2>
            <p className="text-sm group-hover:underline"> <a href="https://github.com/Mohinur0611">@Mohinur0611</a></p>
          </div>

          {/* Telegram */}
          <div className="bg-blue-900/30 p-6 rounded-xl shadow-md hover:scale-115 duration-300  group">
            <div className="flex items-center justify-center mb-3">
              <div className="bg-purple-200/20 w-20 h-20 p-3 group-hover:shadow-xl  gropup-hover:scale-110 rounded-full group "   style={{ boxShadow: "0 4px 20px rgba(128, 90, 213, 0.5)" }}>
              <img className='w-10 mx-auto mt-2  group-hover:animate-bounce duration-300 group-hover:rotate-20' src={icon2} alt="" />
              </div>
            </div>
            <h2 className="text-lg font-semibold mb-1">Telegram</h2>
            <p className="text-sm group-hover:underline"> <a href="https://t.me/xamidova_06">@Xamidova_06</a></p>
          </div>
        </div>

        {/* Location & Freelance info */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-8 text-sm text-gray-300">
          <div className="flex items-center gap-2">
          
            <span>Andijan, Uzbekistan</span>
          </div>
          <span className="text-green-400">🔵{t('key43')}</span>
        </div>

        {/* Button */}
        <button className="mt-6 bg-orange-500 hover:bg-orange-600 px-6 py-2 rounded-full font-semibold text-white shadow-md transition">
          💬 {t('key44')}
        </button>
      </div>
    </div>
    <div className='w-full mx-auto px-4 py-4  bg-gray-400/20'>    <h1 className='text-center text-gray-200'>© 2024 Mohinur Xamidova. Made with  and lots of ☕</h1>
    </div>
</div>
  )
}

export default Home