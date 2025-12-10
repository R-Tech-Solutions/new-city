import { Palmtree } from 'lucide-react';

export default function Loader() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-[#00A6A6] to-[#26547C] flex items-center justify-center z-50">
      <div className="text-center">
        <div className="relative">
          <Palmtree className="w-20 h-20 text-white animate-pulse mx-auto" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
        </div>
        <h2 className="text-white text-2xl font-bold mt-8 tracking-wide">
          Discover Sri Lanka
        </h2>
        <div className="flex gap-2 justify-center mt-4">
          <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
      </div>
    </div>
  );
}