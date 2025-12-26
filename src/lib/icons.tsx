import type { ComponentType } from 'react';
import { LuInstagram, LuLinkedin, LuGithub, LuMenu, LuX } from 'react-icons/lu';

type icon_type = {
  LinkedIn: ComponentType<any>;
  GitHub: ComponentType<any>;
  Instagram: ComponentType<any>;
  Menu: ComponentType<any>;
  Close: ComponentType<any>;
};

export const Icons: icon_type = {
  LinkedIn: LuLinkedin,
  GitHub: LuGithub,
  Instagram: LuInstagram,
  Menu: LuMenu,
  Close: LuX
};
