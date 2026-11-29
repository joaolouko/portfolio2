import type { IconType } from 'react-icons';
import { FaReact } from 'react-icons/fa';
import { SiTailwindcss, SiI18Next } from 'react-icons/si';

import projetoImperio from '../img/projetos/imperio.webp';
import projetoPortfolio from '../img/projetos/portfolio.webp';
import projetoPortfoliov1 from '../img/projetos/portfoliov1.webp';
import projetoRogerio from '../img/projetos/rogerio.webp';
import projetoEliane from '../img/projetos/eliane.webp';
import projetoUpIdiomas from '../img/projetos/up-idiomas.webp';

export interface Tech {
  name: string;
  icon: IconType;
}

export interface Project {
  /** Identificador estável (também usado como slug) */
  id: string;
  name: string;
  image: string;
  /** Repositório no GitHub (opcional) */
  link?: string;
  /** Site publicado (opcional) */
  web?: string;
  technologies: Tech[];
}

const react: Tech = { name: 'React', icon: FaReact };
const tailwind: Tech = { name: 'TailwindCSS', icon: SiTailwindcss };
const i18n: Tech = { name: 'i18n', icon: SiI18Next };

export const projects: Project[] = [
  {
    id: 'up-idiomas',
    name: 'Up Idiomas Escola de Idiomas',
    web: 'https://www.upidiomastorres.com.br/',
    image: projetoUpIdiomas,
    technologies: [react, tailwind],
  },
  {
    id: 'imperio-do-xis',
    name: 'Império do xis',
    web: 'https://imperio-xis.vercel.app/',
    image: projetoImperio,
    technologies: [react, tailwind],
  },
  {
    id: 'eli-bergonsi-nails',
    name: 'Eli Bergonsi Nails',
    web: 'https://www.elibergonsinails.com.br/',
    image: projetoEliane,
    technologies: [react, tailwind],
  },
  {
    id: 'rogerio-vieira-servicos',
    name: 'Rogério Vieira Serviços',
    web: 'https://rogerio-piscina-pintura.vercel.app/',
    image: projetoRogerio,
    technologies: [react, tailwind],
  },
  {
    id: 'portfolio',
    name: 'Portfolio',
    link: 'https://github.com/joaolouko/portfolio2',
    image: projetoPortfolio,
    technologies: [react, tailwind, i18n],
  },
  {
    id: 'portfolio-v1',
    name: 'Portfolio V1',
    link: 'https://github.com/joaolouko/portfolio',
    web: 'https://portoliov1-johndev.netlify.app/',
    image: projetoPortfoliov1,
    technologies: [react, tailwind],
  },
];
