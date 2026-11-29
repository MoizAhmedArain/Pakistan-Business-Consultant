export default function Container({ children, className = '' }) {
  return (
    <div className={`mx-auto w-full max-w-[1170px] px-4 sm:px-6 lg:px-4 ${className}`}>
      {children}
    </div>
  );
}
