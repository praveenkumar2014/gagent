/** Desktop installers offered by the download dialog. */
export interface DownloadTarget {
  id: string;
  title: string;
  detail: string;
  /** Direct artifact URL. Empty until a signed, notarized build is published. */
  url: string;
}

export const DOWNLOAD_TARGETS: DownloadTarget[] = [
  {
    id: 'mac-arm',
    title: 'macOS — Apple Silicon',
    detail: 'M1, M2, M3 & M4 Macs · macOS 13+',
    url: '',
  },
  {
    id: 'mac-intel',
    title: 'macOS — Intel Universal',
    detail: 'x86_64 Macs · Signed & notarized',
    url: '',
  },
  {
    id: 'cli',
    title: 'brew install guidesoft/tap/crew',
    detail: 'CLI & team workspace runner',
    url: '',
  },
];

export const isPublished = (target: DownloadTarget): boolean => target.url.trim().length > 0;
