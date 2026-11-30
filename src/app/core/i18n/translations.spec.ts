import { TRANSLATIONS } from './translations';

describe('TRANSLATIONS', () => {
  const pt = TRANSLATIONS.pt;
  const en = TRANSLATIONS.en;

  it('keeps Portuguese and English in sync', () => {
    expect(en.experience.items.length).toBe(pt.experience.items.length);
    expect(en.skills.groups.length).toBe(pt.skills.groups.length);
    expect(en.projects.items.length).toBe(pt.projects.items.length);
    expect(en.services.items.map((s) => s.icon)).toEqual(pt.services.items.map((s) => s.icon));
    expect(en.about.highlights.length).toBe(pt.about.highlights.length);

    pt.services.items.forEach((item, i) => {
      expect(en.services.items[i].items.length).toBe(item.items.length);
    });

    pt.experience.items.forEach((item, i) => {
      expect(en.experience.items[i].company).toBe(item.company);
      expect(en.experience.items[i].bullets.length).toBe(item.bullets.length);
    });

    pt.projects.items.forEach((item, i) => {
      const other = en.projects.items[i];
      expect(other.tags.length).toBe(item.tags.length);
      expect(other.links?.map((l) => l.url)).toEqual(item.links?.map((l) => l.url));
      expect(Boolean(other.note)).toBe(Boolean(item.note));
      expect(Boolean(other.badge)).toBe(Boolean(item.badge));
    });
  });

  it('only links to public https addresses', () => {
    for (const locale of [pt, en]) {
      for (const project of locale.projects.items) {
        for (const link of project.links ?? []) {
          expect(link.url).toMatch(/^https:\/\//);
          expect(link.label.trim().length).toBeGreaterThan(0);
        }
      }
    }
  });

  it('points each language to its own CV file', () => {
    expect(pt.cv.file).toMatch(/^cv\/.+\.pdf$/);
    expect(en.cv.file).toMatch(/^cv\/.+\.pdf$/);
    expect(pt.cv.file).not.toBe(en.cv.file);
  });
});
