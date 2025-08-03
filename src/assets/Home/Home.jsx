import React from 'react'
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import icon from '../Icon/github.png'
import icon1 from '../Icon/gmail.png'
import icon2 from '../Icon/telegram.png'
import photo from '../Icon/Photo.jpg'

const Home = () => {
  const { t } = useTranslation();
  return (
    <div className="w-full  min-h-screen mx-auto px-4  bg-gradient-to-tl from-blue-800 to-purple-800 overflow-hidden ">
  {/* {1-sahifa} */}
  <div className=' w-full mx-auto px-4   h-auto my-auto mt-18 flex flex-wrap'>
<h1 className='text-transparent bg-clip-text bg-gradient-to-l from-cyan-400 to-pink-400 text-[70px] text-center mx-auto font-bold max-sm:text-[32px] max-md:text-[42px] max-lg:text-[60px] '>Mohinur Xamidova</h1>
<h1 className='text-[30px] text-white text-center mx-auto  max-[480px]:text-[20px] max-[800px]:text-[25px] py-1 '>{t('key')}</h1>
<h1 className='text-[25px] text-gray-300 text-center   max-[480px]:text-[18px] max-[800px]:text-[20px]  py-1'>{t('key1')}</h1>
<h1 className='text-[20px] text-gray-400 text-center px-2  max-[480px]:text-[14px] max-[800px]:text-[16px] py-1'>{t('key2')}</h1>

<div className='max-w-[900px] w-full h-auto mx-auto   my-5 flex flex-wrap gap-5'>
  <div className='w-[200px] h-auto border-[0.5px] border-gray-500 rounded-[10px] mx-auto bg-gray-700/20  duration-500 hover:rotate-z-6 hover:scale-105 cursor-pointer   max-sm:w-[60px] max-[405px]:w-[30px]   max-md:w-[90px]  max-lg:w-[120px]  '><h1 className='text-center text-[30px] text-pink-300/70 font-bold max-[480px]:text-[15px] max-[800px]:text-[16px]'>18  <span className='text-gray-200 font-normal block   max-[480px]:text-[10px] max-[800px]:text-[14px] text-[18px] '>{t('key3')}</span> </h1></div> 
  <div className='w-[200px] h-auto border-[0.5px] border-gray-500 rounded-[10px] mx-auto bg-gray-700/20  duration-500 hover:rotate-z-6 hover:scale-105 cursor-pointer   max-sm:w-[60px] max-[405px]:w-[30px]    max-md:w-[90px] max-lg:w-[120px] '><h1 className='text-center text-[30px] text-pink-300/70 font-bold max-[480px]:text-[15px] max-[800px]:text-[16px]'>1+  <span className='text-gray-200 font-normal block   max-[480px]:text-[10px] max-[800px]:text-[14px] text-[18px] '>{t('key4')}</span> </h1></div> 
  <div className='w-[200px] h-auto border-[0.5px] border-gray-500 rounded-[10px] mx-auto bg-gray-700/20  duration-500 hover:rotate-z-6 hover:scale-105 cursor-pointer  max-sm:w-[60px] max-[405px]:w-[30px]   max-md:w-[90px] max-lg:w-[120px]  '><h1 className='text-center text-[30px] text-pink-300/70 font-bold max-[480px]:text-[15px] max-[800px]:text-[16px]'>3+  <span className='text-gray-200 font-normal block   max-[480px]:text-[10px] max-[800px]:text-[14px] text-[18px] '>{t('key5')}</span> </h1></div> 
  <div className='w-[200px] h-auto border-[0.5px] border-gray-500 rounded-[10px] mx-auto bg-gray-700/20  duration-500 hover:rotate-z-6 hover:scale-105 cursor-pointer  max-sm:w-[60px] max-[405px]:w-[30px]   max-md:w-[90px] max-lg:w-[120px]  '><h1 className='text-center text-[30px] text-pink-300/70 font-bold max-[480px]:text-[15px] max-[800px]:text-[16px]'>100%  <span className='text-gray-200 font-normal block max-[480px]:text-[10px] max-[800px]:text-[14px]   text-[18px] '>{t('key6')}</span> </h1></div> 
<div>
</div>
</div>
<div className=' w-full max-w-200  mx-auto flex gap-7 mt-5 justify-center'>
<div className='bg-gradient-to-r from-pink-300/20 via-purple-500/50 to-indigo-500 h-12 w-45 duration-500 hover:-rotate-5 hover:scale-105 rounded-[10px] max-sm:w-[100px] max-[405px]:w-[30px]   max-md:w-[120px]  max-lg:w-[150px] '> <Link to='/contact'><h1 className='text-center text-[14px] text-white mt-3 font-bold max-[480px]:text-[7px] max-[800px]:text-[10px]'> {t('key7')}</h1></Link> </div>
<div className=' border-[2px] border-gray-400 h-12 w-55 duration-500 hover:rotate-5 hover:scale-105 rounded-[10px] hover:bg-gradient-to-r from-gray-400 to-blue-400/50 max-sm:w-[100px] max-[405px]:w-[30px]   max-md:w-[120px]  max-lg:w-[150px]'><Link to='/project'><h1 className='text-center text-[14px] text-white mt-3 font-bold max-[480px]:text-[7px] max-[800px]:text-[10px]'> {t('key8')}</h1></Link></div>

</div>
</div>
 {/* {2-sahifa} */}
 <div className="w-full  px-4 py-5 bg-gradient-to-tl from-blue-800 to-purple-800 overflow-hidden mt-10">
      <div className="max-w-6xl mx-auto w-full flex flex-col items-center">
        {/* Sarlavha */}
        <h1 className="text-[50px] text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-500 font-bold 
          max-sm:text-[32px] max-md:text-[42px]">
          {t('key9')}
        </h1>

        <h1 className="text-[25px] text-gray-300 text-center py-2 max-[480px]:text-[18px] max-[800px]:text-[20px]">
          {t('key10')}
        </h1>

        {/* Matnlar qutisi */}
        <div className="w-full border border-gray-500 rounded-[10px] bg-gray-400/20 py-5 mt-5">
          {[11, 12, 13, 14, 15, 16].map((key) => (
            <h1
              key={key}
              className="text-[15px] text-gray-200 px-5 py-3 max-[480px]:text-[13px] max-[768px]:text-[14px]"
            >
              {t(`key${key}`)}
            </h1>
          ))}
        </div>
        <div className="w-full  border border-gray-500 rounded-[10px] bg-gray-400/20 py-5 mt-5 mx-auto">
                <div className="w-full max-w-200  border border-gray-500 rounded-[10px] bg-gray-400/20 py-5  mx-auto">   
                <div className="w-full max-w-150  border border-gray-500 rounded-[10px] bg-gray-400/20 py-5  mx-auto">             
<img className='w-70 h-40 border-4 border-blue-300  mx-auto'  src={photo} alt="" /> 
</div></div>
        </div>
        {/* Ikki ustunli bo'lim */}
        <div className="w-full flex flex-col lg:flex-row justify-between gap-5 mt-6">
          {/* Texnologiyalar */}
          <div className="w-full lg:w-[48%] border border-gray-500 rounded-[10px] bg-gray-400/20 py-5 px-4 flex flex-col items-center gap-5">
            <h1 className="text-[25px] text-white text-center font-bold">{t('key17')}</h1>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                'React', 'Tainwild', 'Daisy UI', 'Java script', 'HTML5',
                'CSS', 'SASS', 'Bootstrap', 'Git', 'Figma', 'Word', 'Exsel'
              ].map((tech, index) => (
                <button
                  key={index}
                  className="btn border border-blue-500/50 bg-blue-500/20 hover:border-red-400 
                    text-cyan-400 rounded-[15px] w-[90px] max-[400px]:w-[75px] text-sm py-1"
                >
                  {tech}
                </button>
              ))}
            </div>
          </div>

          {/* Matnli bo‘lim */}
          <div className="w-full lg:w-[48%] border border-gray-500 rounded-[10px] bg-gray-400/20 py-5 px-4 flex flex-col items-center gap-5">
            <h1 className="text-[25px] text-white text-center font-bold">{t('key18')}</h1>
            <h1 className="text-[15px] text-gray-200 text-center max-[480px]:text-[13px] max-[768px]:text-[14px]">
              {t('key19')}
            </h1>
          </div>
        </div>
      </div>
    <div className="bg-gray-400/20  text-white p-6 rounded-2xl shadow-lg max-w-5xl mx-auto mt-10 flex flex-col md:flex-row justify-between gap-6">
      <div className="md:w-1/2">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-green-600 p-2 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422A12.083 12.083 0 0112 21a12.083 12.083 0 01-6.16-10.422L12 14z" /></svg>
          </div>
          <div>
            <h2 className="text-xl font-bold">{t("key20")}</h2>
            <p className="text-sm text-green-400">{t("key21")}</p>
          </div>
        </div>
        <p className="text-sm mb-2">
          <span className="inline-flex items-center gap-1">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2v-5H3v5a2 2 0 002 2z"></path></svg>
            {t("key22")}
          </span>
        </p>
        <p className="text-sm mb-4">
          <span className="inline-flex items-center gap-1">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 12.414a4 4 0 10-1.414 1.414l4.243 4.243a1 1 0 001.414-1.414z"></path><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
            {t("key23")}
          </span>
        </p>
        <p className="text-sm leading-relaxed text-gray-200">
        {t("key24")}    </p>
      </div>

      <div className="md:w-1/2">
        <h3 className="text-lg font-semibold mb-3">{t("key25")}</h3>
        <ul className="list-disc list-inside space-y-1 text-sm text-blue-100">
          <li>{t("key26")}</li>
          <li>{t("key27")}</li>
          <li>{t("key28")}</li>
          <li>{t("key29")}</li>
          <li>{t("key30")}</li>
          <li>{t("key31")}</li>
          <li>{t("key32")}</li>
        </ul>
      </div>
    </div>
    </div>
    {/* {3-sahifa} */}
    <div className="w-full px-4 py-12  bg-gradient-to-tl from-blue-800 to-purple-800  text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-[50px] text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-500 font-bold 
        max-sm:text-[32px] max-md:text-[42px]">
        {t('key33')}
        </h2>
        <p className="text-center text-gray-300 max-w-2xl mx-auto mb-5 text-[30px] ">
        {t('key34')}
        </p>
        <p className="text-center text-gray-300 max-w-2xl mx-auto mb-5 text-sm md:text-base">
        {t('key35')}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Project Card 1 */}
          <div className="bg-gradient-to-br from-green-500/30 to-blue-600/30 rounded-2xl p-6 shadow-lg border border-blue-500/30 duration-500 hover:scale-105 hover:rotate-6">
            <h3 className="text-xl font-bold mb-3">Datacode</h3>
            <p className="text-sm text-gray-200 mb-4">
            {t('key36')}
                 </p>
            <div className="flex flex-wrap gap-2 mb-4 text-xs">
              {["React", "JavaScript", "CSS3", "HTML5", 'Tainwild css', 'Daisy UI'].map((tech, i) => (
                <span key={i} className="bg-blue-900 text-white px-2 py-1 rounded-full">{tech}</span>
              ))}
            </div>
           <a href="https://github.com/Mohinur0611/Datacode.git"><div className="bg-green-500  hover:bg-green-600 text-white px-4 py-2 rounded-xl text-sm text-center">
              🧑‍💻   {t('key37')}
            </div></a> 
          </div>

          {/* Project Card 2 */}
          <div className="bg-gradient-to-br from-green-500/30 to-blue-600/30 rounded-2xl p-6 shadow-lg border border-blue-500/30 duration-500 hover:scale-105 hover:rotate-6">
            <h3 className="text-xl font-bold mb-3">Muhandislik Psixologiyasi</h3>
            <p className="text-sm text-gray-200 mb-4">
            {t('key38')}
                 </p>
            <div className="flex flex-wrap gap-2 mb-4 text-xs">
              {[ "JavaScript", "CSS3", "HTML5",'Bootstrap'].map((tech, i) => (
                <span key={i} className="bg-blue-900 text-white px-2 py-1 rounded-full">{tech}</span>
              ))}
            </div>
            <a href="https://github.com/Mohinur0611/Muhandislik-psixologiyasi-web-sayti.git"><div className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl text-sm">
              🧑‍💻   {t('key37')}
            </div></a>
          </div>


          {/* Project Card 3 */}
          <div className="bg-gradient-to-br from-green-500/30 to-blue-600/30 rounded-2xl p-6 shadow-lg border border-blue-500/30 duration-500 hover:scale-105 hover:rotate-6">
            <h3 className="text-xl font-bold mb-3">ADU</h3>
            <p className="text-sm text-gray-200 mb-4">
            {t('key39')}
                 </p>
            <div className="flex flex-wrap gap-2 mb-4 text-xs">
              {[ "JavaScript", "CSS3", "HTML5",'Bootstrap'].map((tech, i) => (
                <span key={i} className="bg-blue-900 text-white px-2 py-1 rounded-full">{tech}</span>
              ))}
            </div>
         <a href="https://github.com/Mohinur0611/Adu.uz.git"> <div className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl text-sm">
              🧑‍💻   {t('key37')}
            </div></a>  
          </div>
        </div>
      </div>
    </div>
 {/* {4-sahifa} */}
    <div className="w-full min-h-screen px-4 py-12  bg-gradient-to-tl from-blue-800 to-purple-800 text-white">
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