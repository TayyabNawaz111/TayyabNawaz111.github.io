/* global __PUBLIC_FILES__ */

/** URL for a file in public/, correct even when the site is served from a sub-path. */
export const asset = (path) => import.meta.env.BASE_URL + encodeURI(path.replace(/^\//, "")).replaceAll("#", "%23");

const isImage = (path) => !/\.pdf$/i.test(path);

/** Files directly in one folder of public/, each with a readable label from its file name. */
function filesIn(folder) {
  return __PUBLIC_FILES__
    .filter((path) => path.startsWith(folder))
    .map((src) => {
      const name = src.slice(folder.length).replace(/\.\w+$/, "").replace(/[-_]+/g, " ");
      return { src, label: name.charAt(0).toUpperCase() + name.slice(1) };
    })
    .sort((a, b) => a.label.localeCompare(b.label, undefined, { numeric: true }));
}

/** The first image in public/profile/, whatever its name or type. Undefined if there is none. */
export const profilePhoto = filesIn("/profile/").find((f) => isImage(f.src))?.src;

/** Screenshots in public/projects/<id>/, "cover" first, then by file name. */
export const projectImages = (id) =>
  filesIn(`/projects/${id}/`)
    .filter((f) => isImage(f.src))
    .sort((a, b) => (b.label === "Cover") - (a.label === "Cover"));

/** Certificates in public/certificates/<job id>/, as images or PDFs. */
export const jobCertificates = (id) => filesIn(`/certificates/${id}/`);
