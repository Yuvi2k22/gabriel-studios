import React from 'react';

const ArrowDown = ({ onClick }: { onClick: () => void }) => {
  return (
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer" onClick={onClick}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-white animate-bounce"
      >
        <path
          d="M12 21V3M12 21L19 14M12 21L5 14"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <style jsx>{`
          @keyframes bounce {
            0%, 20%, 50%, 80%, 100% {
              transform: translateY(0);
            }
            40% {
              transform: translateY(-10px);
            }
            60% {
              transform: translateY(-5px);
            }
          }
          .animate-bounce {
            animation: bounce 2s infinite;
          }
        `}</style>
      </svg>
    </div>
  );
};

export default ArrowDown;