import type { IconType } from 'react-icons';
import { FaReact, FaNodeJs, FaGitAlt } from 'react-icons/fa';
import {
  SiTypescript,
  SiTailwindcss,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiJavascript,
  SiFlutter,
  SiSqlite,
  SiDotnet,
} from 'react-icons/si';

export interface Skill {
  name: string;
  icon: IconType;
  /** Cor oficial da marca, aplicada no hover */
  color: string;
}

export interface SkillGroup {
  /** Chave i18n em main.skillGroups.<key> */
  key: 'mobile' | 'backend' | 'frontend' | 'data' | 'tools';
  /** Rótulo estilo caminho de terminal */
  path: string;
  skills: Skill[];
}

/** Habilidades reais, agrupadas por área. Ordem = ênfase. */
export const skillGroups: SkillGroup[] = [
  {
    key: 'mobile',
    path: '~/mobile',
    skills: [
      { name: 'Flutter / Dart', icon: SiFlutter, color: '#02569B' },
      { name: 'React Native', icon: FaReact, color: '#61DAFB' },
    ],
  },
  {
    key: 'backend',
    path: '~/backend',
    skills: [
      { name: 'C# / .NET', icon: SiDotnet, color: '#7B5CFF' },
      { name: 'Node.js / Express', icon: FaNodeJs, color: '#68A063' },
    ],
  },
  {
    key: 'frontend',
    path: '~/frontend',
    skills: [
      { name: 'React', icon: FaReact, color: '#61DAFB' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8' },
    ],
  },
  {
    key: 'data',
    path: '~/data',
    skills: [
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4F8EC9' },
      { name: 'SQLite', icon: SiSqlite, color: '#44A8D8' },
      { name: 'MySQL', icon: SiMysql, color: '#00A0C6' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    ],
  },
  {
    key: 'tools',
    path: '~/tools',
    skills: [{ name: 'Git / GitHub', icon: FaGitAlt, color: '#F05032' }],
  },
];
