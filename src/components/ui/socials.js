import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { SiHackerrank, SiLeetcode } from 'react-icons/si';
import { portfolioData } from '../../data/portfolioData';

const { socialLinks } = portfolioData;

export const socials = [
  { key: 'linkedin', label: 'LinkedIn', href: socialLinks.linkedin, icon: FaLinkedinIn },
  { key: 'github', label: 'GitHub', href: socialLinks.github, icon: FaGithub },
  { key: 'hackerrank', label: 'HackerRank', href: socialLinks.hackerrank, icon: SiHackerrank },
  { key: 'leetcode', label: 'LeetCode', href: socialLinks.leetcode, icon: SiLeetcode },
];
