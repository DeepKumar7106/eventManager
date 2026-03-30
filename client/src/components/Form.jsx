export default function Form() {
    return (
        <>
            <section className="form">
                <h2 className="form__heading">
                    Form to 
                    <span className="form__heading--highlight">Register</span>
                </h2>
                <form action="" className="form__form">
                    <input type="text" className="form__form--name"placeholder="Enter your name...."/>
                    <input type="text" className="form__form--class-name" placeholder="Enter your class.."/>
                    <input type="text" className="form__form--roll-no" placeholder="Enter your Roll No..." />
                    <input type="text" className="form__form--competition"placeholder="Select the competition."/>
                    <input type="submit" className="form__form--submit" />
                </form>
                <img src="/assets/submit.svg" alt="click" className="form__image" />
            </section>
        </>
    )
}