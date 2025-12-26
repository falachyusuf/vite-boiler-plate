import type { ReactNode } from "react";

export type Menu = {
  title: string;
  href: string;
};

export type MobileNavbarProps = {
  menus: Menu[];
  path: string;
};

export type MobileNavItemsProps = {
  title: string;
  href: string;
  path: string;
  setOpen: any;
  key: number;
};

export type MenuListProps = {
  title: string;
  href: string;
  path: string;
}

export type SectionProps = {
  children: ReactNode
  size: string
  className: string
}

const NavbarMenu: Menu[] = [{ title: 'Know me more', href: '/know-me' }];

export default NavbarMenu;
