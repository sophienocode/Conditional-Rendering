


export default function Weather(props) {

    if(props.temperature < 15 ) {
        return <p>It's cold outside!</p>
    } else if(props.temperature >= 15 && props.temperature <= 25 ) {
        return <p>It's nice outside!</p>
    } else {
        return <p>It's hot outside!</p>
    }
      

}
