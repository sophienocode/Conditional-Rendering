

export default function UserStatus(props) {

    if(props.loggedIn && props.isAdmin){
        return <p>Welcome Admin</p>
    } else {
        return <p>Welcome User!</p>
    }
}
