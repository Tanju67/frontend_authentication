const AuthImagePattern = () => (
  <div className="bg-base-300 grid hidden h-full w-full grid-cols-4 gap-8 p-20 lg:grid xl:p-40">
    {[...Array(16)].map((_, i) => (
      <div
        key={i}
        className={`bg-accent/30 aspect-square animate-pulse rounded-md ${
          i % 3 === 0 ? "animate-spin-slow" : ""
        }`}
      />
    ))}
    <style>
      {`
        @keyframes spin-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 6s linear infinite;
        }
      `}
    </style>
  </div>
);

export default AuthImagePattern;
