import { useSearchParams } from 'react-router-dom';
import { JourneyMap } from '../components/diagram/JourneyMap';
import { STAGES } from '../data/stages';

export function JourneyPage() {
  const [params] = useSearchParams();
  const highlightId = params.get('stage');

  return (
    <>
      <div className="container page-hero">
        <span className="eyebrow">Learning Journey</span>
        <h1>The curriculum, stage by stage</h1>
        <p className="lede">
          Twenty-five stages across seven phases. Each stage unlocks as you complete its
          prerequisite — follow the spine from Foundation to Capstone.
        </p>
      </div>

      <div className="container section">
        <JourneyMap highlightId={highlightId} />

        <p className="muted small center" style={{ marginTop: 24 }}>
          {STAGES.length} stages · completion unlocks each next stage.
        </p>
      </div>
    </>
  );
}
