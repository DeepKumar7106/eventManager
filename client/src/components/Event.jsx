export default function Event() {
    return (
        <>
        <section className="events-section">
            <div className="events">
                <div className="events__heading-wrapper">
                    <h3 className="events__heading--line-one"><strong>Register</strong> now for the event</h3>
                    <h2 className="events__heading--line-two">
                        <span className="events__heading--line-two__hero">[event-name]</span>
                        <span className="material-symbols-outlined">school</span>
                        <span className="events__heading--line-two-college">[college-name]</span>
                    </h2>
                    <h3 className="events__heading--line-three">
                        <img src="/assets/callendar.svg" alt="calendar" className="events__heading-calendar" />
                        <span className="events__heading--line-three__date">[dd] - [dd-mm-yyyy]</span>
                    </h3>
                </div>
                <p className="events__details-para">
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quod, harum laudantium nisi iusto nesciunt tempore totam aspernatur accusamus sunt repellendus saepe. Quibusdam expedita facere corporis eveniet blanditiis accusantium vero architecto! 
                </p>
                <div className="events__guidelines">
                    <h2 className="events__guidelines--heading">General Guidelines</h2>
                    <ul className="events__guidelines-list">
                        <li>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nobis, itaque!</li>
                        <li>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nobis, itaque!</li>
                        <li>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nobis, itaque!</li>
                        <li>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nobis, itaque!</li>
                        <li>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nobis, itaque!</li>
                        <li>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nobis, itaque!</li>
                    </ul>
                </div>
            </div>
            <img src="/public/assets/event-details.svg" alt="event-details" className="events__image" loading="lazy"/>
        </section>
        </>
    )
}