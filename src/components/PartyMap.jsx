function PartyMap({
    visitedPlaces,
    addPlace,
  }) {
  
    return (
  
      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl mt-10">
  
        <h1 className="text-4xl font-black mb-8 bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent">
          Party Map
        </h1>
  
        <button
          onClick={addPlace}
          className="mb-8 bg-green-500/20 border border-green-500 hover:bg-green-500/30 transition px-6 py-4 rounded-2xl text-green-400 font-bold"
        >
          Add Random Bar 🍻
        </button>
  
        {visitedPlaces.length === 0 ? (
  
          <div className="bg-black/40 rounded-2xl p-10 text-center border border-white/10">
  
            <div className="text-6xl mb-5">
              🗺️
            </div>
  
            <p className="text-gray-400 text-lg">
              No nightlife locations visited yet.
            </p>
  
          </div>
  
        ) : (
  
          <div className="space-y-5">
  
            {visitedPlaces.map((place, index) => (
  
              <div
                key={index}
                className="bg-black/40 border border-white/10 rounded-2xl p-5 flex items-center justify-between"
              >
  
                <div>
  
                  <p className="text-gray-500 mb-2">
                    Stop #{index + 1}
                  </p>
  
                  <h2 className="text-2xl font-black text-white">
                    {place}
                  </h2>
  
                </div>
  
                <div className="text-5xl">
                  🍸
                </div>
  
              </div>
  
            ))}
  
          </div>
  
        )}
  
      </div>
  
    )
  
  }
  
  export default PartyMap