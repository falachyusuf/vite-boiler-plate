import { useState } from 'react';
import { Button } from '../base/button';
import { Icons } from '@/lib/icons';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';
import type { MobileNavbarProps, MobileNavItemsProps } from './ui';
import { ModeToggle } from './theme-toggle';

const MobileNavbar = ({ menus, path = '' }: MobileNavbarProps) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        type='button'
        variant='ghost'
        onClick={() => setOpen(true)}
        className={`flex block sm:hidden w-fit text-neutral-100 dark:text-neutral-10 ${open && 'hidden'}`}
      >
        <Icons.Menu />
      </Button>
      <nav
        className={cn(
          'fixed inset-0 z-10 bg-neutral-10 flex flex-col top-0 left-0 w-full',
          'transition-transform duration-500 ease-in-out dark:bg-neutral-100',
          open ? 'translate-y-0' : '-translate-y-full'
        )}
      >
        <div className='flex justify-between w-full p-4'>
          <ModeToggle />
          <Button
            type='button'
            variant='ghost'
            onClick={() => setOpen(false)}
            className={`flex sm:hidden w-fit h-auto p-2 text-neutral-100 justify-end dark:text-neutral-10 ${
              !open && 'hidden'
            }`}
          >
            <Icons.Close className='!w-[20px] !h-[20px]' />
          </Button>
        </div>
        <div className='w-full h-screen'>
          <div className='flex flex-col items-center w-full gap-4'>
            {menus.map((menu, index) => (
              <MobileNavItems key={index} {...menu} path={path} setOpen={setOpen} />
            ))}
            <Button>Contact Me!</Button>
          </div>
        </div>
      </nav>
    </>
  );
};

const MobileNavItems = ({ key, title, href, setOpen, path = '' }: MobileNavItemsProps) => {
  const isActive = path === href;
  const handleClick = () => {
    setOpen && setOpen(false);
  };
  return (
    <Link
      key={key}
      to={href}
      onClick={handleClick}
      className={cn(
        'w-full',
        'text-neutral-100 text-center text-xl dark:text-neutral-10',
        'hover:text-linear-a active:text-primary hover: active:',
        'transition-colors duration-200',
        isActive && 'text-linear-a transition-all duration-200 font-medium'
      )}
    >
      {title}
    </Link>
  );
};

export default MobileNavbar;
