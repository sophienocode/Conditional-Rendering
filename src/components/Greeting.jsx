

export default function Greeting(props) {
  if (props.timeOfDay >= 5 && props.timeOfDay < 12) {
    return <p>Good Morning!</p>
  } else if (props.timeOfDay >= 12 && props.timeOfDay < 18) {
    return <p>Good Afternoon!</p>
  } else {
    return <p>Good Evening!</p>
  }
  
}
