import data from './data/lectures.json';
import syllabus from './data/syllabus.json';

export const units = data.units;
export const syllabusUnits = syllabus;

export const lectures = data.lectures.map((l) => {
  const id = String(l.n).padStart(2, '0');
  return {
    ...l,
    id,
    pdf: l.slides ? `slides/pdf/L${id}.pdf` : null
  };
});

export const unitTitle = (id) => (id === 'Intro' ? 'Introduction' : units.find((u) => u.id === id)?.title ?? id);

// The three topics added to the approved syllabus.
export const extraTopics = lectures.flatMap((l) =>
  l.topics.filter((t) => t.new).map((t) => ({ name: t.name, lecture: l.n, unit: l.unit }))
);
