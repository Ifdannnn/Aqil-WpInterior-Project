const PageHero = ({ title, subtitle, bgImage, height = "min-h-[85vh]" }) => {
    return (
        <section className={`relative ${height} flex flex-col items-center justify-center overflow-hidden bg-dark`}>

            {bgImage && (
                <div className="absolute inset-0 z-0">
                    <img
                        src={bgImage}
                        alt={title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
                </div>
            )}

            {/* 2. Content */}
            <div className="container mx-auto px-4 text-center relative z-10 pt-20">
                {subtitle && (
                    <span className="block text-primary uppercase tracking-[0.3em] mb-4 font-bold text-xs">
                        {subtitle}
                    </span>
                )}
                <h1 className="text-5xl md:text-6xl font-normal font-body text-white leading-tight">
                    {title}
                </h1>
                <div className="w-16 h-[1px] bg-primary mx-auto mt-8 opacity-50" />
            </div>
        </section>
    );
};

export default PageHero;