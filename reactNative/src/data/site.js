import baseSite from '../../../data/site.json';
import workHistory from '../../../data/work-history.json';

const myPathFiles = require.context('../../../data', false, /^\.\/my-path\.json$/);
const myPath = myPathFiles.keys().length
  ? myPathFiles('./my-path.json')
  : null;

const site = {
  ...baseSite,
  experience: { ...baseSite.experience, jobs: workHistory.jobs },
};

export default site;
export const {
  profile,
  nav,
  hero,
  about,
  skills,
  experience,
  projects,
  background,
  contact,
  footer,
} = site;
export { myPath };
export const myPathUrl = '/html/my-path.html';
export const img = name => `/images/${name}`;
export const skillIcon = name => `/images/skills/${name}.svg`;
export const resumeUrl = '/files/SDuBey26.pdf';
