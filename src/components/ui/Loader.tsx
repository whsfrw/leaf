export default function Loader() {
  return (
    <div className="flex items-center justify-center py-16">
      <div className="relative">
        <div className="h-16 w-16 rounded-full border-4 border-leaf-green-light"></div>
        <div className="absolute top-0 left-0 h-16 w-16 rounded-full border-4 border-transparent border-t-leaf-green-deeper animate-spin"></div>
      </div>
    </div>
  );
}