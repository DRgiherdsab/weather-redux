

const Form = ({getW}) => {


    const handleClickSubmit = e => {
        e.preventDefault();
        const city = e.currentTarget.city.value.trim();
        getW(city);
    }

    return (
        <form onSubmit={handleClickSubmit}>
            <input type={'text'} name={'city'}/>
            <button type={'submit'}>Get Weather</button>
        </form>
    )
}

export default Form;