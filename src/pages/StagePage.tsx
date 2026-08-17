import { Link, Navigate, useParams } from 'react-router-dom';
import { LearningModule } from '../components/learning/LearningModule';
import { ArrowLeftIcon } from '../components/ui/Icon';
import { getStage } from '../data/stages';
import { STAGE_RENDERERS } from '../content/registry';

export function StagePage() {
  const { stageId } = useParams();
  const stage = getStage(stageId ?? '');

  if (!stage) return <Navigate to="/journey" replace />;

  const renderStep = STAGE_RENDERERS[stage.id];

  return (
    <>
      <div className="container page-hero page-hero--stage">
        <Link to="/journey" className="back-link">
          <ArrowLeftIcon size={16} />
          All stages
        </Link>
        <span className="eyebrow">Stage {stage.number}</span>
        <h1>{stage.title}</h1>
        <p className="lede">{stage.description}</p>
      </div>

      <div className="container section">
        {renderStep ? (
          <LearningModule moduleId={stage.id} moduleTitle={stage.title} renderStep={renderStep} />
        ) : (
          <LearningModule moduleId={stage.id} moduleTitle={stage.title} stage={stage.delivery} />
        )}
      </div>
    </>
  );
}
