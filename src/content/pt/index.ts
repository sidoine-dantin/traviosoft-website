import type { SiteContent } from '../types';
import { nav, footer, common, visuals } from './base';
import { home } from './home';
import { jobs } from './jobs';
import { ai } from './ai';
import { pricing, demo, switching, faqPage, about, resources } from './pages';
import { tour } from './tour';
import { articles } from './articles';
import { glossary } from './glossary';

const content: SiteContent = {
  locale: 'pt', nav, footer, common, visuals, home, jobs, ai,
  pricing, demo, tour, switching, faqPage, about, resources, articles, glossary
};
export default content;
