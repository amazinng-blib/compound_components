import React from 'react';
import cn from 'classnames';

// --- STYLING FOR THE PROGRESS BAR (to ensure cross-browser consistency) ---
const ProgressStyles = () => (
  <style>{`
    .kb-progressbar {
      -webkit-appearance: none;
      -moz-appearance: none;
      appearance: none;
      width: 100%;
      height: 4px; 
      border: none;
      background: transparent;
     box-shadow: 0px 1px 0px 0px rgba(0, 0, 0, 0.1),
    0px 2px 0px 0px rgba(255, 255, 255, 0.05) inset;
    margin-bottom: 8px;
    }

    .kb-progressbar::-webkit-progress-bar {
      background-color: #e5e7eb;
      border-radius: 9999px;
    }

    .kb-progressbar::-webkit-progress-value {
      background-color: #3b82f6; 
      border-radius: 9999px;
      transition: width 0.3s ease-in-out;
    }

    .kb-progressbar::-moz-progress-bar {
      background-color: #3b82f6; 
      border-radius: 9999px;
      height: 100%;
      transition: width 0.3s ease-in-out;
    }
  `}</style>
);

interface ProgressBarProps extends React.ComponentPropsWithoutRef<'progress'> {}

const ProgressBarComponent = React.forwardRef<
  HTMLProgressElement,
  ProgressBarProps
>((props, forwardedRef) => {
  const { className, max = 100, ...restProps } = props;

  return (
    <>
      <ProgressStyles />
      <progress
        ref={forwardedRef}
        max={max}
        className={cn(className, 'kb-progressbar')}
        {...restProps}
      />
    </>
  );
});
ProgressBarComponent.displayName = 'Progressbar';

export { ProgressBarComponent as Progressbar };
