import React from 'react'
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
const Project = () => {
  const { t } = useTranslation();
  return (
    <div className="w-full  min-h-screen mx-auto px-4  bg-gradient-to-tl from-blue-800 to-purple-800 overflow-hidden ">
    {/* {3-sahifa} */}
    <div className="w-full px-4 py-12  bg-gradient-to-tl from-blue-800 to-purple-800  text-white mt-10">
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
            <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl text-sm">
              🧑‍💻   {t('key37')}
            </button>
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
            <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl text-sm">
              🧑‍💻   {t('key37')}
            </button>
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
            <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl text-sm">
              🧑‍💻   {t('key37')}
            </button>
          </div>
        </div>
      </div>
    </div>
 
</div>
  )
}

export default Project