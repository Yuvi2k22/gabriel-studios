import * as React from 'react';

import { cn } from '@/utils/utils';

// The logo size below is 28px x 28px but in a 36px x 36px container.
// Because of the 8px difference the components <Sidebar /> and <Mobilesheet /> have a pl-0.5 (4px left padding) class applied.
// When you update the logo make sure to eventually adjust the pl-0.5 class in those two components.

export type LogoProps = React.HTMLAttributes<HTMLDivElement> & {
  hideSymbol?: boolean;
  hideWordmark?: boolean;
};

export function Logo({
  hideSymbol,
  hideWordmark,
  className,
  ...other
}: LogoProps): React.JSX.Element {
  return (
    <div
      className={cn('flex items-center space-x-2', className)}
      {...other}
    >
      {!hideSymbol && (
        <div className="flex size-9 items-center justify-center p-1">
          <svg
            width="30"
            height="25"
            viewBox="0 0 30 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15.1541 12.8826C15.149 12.8979 15.1388 12.9133 15.1336 12.9312C14.9034 13.2664 14.6936 13.489 13.5627 13.7039C12.8488 13.8446 12.2168 13.6578 12.0965 13.3636C12.0914 13.3482 12.0914 13.338 12.0864 13.3227L4.6279 14.3947L12.0761 13.1078C12.2245 12.9184 12.923 12.6933 13.532 12.6139C14.036 12.55 14.6833 12.5679 14.9648 12.6446L25.5422 10.9585L23.7051 9.76104L4.97587 14.1798L4.59719 14.2694L4.01894 14.3998L2.64751 14.6788H2.63216L1.58824 14.8322L4.49229 13.7295C4.37715 13.0668 4.34645 12.3837 4.40274 11.6851C4.78142 7.1052 8.80867 3.69199 13.3836 4.07066C16.0727 4.29071 18.3627 5.77215 19.7111 7.88303L19.9464 7.85232L23.4441 7.04379C21.6403 3.40286 18.0275 0.767461 13.688 0.404135C7.09186 -0.138296 1.2812 4.78452 0.736214 11.3756C0.636427 12.5934 0.720862 13.7858 0.971608 14.9218C0.981843 14.9679 0.98696 15.0165 1.00231 15.0574C2.14858 20.0058 6.38056 23.8822 11.7128 24.3222C14.3226 24.5372 16.807 23.8975 18.8974 22.631H18.9025L24.25 15.6408L24.9384 14.7427L26.7396 14.7171L30.0019 10.7564L15.1541 12.8826ZM19.7596 15.4822L18.1221 15.7764L19.0074 16.4724L16.4846 19.7756L16.4795 19.7806C15.1516 20.4638 13.6164 20.7939 12.0147 20.6583C8.60146 20.3794 5.83813 18.0587 4.81467 15.0062L20.0616 14.8067L20.2816 14.8016L23.8996 14.753L19.7596 15.4822Z"
              fill="#2E42FF"
            />
          </svg>
        </div>
      )}
      {!hideWordmark && <span className="font-bold">Gabriel Studios</span>}
    </div>
  );
}
