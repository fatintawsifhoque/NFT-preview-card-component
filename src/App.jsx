import "./App.css";

function App() {
  return (
    <>
     <section className="h-screen w-screen bg-[#0D1A2D] flex flex-col justify-center items-center box-border p-4">
      <div className="h-[545px] md:h-[600px] w-[330px] md:w-[350px] bg-[#15273F] rounded-2xl p-6 relative">
        {/* NFT Image with Hover Effect */}
        <div className="relative overflow-hidden rounded-lg group">
          {/* Original Image */}
          <img
            src="image-equilibrium.jpg"
            alt="Equilibrium #3429 artwork"
            className="w-full h-auto rounded-lg"
          />
          {/* Hover Overlay: Color + Icon */}
          <div className="absolute inset-0 bg-[#0093A3] opacity-0 group-hover:opacity-40 transition-opacity duration-300 rounded-lg flex items-center justify-center">
            <img
              src="icon-view.svg"
              alt="View details"
              className="w-12 h-12 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
          </div>
        </div>

        {/* NFT Title */}
        <h1 className="text-2xl text-white font-bold hover:text-[#0093A3] mt-5 mb-3.5 transition-colors">
          Equilibrium #3429
        </h1>

        {/* Description */}
        <p className="text-gray-400 mb-6">
          Our Equilibrium collection promotes balance and calm.
        </p>

        {/* Price & Countdown */}
        <div className="flex items-center">
          <div className="flex items-center">
            <img src="icon-ethereum.svg" alt="Ethereum" className="w-4 h-4" />
            <span className="ml-2 text-[#0093A3] font-bold">0.041 ETH</span>
          </div>
          <div className="flex items-center ml-auto">
            <img src="icon-clock.svg" alt="Time remaining" className="w-4 h-4" />
            <span className="ml-2 text-gray-400 font-bold">3 days left</span>
          </div>
        </div>

        {/* Divider */}
        <hr className="w-full h-0.5 bg-gray-700 border-none mt-5 mb-2.5" />

        {/* Creator Info */}
        <div className="h-10 flex items-center">
          <img
            src="image-avatar.png"
            alt="Creator: Jules Wyvern"
            className="w-8 h-8 rounded-full object-cover"
          />
          <p className="ml-2 text-gray-400">
            Creation of{' '}
            <span className="text-white hover:text-[#0093A3] transition-colors">
              Jules Wyvern
            </span>
          </p>
        </div>

        {/* Attribution */}
        <div className="absolute bottom-2 right-3 text-xs text-gray-500 hover:text-[#0093A3] transition-colors animate-fade-in">
          coded by <a href="https://github.com/fatintawsifhoque" target="_blank">Fatin Tawsif Hoque</a>
        </div>
      </div>
    </section>
    </>
  );
}

export default App;
