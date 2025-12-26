import { Link } from 'react-router-dom';

interface social_props {
  name: string;
  link: string;
}

const socials: social_props[] = [
  { name: 'LinkedIn', link: 'https://www.linkedin.com/in/falachyusuf/' },
  { name: 'GitHub', link: 'https://github.com/falachyusuf' },
  { name: 'Instagram', link: 'https://www.instagram.com/falachyusuf_/' },
];

const Footer = () => {
  return (
    <footer className='footer'>
      {socials.map((s, i) => {
        return (
          <div key={i} className='inline-flex items-center gap-2 mr-4'>
            <div className='flex flex-col'>
              <p className='font-medium text-neutral-80'>{s.name}</p>
              <Link to={s.link} className='font-base text-neutral-60 hover:underline'>
                {s.link}
              </Link>
            </div>
          </div>
        );
      })}
      <div className='flex flex-col'>
        <p className='text-neutral-90 font-medium'>© {new Date().getFullYear()} Falachyusuf_</p>
        <p className='text-sm text-neutral-60'>Connect & Let's Collab with Me!</p>
      </div>
    </footer>
  );
};

export default Footer;
