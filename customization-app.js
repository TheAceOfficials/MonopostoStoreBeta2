class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('CustomizationApp Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center text-white bg-black">
          <div className="text-center p-8">
            <h2 className="text-2xl font-bold mb-4">Something went wrong</h2>
            <p className="text-gray-400 mb-4">We couldn't load the customization items.</p>
            <button 
                onClick={() => window.location.reload()} 
                className="px-4 py-2 bg-white text-black rounded hover:bg-gray-200"
            >
                Reload Page
            </button>
            <div className="mt-8 p-4 bg-gray-900 rounded text-left text-xs font-mono text-red-400 overflow-auto max-w-lg mx-auto">
                {this.state.error && this.state.error.toString()}
            </div>
          </div>
        </div>
      );
    }

    return this.props.children; 
  }
}

function AssetModal({ item, onClose }) {
    if (!item) return null;

    // Helper to safely get tags array
    const getSafeTags = (item) => {
        if (Array.isArray(item.tags)) return item.tags;
        if (typeof item.tags === 'string') return item.tags.split(',').map(t => t.trim()).filter(Boolean);
        return [];
    };
    
    // Helper to get gallery array
    const getSafeGallery = (item) => {
        if (Array.isArray(item.gallery)) return item.gallery;
        if (typeof item.gallery === 'string') return item.gallery.split(/[\n,]+/).map(url => url.trim()).filter(Boolean);
        return [];
    };

    const gallery = getSafeGallery(item);
    const tags = getSafeTags(item);
    const isLivery = item.category === 'Livery';

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
            <div className="relative w-full max-w-5xl bg-[#121212] border border-[var(--glass-border)] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-[var(--glass-border)] bg-black/40">
                    <div>
                        <h2 className="text-2xl font-bold text-white">{item.title}</h2>
                        <div className="text-sm text-[var(--text-secondary)]">{item.category}</div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <div className="icon-x text-2xl text-white"></div>
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Image Area */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="aspect-video bg-gray-900 rounded-xl overflow-hidden border border-[var(--glass-border)] flex items-center justify-center p-4">
                                {item.image_url ? (
                                    <img src={item.image_url} alt={item.title} className="w-full h-full object-contain" />
                                ) : (
                                    <div className="icon-image text-6xl text-gray-700"></div>
                                )}
                            </div>
                            
                            {/* Gallery Grid */}
                            {gallery.length > 0 && (
                                <div>
                                    <h3 className="text-lg font-semibold mb-3">Gallery</h3>
                                    <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                                        {gallery.map((imgUrl, idx) => (
                                            <div key={idx} className="aspect-square bg-gray-900 rounded-lg overflow-hidden border border-[var(--glass-border)] cursor-pointer hover:border-white/50 transition-colors group relative">
                                                <img src={imgUrl} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                                                <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors" onClick={() => window.open(imgUrl, '_blank')}></div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Sidebar / Actions */}
                        <div className="space-y-6">
                            <div className="bg-white/5 rounded-xl p-6 border border-[var(--glass-border)]">
                                <h3 className="text-lg font-semibold mb-4">Downloads</h3>
                                <div className="space-y-3">
                                    {isLivery ? (
                                        <>
                                            {item.file_url && (
                                                <div className="space-y-1">
                                                    {item.livery_1_driver && (
                                                        <div className="text-xs text-[var(--text-secondary)] flex items-center gap-1">
                                                            <div className="icon-user text-xs"></div> {item.livery_1_driver}
                                                        </div>
                                                    )}
                                                    <a 
                                                        href={item.file_url} 
                                                        className="flex items-center justify-center gap-2 w-full bg-white text-black font-semibold py-3 rounded-lg hover:bg-gray-200 transition-colors"
                                                    >
                                                        <div className="icon-download text-lg"></div>
                                                        Download Livery 1
                                                    </a>
                                                </div>
                                            )}
                                            {item.file_url_2 && (
                                                <div className="space-y-1 mt-3">
                                                    {item.livery_2_driver && (
                                                        <div className="text-xs text-[var(--text-secondary)] flex items-center gap-1">
                                                            <div className="icon-user text-xs"></div> {item.livery_2_driver}
                                                        </div>
                                                    )}
                                                    <a 
                                                        href={item.file_url_2} 
                                                        className="flex items-center justify-center gap-2 w-full bg-white text-black font-semibold py-3 rounded-lg hover:bg-gray-200 transition-colors"
                                                    >
                                                        <div className="icon-download text-lg"></div>
                                                        Download Livery 2
                                                    </a>
                                                </div>
                                            )}
                                            {!item.file_url && !item.file_url_2 && (
                                                 <div className="text-center text-[var(--text-secondary)] text-sm py-2">No download links available</div>
                                            )}
                                        </>
                                    ) : (
                                        item.file_url ? (
                                            <a 
                                                href={item.file_url} 
                                                className="flex items-center justify-center gap-2 w-full bg-white text-black font-semibold py-3 rounded-lg hover:bg-gray-200 transition-colors"
                                            >
                                                <div className="icon-download text-lg"></div>
                                                Download Asset
                                            </a>
                                        ) : (
                                             <div className="text-center text-[var(--text-secondary)] text-sm py-2">No download link available</div>
                                        )
                                    )}
                                </div>
                            </div>

                            <div className="bg-white/5 rounded-xl p-6 border border-[var(--glass-border)]">
                                <h3 className="text-sm font-semibold text-[var(--text-secondary)] mb-3 uppercase tracking-wider">Details</h3>
                                <div className="space-y-4">
                                    <div>
                                        <div className="text-xs text-[var(--text-secondary)] mb-1">Category</div>
                                        <div className="text-white font-medium">{item.category}</div>
                                    </div>
                                    {item.credit && (
                                        <div>
                                            <div className="text-xs text-[var(--text-secondary)] mb-1">Creator / Credit</div>
                                            <div className="text-white font-medium flex items-center gap-2">
                                                <div className="icon-badge-check text-blue-400 text-sm"></div>
                                                {item.credit}
                                            </div>
                                        </div>
                                    )}
                                    <div>
                                        <div className="text-xs text-[var(--text-secondary)] mb-1">Tags</div>
                                        <div className="flex flex-wrap gap-2">
                                            {tags.map(t => (
                                                <span key={t} className="bg-black/40 text-xs px-2 py-1 rounded text-gray-300 border border-white/10">{t}</span>
                                            ))}
                                            {tags.length === 0 && <span className="text-sm text-gray-500">-</span>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function CustomizationContent() {
    const [items, setItems] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [filterCategory, setFilterCategory] = React.useState('All');
    const [filterTag, setFilterTag] = React.useState('All');
    const [selectedItem, setSelectedItem] = React.useState(null);
    
    // Available filters
    const categories = ['All', 'Livery', 'Tire', 'Helmet', 'Driver Suit', 'Driver Image', 'Team Logo', 'Track Sponsors'];
    const tags = ['All', 'v24', 'v25', 'v26'];

    React.useEffect(() => {
        const fetchItems = async () => {
            try {
                const data = await DB.getCustomizationItems();
                setItems(data);
            } catch (error) {
                console.error("Failed to load items:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchItems();
    }, []);

    // Helper to safely get tags array
    const getSafeTags = (item) => {
        if (Array.isArray(item.tags)) return item.tags;
        if (typeof item.tags === 'string') return item.tags.split(',').map(t => t.trim()).filter(Boolean);
        return [];
    };

    const filteredItems = items.filter(item => {
        const itemTags = getSafeTags(item);
        const catMatch = filterCategory === 'All' || item.category === filterCategory;
        const tagMatch = filterTag === 'All' || itemTags.includes(filterTag);
        return catMatch && tagMatch;
    });

    return (
        <div className="min-h-screen pt-24 pb-20 px-6">
            <Header />
            
            <div className="max-w-7xl mx-auto">
                <div className="mb-12 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Customization Store</h1>
                    <p className="text-[var(--text-secondary)]">Browse and download exclusive assets for your game</p>
                </div>

                {/* Filters */}
                <div className="mb-10 space-y-4">
                    <div className="flex flex-wrap gap-2 justify-center">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setFilterCategory(cat)}
                                className={`filter-chip ${filterCategory === cat ? 'active' : 'inactive'}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                     <div className="flex flex-wrap gap-2 justify-center items-center">
                        <span className="text-sm text-[var(--text-secondary)] mr-2">Version:</span>
                        {tags.map(tag => (
                            <button
                                key={tag}
                                onClick={() => setFilterTag(tag)}
                                className={`filter-chip text-xs py-1 px-3 ${filterTag === tag ? 'active' : 'inactive'}`}
                            >
                                {tag}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grid */}
                {loading ? (
                    <div className="flex justify-center py-20">
                         <div className="icon-loader animate-spin text-3xl text-gray-500"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredItems.map(item => {
                            const itemTags = getSafeTags(item);
                            return (
                                <GlassCard key={item.id} className="group p-0 overflow-hidden flex flex-col h-full hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all duration-300">
                                    <div className="aspect-video bg-gray-900 relative overflow-hidden flex items-center justify-center p-2">
                                        {item.image_url ? (
                                            <img src={item.image_url} alt={item.title} className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-gray-700">
                                                <div className="icon-image text-4xl"></div>
                                            </div>
                                        )}
                                        <div className="absolute top-2 right-2 flex gap-1 flex-wrap justify-end">
                                            {itemTags.map(t => (
                                                <span key={t} className="bg-black/60 backdrop-blur-md text-xs px-2 py-0.5 rounded text-white border border-white/10">{t}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="p-5 flex-1 flex flex-col">
                                        <div className="text-xs text-[var(--text-secondary)] mb-1 uppercase tracking-wider">{item.category}</div>
                                        <h3 className="text-lg font-semibold mb-4 leading-snug">{item.title}</h3>
                                        
                                        <div className="mt-auto">
                                            <button 
                                                onClick={() => setSelectedItem(item)}
                                                className="w-full block text-center bg-white text-black font-medium py-2 rounded-lg hover:bg-gray-200 transition-colors"
                                            >
                                                View Asset
                                            </button>
                                        </div>
                                    </div>
                                </GlassCard>
                            );
                        })}
                        {filteredItems.length === 0 && (
                            <div className="col-span-full text-center py-20 text-[var(--text-secondary)]">
                                No items found matching your filters.
                            </div>
                        )}
                    </div>
                )}
            </div>
            
            {/* Modal */}
            {selectedItem && (
                <AssetModal item={selectedItem} onClose={() => setSelectedItem(null)} />
            )}

            <Footer />
        </div>
    );
}

function CustomizationApp() {
    return (
        <ErrorBoundary>
            <CustomizationContent />
        </ErrorBoundary>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<CustomizationApp />);