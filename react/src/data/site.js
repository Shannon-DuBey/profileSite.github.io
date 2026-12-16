// All page text lives in the repo-root /data/site.json, shared by every version of the site
// (plain HTML, React, ...). Edit that one file to change text everywhere.
// Images are global: paths start with /images and resolve to the repo-root folder.
import baseSite from '../../../data/site.json';
// Work history lives in its own file, data/work-history.json, and is merged into experience.jobs.
import workHistory from '../../../data/work-history.json';
const site = { ...baseSite, experience: { ...baseSite.experience, jobs: workHistory.jobs } };
// The My Path page text lives in data/my-path.json and is optional. import.meta.glob returns an empty
// object when the file is missing, so deleting it just removes the links.
const myPathFile = import.meta.glob('../../../data/my-path.json', { eager: true, import: 'default' });
export const myPath = Object.values(myPathFile)[0] ?? null;
// One static page serves every version of the site.
export const myPathUrl = '/html/my-path.html';
export default site;
export const img = name => `/images/${name}`;
export const skillIcon = name => `/images/skills/${name}.svg`;
export const resumeUrl = '/files/SDuBey26.pdf';
export const { profile, nav, hero, about, skills, experience, projects, background, contact, footer } = site;
