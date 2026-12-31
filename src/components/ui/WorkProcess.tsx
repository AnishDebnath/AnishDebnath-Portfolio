import React from 'react';
import { PageRoute } from '../../types';
import { ProcessStepper, PROCESS_STEPS } from './process-stepper-line-art';

interface WorkProcessSectionProps {
  onNavigate?: (route: PageRoute) => void;
  className?: string;
}

export const WorkProcessSection: React.FC<WorkProcessSectionProps> = ({
  className = '',
}) => {
  return (
    <ProcessStepper
      heading="5 Steps"
      headingMuted="from the first call to launch"
      steps={PROCESS_STEPS}
      stepLength={52}
      drawSpeed={1}
      className={className}
    />
  );
};
