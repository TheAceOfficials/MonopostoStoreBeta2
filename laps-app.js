function LapsApp() {
    const [laps, setLaps] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchLaps = async () => {
            const data = await DB.getLapPresets();
            setLaps(data);
            setLoading(false);
        };
        fetchLaps();
    }, []);

    return (
        <div className="min-h-screen pt-24 pb-20 px-6">
            <Header />
            <div className="max-w-4xl mx-auto">
                 <div className="mb-12 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Lap Presets</h1>
                    <p className="text-[var(--text-secondary)]">Community verified setups for maximum pace</p>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                         <div className="icon-loader animate-spin text-3xl text-gray-500"></div>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {laps.map(lap => (
                            <GlassCard key={lap.id} className="flex flex-col md:flex-row items-center justify-between gap-6 hover:bg-white/5 transition-colors">
                                <div className="flex items-center gap-6 flex-1 w-full">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-800 to-black flex items-center justify-center border border-[var(--glass-border)] shrink-0">
                                        <div className="icon-flag text-2xl text-white"></div>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold">{lap.track_name}</h3>
                                        <div className="flex gap-4 text-sm text-[var(--text-secondary)] mt-1">
                                            <span className="flex items-center gap-1"><div className="icon-car-front text-xs"></div> {lap.car_model}</span>
                                            <span className="flex items-center gap-1 text-white"><div className="icon-timer text-xs"></div> {lap.lap_time}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full md:w-auto">
                                    <button 
                                        onClick={() => alert(`Setup Details:\n${lap.setup_details || 'No details available.'}`)}
                                        className="w-full md:w-auto px-6 py-2 rounded-lg border border-[var(--glass-border)] hover:bg-white hover:text-black transition-all text-sm font-medium"
                                    >
                                        View Setup
                                    </button>
                                </div>
                            </GlassCard>
                        ))}
                         {laps.length === 0 && (
                            <div className="text-center py-20 text-[var(--text-secondary)]">
                                No lap presets available yet.
                            </div>
                        )}
                    </div>
                )}
            </div>
            <Footer />
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<LapsApp />);