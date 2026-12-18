import 'yet-another-react-lightbox/styles.css';

import Lightbox from 'yet-another-react-lightbox';
import Download from 'yet-another-react-lightbox/plugins/download';
import Fullscreen from 'yet-another-react-lightbox/plugins/fullscreen';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';

type ProjectPreviewProps = {
  src: string;
  alt: string;
  close: () => void;
};

const ProjectPreview = ({ src, alt, close }: ProjectPreviewProps) => (
  <Lightbox
    open
    close={close}
    slides={[{ src, alt }]}
    plugins={[Fullscreen, Download, Zoom]}
    carousel={{ finite: true }}
    controller={{ aria: true, closeOnBackdropClick: true }}
    render={{ buttonPrev: () => null, buttonNext: () => null }}
  />
);

export default ProjectPreview;
