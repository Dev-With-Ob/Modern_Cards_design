import imgIphone from "../assets/iphone.png";

function Mycards() {
  return (
    <div className="w-[24rem] h-[32rem] bg-amber-600/30  rounded-xl overflow-hidden group relative cursor-pointer shadow-lg  border-amber-600 hover:border-4  transition-all  ">
      {/* layer 1 */}
     <div className="w-[10rem] h-[10rem] transition-transform duration-500 group-hover:scale-400 absolute  left-[-4rem] top-[-4rem] bg-amber-600 rounded-full "></div>

      {/* layer 2 */}
      <img
        src={imgIphone}
        alt=""
        className="absolute   z-20  group-hover:rotate-12 transition-transform  w-full object-cover   duration-500"
      />
      
      {/* layer 3  */}

      <div
        className=" absolute bottom-0 left-0 right-0
  p-6
  translate-y-31
  group-hover:translate-y-0
  transition-all duration-500 ease-out
  bg-gradient-to-t from-amber-900/50 via-amber-800/40 to-transparent
  text-white
  z-50"
      >
        <h2 className="text-xl font-bold tracking-tight mb-3">iPhone 17 Pro</h2>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-white/80">Color</span>
            <span className="text-sm font-semibold bg-amber-600 px-3 py-1 rounded-full border border-amber-500/30">
              Amber
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-white/80">RAM</span>
            <span className="text-sm font-semibold">12GB</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-white/80">Storage</span>
            <span className="text-sm font-semibold">256GB</span>
          </div>

          <div className="flex justify-between items-center pt-3 mt-2 border-t border-white/20">
            <span className="text-sm font-medium text-white/80">Price</span>
            <span className="text-xl font-bold text-amber-400">$1,199</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Mycards;
