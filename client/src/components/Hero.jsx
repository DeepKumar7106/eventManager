export default function Hero() {
    return (
        <>
            <section className="hero-section">
                <div className="hero">
                    <h1 className="hero__heading-text">Find exciting <span className="hero__heading-text--highlight">events</span> waiting for you!!</h1>
                    <p className="hero__hero-details">Don't just watch from the sidelines. From coding marathons to cultural showcases, claim your spot in the events that define this semester.</p>
                    <div className="hero__cta-wrapper">
                        <button className="hero__cta-wrapper--action">Register Now</button>
                        <button className="hero__cta-wrapper__explore">Explore</button>
                    </div>
                </div>
                <img src="/public/assets/hero.svg" alt="hero-image" className="hero__image" loading="lazy"/>
            </section>
        </>
    )
}