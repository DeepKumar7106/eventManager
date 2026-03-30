export default function Competition() {
    return (
        <>
            <section className="competition">
                <div className="competition__heading">
                    <img src="/assets/list.svg" alt="list" className="competition__heading--image" />
                    <h2 className="competition__heading--text">Competitions...</h2>
                    <div className="competition__heading--list-toggle"></div>
                </div>
                <ol className="competition__list-wrapper">
                    <li className="competition__list-wrapper--item item-1">
                        <p className="competition__list-name">IT Quiz</p>
                        <p className="competition__list-participants">Person A</p>
                    </li>
                    <li className="competition__list-wrapper--item item-1">
                        <p className="competition__list-name">IT Quiz</p>
                        <p className="competition__list-participants">Person A</p>
                    </li>
                    <li className="competition__list-wrapper--item item-1">
                        <p className="competition__list-name">IT Quiz</p>
                        <p className="competition__list-participants">Person A</p>
                    </li>
                    <li className="competition__list-wrapper--item item-1">
                        <p className="competition__list-name">IT Quiz</p>
                        <p className="competition__list-participants">Person A</p>
                    </li>
                    <li className="competition__list-wrapper--item item-1">
                        <p className="competition__list-name">IT Quiz</p>
                        <p className="competition__list-participants">Person A</p>
                    </li>
                </ol>
            </section>
        </>
    )
}