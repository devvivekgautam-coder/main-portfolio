import { FaCss3Alt } from 'react-icons/fa';
import {
  SiBootstrap,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPhp,
  SiReact,
  SiTailwindcss,
  SiVite,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

export const SKILL_ICON_MAP = {
  html5: SiHtml5,
  css3: FaCss3Alt,
  javascript: SiJavascript,
  react: SiReact,
  tailwind: SiTailwindcss,
  bootstrap: SiBootstrap,
  nodejs: SiNodedotjs,
  express: SiExpress,
  php: SiPhp,
  mysql: SiMysql,
  mongodb: SiMongodb,
  git: SiGit,
  github: SiGithub,
  vscode: VscVscode,
  vite: SiVite,
};

export const SKILL_BRAND_COLORS = {
  html5: '#E34F26',
  css3: '#2965F1',
  javascript: '#F7DF1E',
  react: '#61DAFB',
  tailwind: '#38BDF8',
  bootstrap: '#9B6BFF',
  nodejs: '#68A063',
  express: '#F8FAFC',
  php: '#8892BF',
  mysql: '#4FA3D1',
  mongodb: '#4DB33D',
  git: '#F05032',
  github: '#F8FAFC',
  vscode: '#3B9EFF',
  vite: '#BD34FE',
};

function escapeAttr(val) {
  return String(val)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function serializeChild(node) {
  if (!node || typeof node !== 'object') return '';
  const tag = typeof node.type === 'string' ? node.type : '';
  if (!tag) return '';

  const props = node.props || {};
  const attrs = Object.entries(props)
    .filter(([k, v]) => k !== 'children' && v !== undefined && v !== null)
    .map(([k, v]) => {
      const attrName = k === 'fillRule' ? 'fill-rule' : k === 'clipRule' ? 'clip-rule' : k;
      return `${attrName}="${escapeAttr(v)}"`;
    })
    .join(' ');

  const childrenArr = Array.isArray(props.children)
    ? props.children
    : props.children
      ? [props.children]
      : [];
  const inner = childrenArr.map(serializeChild).join('');

  return `<${tag}${attrs ? ` ${attrs}` : ''}>${inner}</${tag}>`;
}

/**
 * Serializes a react-icons component into a standalone SVG data URL
 * so Three.js CanvasTexture can render the official tech logo cleanly.
 */
export function getSkillIconSvgUrl(skillId, fillColor) {
  const IconComp = SKILL_ICON_MAP[skillId];
  if (!IconComp) return null;

  const element = IconComp({ color: fillColor, size: 256 });
  const props = element?.props || {};
  const attr = props.attr || {};
  const viewBox = attr.viewBox || '0 0 24 24';

  const childrenArr = Array.isArray(props.children)
    ? props.children
    : props.children
      ? [props.children]
      : [];
  const inner = childrenArr.map(serializeChild).join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${escapeAttr(viewBox)}" fill="${escapeAttr(fillColor)}">${inner}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
