function UpdatesApp() {
    const [updates, setUpdates] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const load = async () => {
            const data = await DB.getUpdates();
            setUpdates(data);
            setLoading(false);
        };
        load();
    }, []);

    return (
        <div className="min-h-screen pt-24 pb-20 px-6">
            <Header />
            <div className="max-w-3xl mx-auto">
                 <div className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Latest Updates</h1>
                    <p className="text-[var(--text-secondary)]">Track the evolution of our hub</p>
                </div>

                <div className="relative border-l border-[var(--glass-border)] ml-4 space-y-12">
                    {loading ? (
                         <div className="pl-8 text-gray-500">Loading...</div>
                    ) : (
                        updates.map(update => (
                            <div key={update.id} className="relative pl-8">
                                <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_white]"></div>
                                <div className="mb-2 flex items-baseline gap-3">
                                    <span className="text-2xl font-bold text-white">v{update.version}</span>
                                    <span className="text-sm text-[var(--text-secondary)]">{new Date(update.release_date).toLocaleDateString()}</span>
                                </div>
                                <GlassCard className="prose prose-invert max-w-none text-gray-300">
                                    <div dangerouslySetInnerHTML={{__html: update.notes}} />
                                </GlassCard>
                            </div>
                        ))
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<UpdatesApp />);