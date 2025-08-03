import { Link, useLocation } from 'react-router-dom';
import i18next from 'i18next';
import { initReactI18next, useTranslation } from 'react-i18next';
import ingilizchatarjimalar from '../Engtarjimalar/Engtarjimalar';
import ozbekchatarjimalar from '../Uzbtarjimalar/Uzbtarjimalar';
import photo1 from '../Icon/code.png'
i18next.use(initReactI18next).init({
  resources: {
    eng: { translation: ingilizchatarjimalar },
    uz: { translation: ozbekchatarjimalar }
  },
  lng: "eng",
  fallbackLng: "eng",
});
const Navbar = () => {
  const { t } = useTranslation();

  const tilniOzgartir = (e) => {
    i18next.changeLanguage(e.target.value);
  };
  const location = useLocation();
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Project', path: '/project' },
    { name: 'Contact', path: '/contact' },
  ];
  return (
    <div className="fixed top-0 left-1/2 -translate-x-1/2 z-50
      w-full 
      bg-gradient-to-l from-purple-900/40 to-black/40 
      px-6 py-4 
      flex justify-between items-center 
      shadow-lg backdrop-blur-md flex-wrap ">
        <div className='flex gap-1'>
<img className='w-9 h-8 mt-[6px]' src={photo1} alt="" />
      <h1 className="text-[22px] sm:text-[26px] lg:text-[28px] font-extrabold bg-gradient-to-r from-pink-500 via-purple-500/50 to-indigo-500 text-transparent bg-clip-text drop-shadow-md tracking-wide">
        Mohinur
      </h1></div>
      <ul className='flex flex-wrap justify-center sm:justify-end items-center gap-2 sm:gap-4 mt-2 sm:mt-0 text-white text-[14px] sm:text-[16px] lg:text-[18px] max-[576px]:hidden'>
        {navLinks.map((link) => (
          <li key={link.name}>
            <Link to={link.path}>
              <button
                className={`btn btn-neutral btn-outline px-3 py-1 sm:px-4 sm:py-2 rounded-xl 
                  ${location.pathname === link.path
                    ? 'bg-gradient-to-l from-purple-600 to-pink-500 text-white border-none'
                    : 'text-white/80 hover:bg-gradient-to-l hover:from-purple-600 hover:to-pink-500 hover:text-white border-none'
                  }`}
              >
                {t(link.name)}
              </button>
            </Link>
          </li>
        ))}
      </ul>

      <select onChange={tilniOzgartir} className="bg-gradient-to-l from-purple-600 to-pink-500 text-white text-sm px-2 py-1 rounded shadow-md mt-2 sm:mt-0 focus:outline-none">
        <option value='eng' className='text-black' >EN</option>
        <option value='uz' className='text-black' >UZ</option>
      </select>

      <div className="dropdown hidden max-[576px]:block ">
        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" />
          </svg>
        </div>
        <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
          <li><Link to='/'>{t('Home')}</Link></li>
          <li><Link to='/about'>{t('About')}</Link></li>
          <li><Link to='/project'>{t('Project')}</Link></li>
          <li><Link to='/contact'>{t('Contact')}</Link></li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
