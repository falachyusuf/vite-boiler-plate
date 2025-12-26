import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import MobileNavbar from './mobile-navbar';
import NavbarMenu, { type MenuListProps } from './ui';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '../base/button';
import { ModeToggle } from './theme-toggle';

const Navbar = () => {
  const [isTop, setIsTop] = useState(true);
  const location = useLocation();
  useEffect(() => {
    const handleScroll = () => {
      setIsTop(window.scrollY <= 0);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'top-0 flex flex-row justify-between items-center transition-colors duration-300 w-full',
        'px-8 sm:px-12 py-6',
        isTop ? 'bg-transparent' : ''
      )}
    >
      <div className='flex flex-row gap-2 items-center w-full'>
        {/* Logo */}
        <div className='rounded-full bg-blue-500 w-10 h-10'></div>
        {/* Devider */}
        <div className='h-10 border border-1.5 border-neutral-100 dark:border-neutral-10'></div>
        {/* Identity */}
        <div className='flex flex-col sm:flex-row sm:gap-4'>
          <p className='font-bold text-neutral-100 dark:text-neutral-10'>Falach Yusuf</p>
          <p className='font-medium text-neutral-50 hidden sm:block'>Software Developer | UI/X Designer</p>
        </div>
      </div>
      <div className='flex sm:w-fit gap-2 justify-between sm:flex-none items-center z-50'>
        <MobileNavbar menus={NavbarMenu} path={location.pathname} />
      </div>
      <div className='sm:flex w-full justify-end gap-4 items-center hidden'>
        {NavbarMenu.map((menu, index) => (
          <NavbarMenuList key={index} title={menu.title} href={menu.href} path={location.pathname} />
        ))}
        <Button>Contact Me!</Button>
        <ModeToggle />
      </div>
    </nav>
  );
};

const NavbarMenuList = ({ title, href, path }: MenuListProps) => {
  const isActive = path === href;
  return (
    <Link
      to={href}
      className={cn(
        'transition-all duration-150 font-base cursor-pointer',
        'hover:text-primary-text hover:font-medium',
        isActive ? 'text-linear-a font-bold' : 'text-primary-text'
      )}
    >
      {title}
    </Link>
  );
};
export default Navbar;
